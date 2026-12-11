import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata, webPageJsonLd, breadcrumbsJsonLd, JsonLd } from "@/lib/seo";

// ---------- Products Page Metadata ----------
export const metadata: Metadata = buildPageMetadata({
  title: "Alphine AI Products — Ethical, Scalable Intelligence Platforms",
  description:
    "Explore Alphine AI’s Automated Call Attender (ACA), a multilingual AI voice platform under development for secure business communication.",
  path: "/products",
  keywords: [
    "Alphine AI products",
    "AI automation",
    "AI for business",
    "AI platforms",
    "ACA platform",
    "AI call answering",
    "AI voice assistant",
  ],
});