"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { SITE_META } from "@/lib/constants";

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: `We collect information you provide directly to us, such as when you fill out a contact form, request a quote, or communicate with us by email. This may include your name, email address, phone number, company name, and any other information you choose to provide.\n\nWe also automatically collect certain information about your device and how you interact with our website, including your IP address, browser type, referring URLs, and pages visited. This data is used solely to improve site performance and user experience.`,
  },
  {
    title: "2. How We Use Your Information",
    body: `We use the information we collect to:\n• Respond to your inquiries and communicate with you about projects\n• Send you project updates, invoices, and relevant communications\n• Improve and optimise our website\n• Comply with legal obligations\n\nWe do not sell, rent, or share your personal information with third parties for marketing purposes.`,
  },
  {
    title: "3. Cookies",
    body: `Our website uses minimal cookies — primarily to remember your language preference and for anonymous analytics (Plausible Analytics, which is GDPR-compliant and cookieless by default). We do not use advertising cookies or cross-site tracking.`,
  },
  {
    title: "4. Data Retention",
    body: `We retain contact form submissions and email correspondence for up to 3 years after last contact. Project-related data is retained for the duration of the client relationship plus 5 years for legal and accounting purposes.\n\nYou may request deletion of your personal data at any time by emailing privacy@apexdigital.studio.`,
  },
  {
    title: "5. Security",
    body: `We implement industry-standard technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. All data is encrypted in transit (TLS 1.3) and at rest.`,
  },
  {
    title: "6. Your Rights",
    body: `Depending on your jurisdiction, you may have the right to:\n• Access the personal data we hold about you\n• Request correction of inaccurate data\n• Request deletion of your data\n• Object to or restrict processing of your data\n• Data portability\n\nTo exercise these rights, contact us at privacy@apexdigital.studio. We will respond within 30 days.`,
  },
  {
    title: "7. Third-Party Services",
    body: `We use the following third-party services that may process data on our behalf:\n• Stripe — payment processing (PCI-DSS Level 1 compliant)\n• Vercel — website hosting (data processed in the EU/US)\n• Plausible Analytics — privacy-first analytics (no cookies, no personal data)\n\nEach provider has their own privacy policy governing their data practices.`,
  },
  {
    title: "8. Changes to This Policy",
    body: `We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the top of this page. Continued use of our website after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: "9. Contact",
    body: `Questions or concerns about this Privacy Policy? Reach us at:\n\n${SITE_META.name}\nprivacy@apexdigital.studio`,
  },
];

export default function PrivacyPage() {
  return (
    <div style={{ background: "var(--bg)" }}>
      <section style={{ padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          {/* Header */}
          <ScrollReveal className="mb-3"><p className="eyebrow">Legal</p></ScrollReveal>
          <ScrollReveal delay={0.07} style={{ marginBottom: 8 }}>
            <h1 className="section-title" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
              Privacy Policy
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.12} style={{ marginBottom: 56 }}>
            <p style={{ fontSize: 12, color: "var(--muted)", letterSpacing: "0.05em" }}>Last updated: April 2025</p>
          </ScrollReveal>

          {/* Intro */}
          <ScrollReveal style={{ marginBottom: 48 }}>
            <div className="card" style={{ padding: 24 }}>
              <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.8 }}>
                At <strong style={{ color: "var(--text)" }}>{SITE_META.name}</strong>, your privacy matters to us. This policy explains what personal data we collect, how we use it, and what rights you have. We keep this document concise and jargon-free.
              </p>
            </div>
          </ScrollReveal>

          {/* Sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {SECTIONS.map((section, i) => (
              <ScrollReveal key={section.title} delay={i * 0.03}>
                <div style={{ padding: "28px 0", borderBottom: "1px solid var(--border)" }}>
                  <h2 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}>{section.title}</h2>
                  <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.8, whiteSpace: "pre-line" }}>
                    {section.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA */}
          <ScrollReveal style={{ marginTop: 56 }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 20 }}>
                Have a privacy question or request?
              </p>
              <a href="/contact" className="btn btn-accent">Contact us →</a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
