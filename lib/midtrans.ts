import crypto from "node:crypto";

export const HARGA_PAKET = {
  bulanan: {
    nama: "Bulanan",
    jumlah: 50000,
    label: "Rp 50.000",
    durasiHari: 30,
  },
  tahunan: {
    nama: "Tahunan",
    jumlah: 500000,
    label: "Rp 500.000",
    durasiHari: 365,
  },
} as const;

export type PaketBerbayar = keyof typeof HARGA_PAKET;

export function isMidtransProduction(): boolean {
  return process.env.MIDTRANS_IS_PRODUCTION === "true";
}

export function getMidtransSnapUrl(): string {
  return isMidtransProduction()
    ? "https://app.midtrans.com/snap/v1/transactions"
    : "https://app.sandbox.midtrans.com/snap/v1/transactions";
}

export function getMidtransSnapJsUrl(): string {
  return isMidtransProduction()
    ? "https://app.midtrans.com/snap/snap.js"
    : "https://app.sandbox.midtrans.com/snap/snap.js";
}

export function verifyMidtransSignature(params: {
  orderId: string;
  statusCode: string;
  grossAmount: string;
  signatureKey: string;
}): boolean {
  const serverKey = process.env.MIDTRANS_SERVER_KEY || "";
  if (!serverKey) return false;

  const raw = `${params.orderId}${params.statusCode}${params.grossAmount}${serverKey}`;
  const expected = crypto.createHash("sha512").update(raw).digest("hex");
  return params.signatureKey === expected;
}

export function getMidtransApiBase(): string {
  return isMidtransProduction()
    ? "https://api.midtrans.com"
    : "https://api.sandbox.midtrans.com";
}
