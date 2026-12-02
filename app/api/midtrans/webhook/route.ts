import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabaseAdmin";
import { HARGA_PAKET, verifyMidtransSignature } from "@/lib/midtrans";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const orderId = String(body.order_id || "");
    const statusCode = String(body.status_code || "");
    const grossAmount = String(body.gross_amount || "");
    const signatureKey = String(body.signature_key || "");
    const transactionStatus = String(body.transaction_status || "");
    const fraudStatus = String(body.fraud_status || "");

    const valid = verifyMidtransSignature({
      orderId,
      statusCode,
      grossAmount,
      signatureKey,
    });

    if (!valid) {
      return NextResponse.json(
        { error: "Signature tidak valid." },
        { status: 401 },
      );
    }

    let statusBaru: "pending" | "active" | "cancelled" = "pending";
    if (
      transactionStatus === "settlement" ||
      (transactionStatus === "capture" && fraudStatus !== "challenge")
    ) {
      statusBaru = "active";
    } else if (["cancel", "deny", "expire"].includes(transactionStatus)) {
      statusBaru = "cancelled";
    }

    console.log("Midtrans webhook", {
      orderId,
      transactionStatus,
      fraudStatus,
      statusBaru,
    });

    const admin = createSupabaseAdmin();
    let { data: target, error: cariErr } = await admin
      .from("langganan_pengguna")
      .select("id, user_id, paket, status")
      .eq("order_id", orderId)
      .maybeSingle();
    if (cariErr) console.error("Webhook cari order_id gagal:", cariErr.message);

    if (!target) {
      // Cadangan: cocokkan lewat awalan user id di order_id (untuk baris lama tanpa order_id).
      const userPrefix = orderId.split("-")[3] || "";
      const { data: rows } = await admin
        .from("langganan_pengguna")
        .select("id, user_id, paket, status")
        .is("order_id", null)
        .eq("status", "pending")
        .order("created_at", { ascending: false })
        .limit(30);
      target =
        (rows || []).find(
          (r) =>
            userPrefix &&
            String(r.user_id || "")
              .replace(/-/g, "")
              .startsWith(userPrefix),
        ) || null;
    }

    if (!target) {
      // Notifikasi untuk order yang tidak kita kenal (mis. tombol "Test" di dashboard Midtrans).
      console.warn("Webhook: order tidak ditemukan", orderId);
      return NextResponse.json({ ok: true, catatan: "order tidak ditemukan" });
    }

    // Jangan menurunkan langganan yang sudah aktif karena notifikasi susulan.
    if (target.status === "active" && statusBaru !== "active") {
      return NextResponse.json({ ok: true });
    }

    const update: Record<string, unknown> = {
      status: statusBaru,
      updated_at: new Date().toISOString(),
    };

    if (statusBaru === "active" && target.status !== "active") {
      const durasi =
        HARGA_PAKET[target.paket as keyof typeof HARGA_PAKET]?.durasiHari ?? 30;
      // Perpanjang dari masa aktif yang masih berjalan, kalau ada.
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
    if (upErr) {
      console.error("Webhook update gagal:", upErr.message);
      return NextResponse.json({ error: upErr.message }, { status: 500 });
    }
    console.log("Webhook: langganan diperbarui", target.id, update.status);

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
