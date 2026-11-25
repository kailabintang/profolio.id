"use client";
import { useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

type Need = "pf" | "gsap" | "snap";

function loadScript(src: string, attrs: Record<string, string> = {}) {
  return new Promise<void>((ok) => {
    const old = document.querySelector(`script[data-pf-src="${src}"]`);
    if (old) return ok();
    const s = document.createElement("script");
    s.src = src;
    s.dataset.pfSrc = src;
    for (const k in attrs) s.setAttribute(k, attrs[k]);
    s.onload = () => ok();
    s.onerror = () => ok();
    document.head.appendChild(s);
  });
}

export default function StaticPage({
  css,
  html,
  scripts,
  needs = [],
}: {
  css: string;
  html: string;
  scripts: string[];
  needs?: Need[];
}) {
  useEffect(() => {
    let batal = false;
    (async () => {
      const w = window as any;
      w.supabase = { createClient };
      w.PROFOLIO = {
        SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
        SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
        MIDTRANS_CLIENT_KEY: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "",
      };
      if (needs.includes("gsap")) {
        const g = (await import("gsap")).default;
        const st = (await import("gsap/ScrollTrigger")).ScrollTrigger;
        g.registerPlugin(st);
        w.gsap = g;
        w.ScrollTrigger = st;
      }
      if (needs.includes("pf")) {
        await loadScript("/pf.js");
        await loadScript("/pf-contoh.js");
      }
      if (needs.includes("snap")) {
        const prod = process.env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION === "true";
        const s = document.createElement("script");
        s.id = "midtrans-snap-script";
        s.src = prod
          ? "https://app.midtrans.com/snap/snap.js"
          : "https://app.sandbox.midtrans.com/snap/snap.js";
        s.setAttribute("data-client-key", w.PROFOLIO.MIDTRANS_CLIENT_KEY);
        document.head.appendChild(s);
      }
      if (batal) return;
      for (const code of scripts) {
        try {
          new Function(code)();
        } catch (e) {
          console.error("Skrip halaman gagal:", e);
        }
      }
    })();
    return () => {
      batal = true;
    };
  }, [needs, scripts]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
