import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { css, html, scripts } from "@/lib/static/galeri";

export const metadata: Metadata = { title: "Galeri Template | Profolio" };

export default function Page() {
  return <StaticPage css={css} html={html} scripts={scripts} needs={["pf"]} />;
}
