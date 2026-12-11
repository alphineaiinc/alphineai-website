"use client";

import Link from "next/link";
import { JsonLd, webPageJsonLd, breadcrumbsJsonLd } from "@/lib/seo";

// ---------- Product Type ----------
type Product = {
  title: string;
  problem: string;
  building: string;
  benefits: string[];
};

// ---------- Product List ----------
const products: Product[] = [
  {
    title: "Automated Call Attender (ACA)",
    problem:
      "Organizations lose opportunities when calls go unanswered, conversations aren’t captured, or follow-ups fail. Manual handling is costly, inconsistent, and difficult to measure.",
    building:
      "A real-time, multilingual conversation layer that understands intent, routes requests, and completes tasks. Low-latency speech, explainable decisions, and secure integrations form the backbone.",
    benefits: [
      "Designed to answer calls around the clock, subject to supported service coverage.",
      "Reduce operational workload with automated routing and summaries.",
      "Plug into CRM, ticketing, and knowledge bases with clear audit trails.",
      "Privacy-first design with minimized retention.",
    ],
  },
];

export default function ProductsPage() {
  // ---------- Structured Data (JSON-LD) ----------
  const productSchema = products.map((p) => ({
    "@type": "Product",
    name: p.title,
    description: p.building,
    brand: { "@type": "Organization", name: "Alphine AI" },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Problem", value: p.problem },
      { "@type": "PropertyValue", name: "Benefits", value: p.benefits.join(", ") },
    ],
  }));

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
      {/* ---------- Structured Data JSON-LD ---------- */}
      <JsonLd
        json={webPageJsonLd({
          title: "Alphine AI Products — Ethical, Scalable Intelligence Platforms",
          description:
            "Explore Alphine AI’s Automated Call Attender (ACA), a multilingual voice and business communication platform under development.",
          path: "/products",
        })}
      />
      <JsonLd json={breadcrumbsJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])} />
      <JsonLd
        json={{
          "@context": "https://schema.org",
          "@graph": productSchema,
        }}
      />

      {/* ---------- Page Content ---------- */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-[#B8860B]">Products</h1>
      <p className="mt-3 text-gray-700">
        Our primary commercial product is the Automated Call Attender (ACA), currently under development and validation. Development Automation is our internal engineering initiative supporting delivery and future approved products.
      </p>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        {products.map((p) => (
          <div key={p.title} className="border rounded-2xl p-6 bg-white shadow-sm">
            <h2 className="text-xl font-bold text-[#B8860B]">{p.title}</h2>
            <div className="mt-3">
              <p className="font-semibold">Problem</p>
              <p className="text-gray-700">{p.problem}</p>
            </div>
            <div className="mt-3">
              <p className="font-semibold">What we’re building</p>
              <p className="text-gray-700">{p.building}</p>
            </div>
            <div className="mt-3">
              <p className="font-semibold">Benefits</p>
              <ul className="list-disc pl-5 text-gray-700">
                {p.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-block px-4 py-2 rounded-lg border border-[#B8860B] text-[#B8860B] hover:bg-[#B8860B] hover:text-white transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-10 text-gray-600">
        ACA is under active development. Availability, pilot scope and technical documentation will be announced as qualification is completed.
      </p>
    </div>
  );
}
