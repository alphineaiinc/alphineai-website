import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { buildPageMetadata, webPageJsonLd, breadcrumbsJsonLd, JsonLd } from "@/lib/seo";

// ---------- Research Page Metadata ----------
export const metadata: Metadata = buildPageMetadata({
  title: "Research & Innovation | Alphine AI",
  description:
    "Explore Alphine AI’s research priorities in responsible AI communication, secure engineering automation and evidence-based evaluation.",
  path: "/research",
  keywords: [
    "Alphine AI research",
    "AI innovation",
    "ethical AI research",
    "AI transparency",
    "AI evaluation",
    "AI engineering",
    "AI models",
  ],
});