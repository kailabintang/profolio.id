import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { css, html, scripts } from "@/lib/static/template";

export const metadata: Metadata = { title: "Contoh Template | Profolio" };

export default function Page() {
  return <StaticPage css={css} html={html} scripts={scripts} needs={["pf"]} />;
}
