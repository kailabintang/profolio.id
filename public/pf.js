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

/* ===== Tautan aman: selalu http(s), jadi "javascript:" tidak pernah jadi link ===== */
function pfUrl(v) {
  v = (v || "").trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : "https://" + v;
}
function igUser(v) {
  return (v || "")
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/[/?#].*$/, "")
    .replace(/^@/, "");
}
function igNode(v) {
  const u = igUser(v);
  if (!u) return null;
  return el("a", null, "@" + u, {
    href: "https://instagram.com/" + encodeURIComponent(u),
    rel: "noopener",
    target: "_blank",
  });
}
function tautanNode(v) {
  const u = pfUrl(v);
  if (!u) return null;
  return el(
    "a",
    null,
    u.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, ""),
    {
      href: u,
      rel: "noopener",
      target: "_blank",
    },
  );
}
// Tujuan tombol ajakan kerja sama: WhatsApp/email dulu, lalu Instagram, lalu tautan.
function ctaHref(s) {
  const kn = kontakNode(s.kontak);
  if (kn && kn.tagName === "A") return kn.getAttribute("href");
  const ig = igNode(s.instagram);
  if (ig) return ig.getAttribute("href");
  const t = pfUrl(s.tautan);
  return t || "";
}

/* ===== Katalog tools: ketik nama, logo muncul otomatis =====
   ab = kotak huruf buatan sendiri (logo Adobe tidak ada di pustaka ikon bebas)
   si = nama ikon di Simple Icons; kalau gagal dimuat, jatuh ke huruf awal. */
