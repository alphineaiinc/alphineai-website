import type { Metadata } from "next";
import { buildPageMetadata, webPageJsonLd, breadcrumbsJsonLd, JsonLd } from "@/lib/seo";

// ---------- Privacy Page Metadata ----------
export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Alphine AI",
  description:
    "Read Alphine AI’s privacy policy to understand how we protect user data, ensure transparency, and uphold ethical data practices.",
  path: "/privacy",
  keywords: [
    "Alphine AI privacy policy",
    "AI data protection",
    "ethical AI",
    "data transparency",
    "AI compliance",
  ],
});

export default function PrivacyPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 py-12">
      {/* ---------- Structured Data (JSON-LD) ---------- */}
      <JsonLd
        json={webPageJsonLd({
          title: "Privacy Policy | Alphine AI",
          description:
            "Read Alphine AI’s privacy policy to understand how we protect user data, ensure transparency, and uphold ethical data practices.",
          path: "/privacy",
        })}
      />
      <JsonLd
        json={breadcrumbsJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <JsonLd
        json={{
          "@context": "https://schema.org",
          "@type": "PrivacyPolicy",
          name: "Privacy Policy",
          url: "https://www.alphineai.com/privacy",
          description:
            "Alphine AI's privacy policy explains data protection, encryption, consent, and retention practices for users and partners.",
          publisher: {
            "@type": "Organization",
            name: "Alphine AI",
            url: "https://www.alphineai.com",
          },
        }}
      />

      {/* ---------- Page Content ---------- */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-[#B8860B]">
        Privacy Policy
      </h1>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#B8860B]">Scope and responsibility</h2>
        <p className="mt-3 text-gray-800 leading-relaxed">Alphine AI operates this website and develops ACA, an automated call attendant for businesses. This policy describes our website, account registration and controlled ACA services. Features described as optional or planned apply only when enabled. For calls handled on behalf of a business, that business determines the purpose of its customer interactions; contact it for requests about its customer records, or contact us for assistance.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#B8860B]">Information we collect</h2>
        <p className="mt-3 text-gray-800 leading-relaxed">We may collect contact details, business name, administrator email, account and verification records, support correspondence, and information submitted through contact or recruitment forms. Website requests may generate IP addresses, browser information and technical logs. The website supports optional Google Analytics and Meta Pixel integrations when configured. Contact and application submissions are currently processed through server logs; avoid submitting sensitive information that is not necessary.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#B8860B]">Google sign-in and Gmail API</h2>
        <p className="mt-3 text-gray-800 leading-relaxed">When you choose Google sign-in, we request basic identity information (OpenID identifier, email address and profile information) to authenticate you and associate your account with the correct business. The separate Gmail sender integration requests permission to send email on behalf of our authorized company mailbox. It uses recipient addresses, verification message content and delivery identifiers to send and troubleshoot transactional account messages. It does not require access to read customer inboxes. Sender authorization is separate from customer sign-in. OAuth credentials and refresh tokens are used to maintain authorized access, not for advertising.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#B8860B]">Google API Limited Use</h2>
        <p className="mt-3 text-gray-800 leading-relaxed">Alphine AI’s use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements. We use Google user data only to provide or improve the user-facing features for which access was granted. We do not sell Google user data, use it for personalized advertising, or use it to train generalized AI models. Transfers and human access are limited to those permitted by that policy, including necessary service delivery, security, legal obligations or explicit user consent where applicable.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#B8860B]">ACA telephone and AI processing</h2>
        <p className="mt-3 text-gray-800 leading-relaxed">When enabled by a participating business, ACA processes caller telephone numbers, call metadata, audio and speech-derived text to understand requests, generate spoken responses, and route or summarize requests for authorized staff. The controlled pilot is designed with call recording disabled and raw transcripts used transiently. This is not a guarantee that every external provider retains no data. Businesses must provide appropriate notice and obtain consent where required. Do not provide unnecessary sensitive information during a call.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#B8860B]">Service providers and international processing</h2>
        <p className="mt-3 text-gray-800 leading-relaxed">We use hosting and database providers such as Vercel, Render and Neon, and may use Twilio for telephony, Google for identity, email and speech recognition, OpenAI for language processing, and ElevenLabs for speech synthesis. Relevant information is sent to providers only as needed for the applicable feature. Providers may process information outside Canada under their applicable terms and legal obligations. Google account data is not supplied to voice AI providers for model training or advertising. Provider-specific retention and recording settings are subject to qualification before commercial activation.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#B8860B]">Retention and security</h2>
        <p className="mt-3 text-gray-800 leading-relaxed">We aim to retain information only as needed for service delivery, security and legal obligations. Verification links are single-use and expire after ten minutes. Our controlled ACA pilot retention targets are request records for 30 days after closure, review of open requests by 90 days, sanitized diagnostics for 30 days, and backups for 30 days, subject to legal holds and provider limitations. These targets are not a representation that all automated deletion and provider controls are already operational. We use scoped access, protected credentials and encrypted connections where supported; no system is completely secure.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#B8860B]">Your choices and privacy rights</h2>
        <p className="mt-3 text-gray-800 leading-relaxed">You may request access, correction or deletion of personal information, withdraw consent where applicable, or ask about processing by contacting us. We may need to verify your identity and retain information required by law, security or contractual obligations. You can revoke Google account access through your Google Account connections settings; this may disable the associated feature. Revoking access does not automatically delete previously retained records. Browser settings can limit cookies; see our Cookies page for more information.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#B8860B]">Contact and updates</h2>
        <p className="mt-3 text-gray-800 leading-relaxed">For privacy questions, complaints or requests, contact Alphine AI at alphineai.inc@gmail.com. We will review requests and respond in accordance with applicable law. We may update this policy as our services and practices change; material changes will be communicated as required.</p>
      </section>
      <p className="mt-6 text-gray-800"><a className="underline" href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a></p>
    </div>
  );
}
