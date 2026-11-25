function el(tag, cls, txt, attrs) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt != null) e.textContent = txt;
  if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
  return e;
}

function kontakNode(v) {
  v = (v || "").trim();
  if (!v) return null;
  const d = v.replace(/\D/g, "");
  if (/^\S+@\S+\.\S+$/.test(v))
    return el("a", null, v, { href: "mailto:" + v });
  if (d.length >= 9)
    return el("a", null, v, {
      href: "https://wa.me/" + (d.startsWith("0") ? "62" + d.slice(1) : d),
      rel: "noopener",
    });
  return el("span", null, v);
}

function renderPf(pf, s, editable) {
  pf.dataset.tema = [
    "klasik",
    "desain",
    "fotografi",
    "penulis",
    "video",
    "dev",
    "uiux",
    "ilustrator",
    "arsitek",
    "musisi",
    "kreator",
  ].includes(s.tema)
    ? s.tema
    : "klasik";
  const ed = (f, ph, i) => {
    if (!editable) return null;
    const o = { contenteditable: "true", "data-f": f, "data-ph": ph };
    if (i != null) o["data-i"] = i;
    return o;
  };

  const head = el("header", "pf-head");
  if (s.foto)
    head.append(
      el("img", "pf-foto", null, {
        src: s.foto,
        alt: "Foto " + (s.nama || "profil"),
      }),
    );
  const box = el("div");
  box.append(
    el("h1", s.nama ? "" : "kosong", s.nama || "Nama kamu"),
    el("p", s.bidang ? "bid" : "bid kosong", s.bidang || "Bidang kamu"),
  );
  if (editable || s.tagline)
    box.append(
      el(
        "p",
        "tag",
        s.tagline || "",
        ed("tagline", "Satu kalimat tentang kamu"),
      ),
    );
  head.append(box);
  const parts = [head];

  if (editable || s.tentang) {
    const s1 = el("section");
    s1.append(
      el("h2", null, "Tentang"),
      el(
        "p",
        null,
        s.tentang || "",
        ed("tentang", "Ceritakan dirimu dalam 2-3 kalimat"),
      ),
    );
    parts.push(s1);
  }

  const ks = s.karya || [];
  if (editable || ks.length) {
    const s2 = el("section");
    const g = el("div", "grid");
    ks.forEach((k, i) => {
      const f = el("figure");
      f.append(
        k.img
          ? el("img", null, null, {
              src: k.img,
              alt: k.judul || "Karya " + (i + 1),
              loading: "lazy",
            })
          : el("div", "noimg"),
      );
      const c = el("figcaption");
      c.append(
        el("h3", k.judul ? "" : "kosong", k.judul || "Judul karya"),
        el(
          "p",
          null,
          k.deskripsi || "",
          ed("kdesk", "Penjelasan singkat karya", i),
        ),
      );
      f.append(c);
      g.append(f);
    });
    if (!ks.length) g.append(el("p", "kosong", "Tambahkan karya di formulir."));
    s2.append(el("h2", null, "Karya"), g);
    parts.push(s2);
  }

  const ft = el("footer", "kontak");
  const kn = kontakNode(s.kontak);
  if (kn || editable)
    ft.append(
      el("span", null, "Kontak: "),
      kn || el("span", "kosong", "email atau WhatsApp"),
    );
  const brand = el("p", "brand");
  brand.append(
    editable
      ? document.createTextNode("Dibuat dengan Profolio")
      : el("a", null, "Dibuat dengan Profolio", { href: "/" }),
  );
  ft.append(brand);
  parts.push(ft);

  pf.replaceChildren(...parts);
}