var PF_TOOLS = [
  {
    n: "Photoshop",
    k: ["photoshop", "adobephotoshop", "ps"],
    ab: "Ps",
    bg: "#001E36",
    fg: "#31A8FF",
  },
  {
    n: "Illustrator",
    k: ["illustrator", "adobeillustrator", "ai"],
    ab: "Ai",
    bg: "#330000",
    fg: "#FF9A00",
  },
  {
    n: "InDesign",
    k: ["indesign", "adobeindesign", "id"],
    ab: "Id",
    bg: "#49021F",
    fg: "#FF3366",
  },
  {
    n: "After Effects",
    k: ["aftereffects", "adobeaftereffects", "ae"],
    ab: "Ae",
    bg: "#00005B",
    fg: "#9999FF",
  },
  {
    n: "Premiere Pro",
    k: ["premiere", "premierepro", "adobepremiere", "adobepremierepro", "pr"],
    ab: "Pr",
    bg: "#00005B",
    fg: "#9999FF",
  },
  {
    n: "Lightroom",
    k: ["lightroom", "adobelightroom", "lr"],
    ab: "Lr",
    bg: "#001E36",
    fg: "#31A8FF",
  },
  {
    n: "Adobe XD",
    k: ["xd", "adobexd"],
    ab: "Xd",
    bg: "#470137",
    fg: "#FF61F6",
  },
  {
    n: "Canva",
    k: ["canva"],
    file: "canva.png",
    ab: "Ca",
    bg: "#00C4CC",
    fg: "#FFFFFF",
  },
  { n: "Figma", k: ["figma"], si: "figma" },
  { n: "Sketch", k: ["sketch"], si: "sketch" },
  { n: "Notion", k: ["notion"], si: "notion" },
  { n: "Blender", k: ["blender"], si: "blender" },
  { n: "CapCut", k: ["capcut"], si: "capcut" },
  {
    n: "DaVinci Resolve",
    k: ["davinci", "davinciresolve", "resolve"],
    si: "davinciresolve",
  },
  { n: "Procreate", k: ["procreate"], ab: "Pc", bg: "#1b1b1f", fg: "#ffffff" },
  {
    n: "Affinity",
    k: ["affinity", "affinitydesigner", "affinityphoto"],
    si: "affinity",
  },
  { n: "CorelDRAW", k: ["coreldraw", "corel"], si: "coreldraw" },
  { n: "SketchUp", k: ["sketchup"], si: "sketchup" },
  { n: "AutoCAD", k: ["autocad"], si: "autodesk" },
  { n: "Revit", k: ["revit"], ab: "R", bg: "#0696D7", fg: "#ffffff" },
  { n: "Lumion", k: ["lumion"], ab: "Lu", bg: "#1B2A3A", fg: "#ffffff" },
  {
    n: "FL Studio",
    k: ["flstudio", "fl"],
    ab: "FL",
    bg: "#F58220",
    fg: "#ffffff",
  },
  { n: "Ableton Live", k: ["ableton", "abletonlive"], si: "abletonlive" },
  { n: "Logic Pro", k: ["logic", "logicpro"], si: "apple" },
  {
    n: "Excel",
    k: ["excel", "microsoftexcel"],
    ab: "X",
    bg: "#107C41",
    fg: "#ffffff",
  },
  {
    n: "Word",
    k: ["word", "microsoftword"],
    ab: "W",
    bg: "#185ABD",
    fg: "#ffffff",
  },
  {
    n: "PowerPoint",
    k: ["powerpoint", "ppt", "microsoftpowerpoint"],
    ab: "P",
    bg: "#C43E1C",
    fg: "#ffffff",
  },
  {
    n: "Google Analytics",
    k: ["googleanalytics", "ga4"],
    si: "googleanalytics",
  },
  { n: "WordPress", k: ["wordpress", "wp"], si: "wordpress" },
  { n: "Webflow", k: ["webflow"], si: "webflow" },
  { n: "HTML", k: ["html", "html5"], si: "html5" },
  { n: "CSS", k: ["css", "css3"], si: "css3" },
  { n: "JavaScript", k: ["javascript", "js"], si: "javascript" },
  { n: "TypeScript", k: ["typescript", "ts"], si: "typescript" },
  { n: "React", k: ["react", "reactjs"], si: "react" },
  { n: "Next.js", k: ["nextjs", "next"], si: "nextdotjs" },
  { n: "Vue", k: ["vue", "vuejs"], si: "vuedotjs" },
  { n: "Tailwind CSS", k: ["tailwind", "tailwindcss"], si: "tailwindcss" },
  { n: "Node.js", k: ["nodejs", "node"], si: "nodedotjs" },
  { n: "Python", k: ["python"], si: "python" },
  { n: "PHP", k: ["php"], si: "php" },
  { n: "Laravel", k: ["laravel"], si: "laravel" },
  { n: "MySQL", k: ["mysql"], si: "mysql" },
  { n: "Supabase", k: ["supabase"], si: "supabase" },
  { n: "Firebase", k: ["firebase"], si: "firebase" },
  { n: "Git", k: ["git"], si: "git" },
  { n: "GitHub", k: ["github"], si: "github" },
  {
    n: "VS Code",
    k: ["vscode", "visualstudiocode"],
    ab: "VS",
    bg: "#007ACC",
    fg: "#ffffff",
  },
  { n: "Flutter", k: ["flutter"], si: "flutter" },
  { n: "Kotlin", k: ["kotlin"], si: "kotlin" },
  { n: "Unity", k: ["unity"], si: "unity" },
  { n: "Instagram", k: ["instagram", "ig"], si: "instagram" },
  { n: "TikTok", k: ["tiktok"], si: "tiktok" },
  { n: "YouTube", k: ["youtube", "yt"], si: "youtube" },
  { n: "Slack", k: ["slack"], si: "slack" },
  { n: "Trello", k: ["trello"], si: "trello" },
];
window.PF_TOOLS = PF_TOOLS;
var pfNorm = (v) => (v || "").toLowerCase().replace(/[^a-z0-9]/g, "");
function cariTool(v) {
  const k = pfNorm(v);
  if (!k) return null;
  return PF_TOOLS.find((t) => t.k.includes(k) || pfNorm(t.n) === k) || null;
}

function hurufIkon(txt, bg, fg) {
  const i = el("span", "ti", txt);
  if (bg) {
    i.style.background = bg;
    i.style.color = fg || "#fff";
  }
  return i;
}
function toolNode(nama) {
  const t = cariTool(nama);
  const li = el("li", "tool");
  let ikon;
  if (t && t.file) {
    // Logo dari berkas sendiri (public/assets/tools/<file>); kalau belum ada, pakai ubin huruf.
    ikon = el("span", "ti img");
    const im = el("img", null, null, {
      src: "/assets/tools/" + t.file,
      alt: "",
      loading: "lazy",
      width: "28",
      height: "28",
    });
    im.addEventListener("error", () => {
      const cadangan = hurufIkon(t.ab || t.n[0].toUpperCase(), t.bg, t.fg);
      ikon.replaceWith(cadangan);
    });
    ikon.append(im);
  } else if (t && t.ab) ikon = hurufIkon(t.ab, t.bg, t.fg);
  else if (t && t.si) {
    ikon = el("span", "ti img");
    const im = el("img", null, null, {
      src: "https://cdn.simpleicons.org/" + t.si,
      alt: "",
      loading: "lazy",
      width: "28",
      height: "28",
    });
    im.addEventListener("error", () => {
      ikon.classList.remove("img");
      ikon.replaceChildren(document.createTextNode(t.n[0].toUpperCase()));
    });
    ikon.append(im);
  } else ikon = hurufIkon((nama || "?").trim()[0].toUpperCase());
  li.append(ikon, el("span", "tn", t ? t.n : nama));
  return li;
}

