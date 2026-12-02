import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabaseAdmin";
import { verifyMidtransSignature } from "@/lib/midtrans";
import { petakanStatus, terapkanStatus } from "@/lib/langganan";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const orderId = String(body.order_id || "");
    const statusCode = String(body.status_code || "");
    const grossAmount = String(body.gross_amount || "");
    const signatureKey = String(body.signature_key || "");
    const transactionStatus = String(body.transaction_status || "");
    const fraudStatus = String(body.fraud_status || "");

    console.log("Midtrans webhook masuk", {
      orderId,
      transactionStatus,
      fraudStatus,
    });

    const valid = verifyMidtransSignature({
      orderId,
      statusCode,
      grossAmount,
      signatureKey,
    });
    if (!valid) {
      console.error("Midtrans webhook: signature tidak valid", orderId);
      return NextResponse.json(
        { error: "Signature tidak valid." },
        { status: 401 },
      );
    }

    const admin = createSupabaseAdmin();
    const hasil = await terapkanStatus(
      admin,
      orderId,
      petakanStatus(transactionStatus, fraudStatus),
    );
    console.log("Midtrans webhook hasil", orderId, hasil);
    if (hasil.error)
      return NextResponse.json({ error: hasil.error }, { status: 500 });

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error.";
    console.error("Midtrans webhook error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
