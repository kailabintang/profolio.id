import type { SupabaseClient } from "@supabase/supabase-js";
import { HARGA_PAKET } from "@/lib/midtrans";

export type StatusLangganan = "pending" | "active" | "cancelled";

export function petakanStatus(
  transactionStatus: string,
  fraudStatus: string,
): StatusLangganan {
  if (
    transactionStatus === "settlement" ||
    (transactionStatus === "capture" && fraudStatus !== "challenge")
  ) {
    return "active";
  }
  if (["cancel", "deny", "expire", "failure"].includes(transactionStatus))
    return "cancelled";
  return "pending";
}

/**
 * Menerapkan status transaksi Midtrans ke baris langganan_pengguna.
 * Dipakai bersama oleh webhook dan pengecekan manual (verify).
 */
export async function terapkanStatus(
  admin: SupabaseClient,
  orderId: string,
  statusBaru: StatusLangganan,
  hanyaUserId?: string,
): Promise<{ ditemukan: boolean; status?: StatusLangganan; error?: string }> {
  let q = admin
    .from("langganan_pengguna")
    .select("id, user_id, paket, status")
    .eq("order_id", orderId);
  if (hanyaUserId) q = q.eq("user_id", hanyaUserId);
  const { data: target, error: cariErr } = await q.maybeSingle();
  if (cariErr) return { ditemukan: false, error: cariErr.message };
  if (!target) return { ditemukan: false };

  // Jangan menurunkan langganan yang sudah aktif karena notifikasi susulan.
  if (target.status === "active") return { ditemukan: true, status: "active" };
  if (statusBaru === target.status)
    return { ditemukan: true, status: statusBaru };

  const update: Record<string, unknown> = {
    status: statusBaru,
    updated_at: new Date().toISOString(),
  };

  if (statusBaru === "active") {
    const durasi =
      HARGA_PAKET[target.paket as keyof typeof HARGA_PAKET]?.durasiHari ?? 30;
    const { data: aktif } = await admin
      .from("langganan_pengguna")
      .select("berlaku_sampai")
      .eq("user_id", target.user_id)
      .eq("status", "active");
    let dasar = Date.now();
    for (const r of aktif || []) {
      const t = r.berlaku_sampai ? new Date(r.berlaku_sampai).getTime() : 0;
      if (t > dasar) dasar = t;
    }
    update.berlaku_sampai = new Date(dasar + durasi * 86400000).toISOString();
  }

  const { error: upErr } = await admin
    .from("langganan_pengguna")
    .update(update)
    .eq("id", target.id);
  if (upErr) return { ditemukan: true, error: upErr.message };
  return { ditemukan: true, status: statusBaru };
}