function pfBagian(judul, cls) {
  const s = el("section", cls);
  s.append(el("h2", null, judul));
  return s;
}
var adaIsi = (a) =>
  Array.isArray(a) && a.some((x) => (x || "").toString().trim());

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

  // Tentang
  if (editable || s.tentang) {
    const s1 = el("section", "s-tentang");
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

  // Layanan
  const ly = (s.layanan || []).filter((x) => (x || "").trim());
  if (ly.length) {
    const sl = pfBagian("Layanan", "s-layanan");
    const ul = el("ul", "chips");
    ly.forEach((x) => ul.append(el("li", null, x)));
    sl.append(ul);
    parts.push(sl);
  }

  // Tools
  const tl = (s.tools || []).filter((x) => (x || "").trim());
  if (tl.length) {
    const st = pfBagian("Tools", "s-tools");
    const ul = el("ul", "tools");
    tl.forEach((x) => ul.append(toolNode(x)));
    st.append(ul);
    parts.push(st);
  }

  // Karya
  const ks = s.karya || [];
  if (editable || ks.length) {
    const s2 = el("section", "s-karya");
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

  // Pengalaman
  const pg = (s.pengalaman || []).filter((x) => x && (x.posisi || x.tempat));
  if (pg.length) {
    const sp = pfBagian("Pengalaman", "s-pengalaman");
    const ol = el("ol", "tl");
    pg.forEach((x) => {
      const li = el("li");
      li.append(el("h3", null, x.posisi || x.tempat));
      const meta = [x.posisi ? x.tempat : "", x.periode]
        .filter((v) => (v || "").trim())
        .join("  ·  ");
      if (meta) li.append(el("p", "meta", meta));
      if ((x.deskripsi || "").trim()) li.append(el("p", "dsc", x.deskripsi));
      ol.append(li);
    });
    sp.append(ol);
    parts.push(sp);
  }

  // Sertifikat dan penghargaan
  const sr = (s.sertifikat || []).filter((x) => x && (x.nama || "").trim());
  if (sr.length) {
    const ss = pfBagian("Sertifikat dan penghargaan", "s-sertif");
    const ul = el("ul", "sert");
    sr.forEach((x) => {
      const li = el("li");
      const t = el("div", "sn");
      const url = pfUrl(x.tautan);
      t.append(
        url
          ? el("a", null, x.nama, {
              href: url,
              rel: "noopener",
              target: "_blank",
            })
          : document.createTextNode(x.nama),
      );
      li.append(t);
      const meta = [x.penerbit, x.tahun]
        .filter((v) => (v || "").trim())
        .join("  ·  ");
      if (meta) li.append(el("p", "meta", meta));
      ul.append(li);
    });
    ss.append(ul);
    parts.push(ss);
  }

  // Ajakan bertindak
  const href = ctaHref(s);
  if (href && s.ctaOn !== false) {
    const c = el("div", "cta");
    c.append(
      el("p", "cta-t", (s.ctaJudul || "").trim() || "Ayo kerja sama!"),
      el("a", "cta-b", (s.ctaTombol || "").trim() || "Hubungi saya", {
        href,
        rel: "noopener",
      }),
    );
    parts.push(c);
  }

  // Kontak
  const ft = el("footer", "kontak");
  const items = [
    kontakNode(s.kontak),
    igNode(s.instagram),
    tautanNode(s.tautan),
  ].filter(Boolean);
  if (items.length || editable) {
    const row = el("div", "kontak-row");
    row.append(el("span", null, "Kontak: "));
    if (items.length)
      items.forEach((n, i) => {
        if (i) row.append(document.createTextNode("  ·  "));
        row.append(n);
      });
    else row.append(el("span", "kosong", "email, WhatsApp, atau Instagram"));
    ft.append(row);
  }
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
