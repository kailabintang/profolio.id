import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabaseAdmin";
import { getMidtransSnapUrl, HARGA_PAKET, PaketBerbayar } from "@/lib/midtrans";

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";
    if (!token) {
      return NextResponse.json(
        { error: "Sesi login diperlukan." },
        { status: 401 },
      );
    }

    const admin = createSupabaseAdmin();
    const { data: authData, error: authErr } = await admin.auth.getUser(token);
    if (authErr || !authData.user) {
      return NextResponse.json(
        { error: "Token pengguna tidak valid." },
        { status: 401 },
      );
    }

    const body = await req.json().catch(() => ({}));
    const paket = body?.paket as PaketBerbayar;
    if (!paket || !(paket in HARGA_PAKET)) {
      return NextResponse.json(
        { error: "Paket tidak valid." },
        { status: 400 },
      );
    }

    const serverKey = process.env.MIDTRANS_SERVER_KEY || "";
    if (!serverKey) {
      return NextResponse.json(
        { error: "MIDTRANS_SERVER_KEY belum diatur di environment server." },
        { status: 500 },
      );
    }

    const grossAmount = HARGA_PAKET[paket].jumlah;
    const userIdShort = authData.user.id.replace(/-/g, "").slice(0, 8);
    const orderId = `PF-${paket.toUpperCase()}-${Date.now()}-${userIdShort}`;

    const { error: insertErr } = await admin.from("langganan_pengguna").insert({
      user_id: authData.user.id,
      paket,
      status: "pending",
      order_id: orderId,
    });

    if (insertErr) {
      return NextResponse.json(
        { error: "Gagal mencatat pengajuan langganan: " + insertErr.message },
        { status: 500 },
      );
    }

    const basicAuth = Buffer.from(`${serverKey}:`).toString("base64");
    const snapResp = await fetch(getMidtransSnapUrl(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${basicAuth}`,
      },
      body: JSON.stringify({
        transaction_details: {
          order_id: orderId,
          gross_amount: grossAmount,
        },
        customer_details: {
          email: authData.user.email,
        },
        item_details: [
          {
            id: `profolio-${paket}`,
            price: grossAmount,
            quantity: 1,
            name: `Profolio Paket ${HARGA_PAKET[paket].nama}`,
          },
        ],
      }),
    });

    const snapData = await snapResp.json().catch(() => ({}));
    if (!snapResp.ok || !snapData.token) {
      console.error(
        "Midtrans Snap error",
        snapResp.status,
        JSON.stringify(snapData),
      );
      const detail =
        snapData.error_messages?.[0] ||
        snapData.status_message ||
        (snapResp.status === 401
          ? "Server Key ditolak Midtrans (cek key & mode sandbox/production)."
          : `Midtrans membalas status ${snapResp.status}.`);
      return NextResponse.json({ error: detail }, { status: 502 });
    }

    return NextResponse.json({
      token: snapData.token,
      redirect_url: snapData.redirect_url,
      order_id: orderId,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Terjadi kesalahan server.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
