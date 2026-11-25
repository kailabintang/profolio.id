import { NextRequest, NextResponse } from "next/server";

interface KaryaInput {
  judul?: string;
  deskripsi?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const nama = String(body.nama || "Pengguna").trim();
    const bidang = String(body.bidang || "kreatif").trim();
    const tentang = String(body.tentang || "").trim();
    const karyaList: KaryaInput[] = Array.isArray(body.karya) ? body.karya : [];

    const rapiKalimat = (teks: string) => {
      const bersih = teks.trim().replace(/\s+/g, " ");
      if (!bersih) return "";
      const kapital = bersih[0].toUpperCase() + bersih.slice(1);
      return /[.!?]$/.test(kapital) ? kapital : `${kapital}.`;
    };

    const tagline = `${nama} — ${rapiKalimat(bidang).replace(/\.$/, "")} dengan fokus pada hasil yang jelas dan berdampak.`;
    const tentangRapi = `${rapiKalimat(tentang)} Terbuka untuk kolaborasi dan proyek baru.`;

    const karyaRapi = karyaList.map((item, idx) => {
      const judul = String(item?.judul || "").trim() || `Karya #${idx + 1}`;
      const desk = String(item?.deskripsi || "").trim();
      if (desk) {
        return `${judul} — ${rapiKalimat(desk)}`;
      }
      return `${judul} — karya di bidang ${bidang.toLowerCase()} yang disusun dengan pendekatan terstruktur dan rapi.`;
    });

    return NextResponse.json({
      tagline,
      tentang: tentangRapi,
      karya: karyaRapi,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal memproses AI." },
      { status: 500 },
    );
  }
}
