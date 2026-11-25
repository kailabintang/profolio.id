import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { css, html, scripts } from "@/lib/static/landing";

export const metadata: Metadata = { title: "Profolio: Portofolio online jadi dalam hitungan menit", description: "Buat portofolio online hanya dengan mengisi form. Tanpa koding, langsung dapat link pribadi." };

export default function Page() {
  return <StaticPage css={css} html={html} scripts={scripts} needs={["pf", "gsap"]} />;
}
