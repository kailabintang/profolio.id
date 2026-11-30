import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { css, html, scripts } from "@/lib/static/tentang";

export const metadata: Metadata = { title: "Tentang Profolio" };

export default function Page() {
  return <StaticPage css={css} html={html} scripts={scripts} needs={[]} />;
}
