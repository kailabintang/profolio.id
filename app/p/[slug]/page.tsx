import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { css, html, scripts } from "@/lib/static/publik";

export const metadata: Metadata = { title: "Portofolio | Profolio" };

export default function Page() {
  return <StaticPage css={css} html={html} scripts={scripts} needs={["pf"]} />;
}
