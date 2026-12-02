import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabaseAdmin";
import { getMidtransApiBase } from "@/lib/midtrans";
import { petakanStatus, terapkanStatus } from "@/lib/langganan";

/**
 * Cadangan webhook: menanyakan status transaksi langsung ke Midtrans,
 * lalu mengaktifkan langganan kalau sudah dibayar.
 */
export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";
    if (!token)
      return NextResponse.json(
        { error: "Sesi login diperlukan." },
        { status: 401 },
      );

    const admin = createSupabaseAdmin();
    const { data: authData, error: authErr } = await admin.auth.getUser(token);
    if (authErr || !authData.user) {
      return NextResponse.json(
        { error: "Token pengguna tidak valid." },
        { status: 401 },
      );
    }
    const userId = authData.user.id;

    const serverKey = process.env.MIDTRANS_SERVER_KEY || "";
    if (!serverKey) {
      return NextResponse.json(
        { error: "MIDTRANS_SERVER_KEY belum diatur." },
        { status: 500 },
      );
    }
    const basic = Buffer.from(`${serverKey}:`).toString("base64");

    // Semua transaksi pending milik pengguna ini (paling baru dulu).
    const { data: rows } = await admin
      .from("langganan_pengguna")
      .select("order_id")
      .eq("user_id", userId)
      .eq("status", "pending")
      .not("order_id", "is", null)
      .order("created_at", { ascending: false })
      .limit(10);

    let aktif = false;
    for (const r of rows || []) {
      const orderId = String(r.order_id);
      const resp = await fetch(
        `${getMidtransApiBase()}/v2/${encodeURIComponent(orderId)}/status`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Basic ${basic}`,
          },
        },
      );
      const d = await resp.json().catch(() => ({}));
      if (!resp.ok || !d.transaction_status) continue;
      const status = petakanStatus(
        String(d.transaction_status),
        String(d.fraud_status || ""),
      );
      if (status === "pending") continue;
      const hasil = await terapkanStatus(admin, orderId, status, userId);
      if (hasil.status === "active") aktif = true;
    }

    // Sudah ada langganan aktif yang belum kedaluwarsa?
    if (!aktif) {
      const { data: akt } = await admin
        .from("langganan_pengguna")
        .select("berlaku_sampai")
        .eq("user_id", userId)
        .eq("status", "active");
      aktif = (akt || []).some(
        (x) => !x.berlaku_sampai || new Date(x.berlaku_sampai) > new Date(),
      );
    }

    return NextResponse.json({ aktif });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Terjadi kesalahan server.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
