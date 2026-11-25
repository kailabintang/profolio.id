import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabaseAdmin";
import { verifyMidtransSignature } from "@/lib/midtrans";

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
      return NextResponse.json({ error: "Signature tidak valid." }, { status: 401 });
    }

    const parts = orderId.split("-");
    const userPrefix = parts[3] || "";

    let statusBaru: "pending" | "active" | "cancelled" = "pending";
    if (
      transactionStatus === "settlement" ||
      (transactionStatus === "capture" && fraudStatus !== "challenge")
    ) {
      statusBaru = "active";
    } else if (["cancel", "deny", "expire"].includes(transactionStatus)) {
      statusBaru = "cancelled";
    }

    const admin = createSupabaseAdmin();
    const { data: rows } = await admin
      .from("langganan_pengguna")
      .select("id, user_id")
      .eq("status", "pending")
      .order("created_at", { ascending: false })
      .limit(30);

    const target = (rows || []).find((r) =>
      String(r.user_id || "").replace(/-/g, "").startsWith(userPrefix),
    );

    if (target) {
      await admin
        .from("langganan_pengguna")
        .update({
          status: statusBaru,
          updated_at: new Date().toISOString(),
        })
        .eq("id", target.id);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
