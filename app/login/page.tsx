import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { css, html, scripts } from "@/lib/static/login";

export const metadata: Metadata = { title: "Masuk ke Profolio" };

export default function Page() {
  return <StaticPage css={css} html={html} scripts={scripts} needs={[]} />;
}
