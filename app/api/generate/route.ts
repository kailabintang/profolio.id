import { NextRequest, NextResponse } from "next/server";

interface KaryaInput {
  judul?: string;
  deskripsi?: string;
  keterangan?: string;
}

const rapiKalimat = (teks: string) => {
  const bersih = teks.trim().replace(/\s+/g, " ");
  if (!bersih) return "";
  const kapital = bersih[0].toUpperCase() + bersih.slice(1);
  return /[.!?]$/.test(kapital) ? kapital : `${kapital}.`;
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const nama = String(body.nama || "").trim();
    const bidang = String(body.bidang || "kreatif").trim();
    // Form lama mengirim cerita lewat "pengalaman", form baru lewat "tentang".
    const cerita = String(body.tentang || body.pengalaman || "").trim();
    const karyaList: KaryaInput[] = Array.isArray(body.karya) ? body.karya : [];
    const bidangKecil = bidang.toLowerCase();

    // Tagline berdiri sendiri: nama sudah tampil di atasnya, jadi tidak diulang.
    const tagline = `${rapiKalimat(bidang).replace(/\.$/, "")} yang menaruh perhatian pada detail dan hasil yang jelas.`;

    // Tentang: sapaan + cerita asli pengguna (maksimal 3 kalimat) + ajakan.
    const kalimat = cerita
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?])\s+/)
      .filter(Boolean)
      .slice(0, 3)
      .map(rapiKalimat)
      .join(" ");
    const tentang = [
      nama ? `Halo, saya ${nama}, ${bidangKecil}.` : `Saya ${bidangKecil}.`,
      kalimat,
      "Terbuka untuk kolaborasi dan proyek baru.",
    ]
      .filter(Boolean)
      .join(" ");

    // Deskripsi karya: hanya isi penjelasan. Judul sudah tampil sendiri di kartu,
    // jadi tidak ditempel lagi di depan kalimat.
    const karya = karyaList.map((item) => {
      const judul = String(item?.judul || "").trim();
      const desk = String(item?.deskripsi || item?.keterangan || "").trim();
      if (desk) return rapiKalimat(desk);
      return judul
        ? `Karya ${bidangKecil} yang dirancang dengan fokus pada kejelasan dan hasil akhir yang rapi.`
        : `Proyek ${bidangKecil} yang menonjolkan proses kreatif dan hasil nyata.`;
    });

    return NextResponse.json({ tagline, tentang, karya });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal memproses AI." },
      { status: 500 },
    );
  }
}
