"use client";
import { JsonLd, webPageJsonLd, breadcrumbsJsonLd } from "@/lib/seo";
import Reveal from "@/components/Reveal";

export default function ResearchPage() {
  // ---------- JSON-LD Structured Data ----------
  const researchSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Research & Innovation",
        url: "https://www.alphineai.com/research",
        description:
          "Alphine AI focuses its research on dependable AI communication and secure engineering automation.",
      },
    ],
  };

  return (
    <section className="min-h-[90vh] flex flex-col items-center text-center px-8 space-y-8">
      {/* ---------- Structured Data (JSON-LD) ---------- */}
      <JsonLd
        json={webPageJsonLd({
          title: "Research & Innovation | Alphine AI",
          description:
            "Explore Alphine AI’s research priorities in responsible AI communication, secure engineering automation and evidence-based evaluation.",
          path: "/research",
        })}
      />
      <JsonLd
        json={breadcrumbsJsonLd([
          { name: "Home", path: "/" },
          { name: "Research & Innovation", path: "/research" },
        ])}
      />
      <JsonLd json={researchSchema} />

      {/* ---------- Page Content (unchanged) ---------- */}
      <Reveal>
        <h1 className="text-5xl font-bold text-yellow-400 mt-10">
          Research & Innovation
        </h1>
        <p className="max-w-4xl text-gray-300 mt-4 text-lg leading-relaxed">
          Our current research priorities support dependable AI communication,
          secure development automation, and evidence-based evaluation.
          Research directions are evaluated for customer value, feasibility and responsible use.
        </p>
      </Reveal>

      <Reveal>
        <div className="max-w-5xl text-left space-y-6 text-gray-300">
          <div className="glass p-6">
            <h3 className="text-xl text-yellow-300 font-semibold mb-2">Responsible AI Communication</h3>
            <p>Research priorities include speech quality, reliability, and privacy for ACA.</p>
          </div>
          <div className="glass p-6">
            <h3 className="text-xl text-yellow-300 font-semibold mb-2">Development Automation</h3>
            <p>Internal engineering research focuses on reliable implementation, testing and verified outcomes.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
