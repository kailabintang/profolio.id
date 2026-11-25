import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { css, html, scripts } from "@/lib/static/langganan";

export const metadata: Metadata = { title: "Pembayaran Langganan | Profolio", robots: { index: false } };

export default function Page() {
  return <StaticPage css={css} html={html} scripts={scripts} needs={["snap"]} />;
}
