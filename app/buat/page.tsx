import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { css, html, scripts } from "@/lib/static/buat";

export const metadata: Metadata = { title: "Buat Portofolio | Profolio", robots: { index: false } };

export default function Page() {
  return <StaticPage css={css} html={html} scripts={scripts} needs={["pf"]} />;
}
