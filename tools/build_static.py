#!/usr/bin/env python3
"""Ubah tools/src/*.html (desain statis Profolio) menjadi modul TS di lib/static/.
Jalankan ulang: python3 tools/build_static.py"""
import re, json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
SRC = R / "tools/src"
OUT = R / "lib/static"
OUT.mkdir(parents=True, exist_ok=True)

def rewrite(t):
    t = t.replace("app.html?paket=", "/langganan?paket=")
    t = t.replace("bayar.html?paket=", "/langganan?paket=")
    t = t.replace("app.html?t=", "/buat?t=")
    t = t.replace("index.html#harga", "/#harga")
    t = t.replace("/login.html", "/login")
    t = t.replace("/bayar.html", "/langganan").replace("/app.html", "/buat")
    t = re.sub(r'(?<![\w/.-])app\.html', "/buat", t)
    return t

def build(name, f, drop_scripts=()):
    s = (SRC / f).read_text()
    s = s[: s.index("</html>") + 7]  # buang sisa teks di luar </html>
    css = "\n".join(re.findall(r"<style[^>]*>(.*?)</style>", s, re.S))
    body = s[s.index("<body") :]
    body = body[body.index(">") + 1 : body.rindex("</body>")]
    scripts = []
    for m in re.finditer(r"<script(?P<a>[^>]*)>(?P<b>.*?)</script>", body, re.S):
        if "src=" in m.group("a"):
            continue
        code = m.group("b").strip()
        if code:
            scripts.append(code)
    body = re.sub(r"<script.*?</script>", "", body, flags=re.S)
    scripts = [c for c in scripts if not any(d in c for d in drop_scripts)]
    css, body = rewrite(css), rewrite(body)
    scripts = [rewrite(c) for c in scripts]
    return css, body.strip(), scripts

def write(name, css, html, scripts):
    j = lambda x: json.dumps(x, ensure_ascii=False)
    (OUT / f"{name}.ts").write_text(
        f"// Dibuat otomatis oleh tools/build_static.py\nexport const css = {j(css)};\nexport const html = {j(html)};\nexport const scripts: string[] = {j(scripts)};\n"
    )

# landing
c, h, sc = build("landing", "index.html")
write("landing", c, h, sc)

# login
c, h, sc = build("login", "login.html")
sc = [x.replace("Bulanan (Rp50.000/bln)", "Bulanan (Rp50.000/bln)").replace("Tahunan (Rp500.000/thn)", "Tahunan (Rp500.000/thn)") for x in sc]
sc = [x.replace('if (!tujuan) tujuan = "/buat";', 'if (!tujuan) tujuan = "/buat";\n        if (!/^\\/(?!\\/)/.test(tujuan)) tujuan = "/buat";') for x in sc]
write("login", c, h, sc)

# langganan (bayar)
c, h, sc = build("langganan", "bayar.html")
sc = [x.replace("/login?next=", "/login?next=") for x in sc]
write("langganan", c, h, sc)

# halaman buat (app)
c, h, sc = build("buat", "app.html", drop_scripts=("File pf-contoh.js belum ada",))
patched = []
for x in sc:
    if "const MAX = 6;" in x:
        x = x.replace(
            "const paket = () => (DEMO ? pov : session ? \"gratis\" : \"tamu\");",
            "let langg = false;\n      async function cekLangganan() {\n        langg = false;\n        try {\n          if (session?.user?.id) {\n            const { data } = await sb.from(\"langganan_pengguna\").select(\"status\").eq(\"user_id\", session.user.id).eq(\"status\", \"active\").maybeSingle();\n            langg = !!data;\n          }\n        } catch {}\n      }\n      const paket = () => (DEMO ? pov : session ? (langg ? \"langganan\" : \"gratis\") : \"tamu\");",
        )
        x = x.replace(
            "sb.auth.onAuthStateChange((_e, s) => {\n        session = s;\n        akunUI();\n      });",
            "sb.auth.onAuthStateChange((_e, s) => {\n        session = s;\n        akunUI();\n        cekLangganan().then(akunUI);\n      });",
        )
        x = x.replace(
            "session = data.session;\n        akunUI();\n        await muat();",
            "session = data.session;\n        await cekLangganan();\n        akunUI();\n        await muat();",
        )
        assert "cekLangganan().then" in x and "await cekLangganan();" in x and "let langg" in x
    patched.append(x)
write("buat", c, h, patched)

# halaman publik
c, h, sc = build("publik", "p.html")
write("publik", c + "\n.aksi[hidden]{display:none}", h, sc)
print("ok")
