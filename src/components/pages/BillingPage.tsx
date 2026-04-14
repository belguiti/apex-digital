"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

const E: [number,number,number,number] = [0.25,0.46,0.45,0.94];

const CONTENT = {
  en: {
    eyebrow: "Billing",
    headline: ["Transparent pricing,", "no surprises."],
    sub: "Fixed-scope projects, monthly retainers, or milestone-based engagements — billed clearly with no hidden fees.",
    plans: [
      {
        name: "Starter",
        price: "$5,000",
        period: "one-time",
        color: "#6c47ff",
        desc: "Perfect for MVPs, landing pages, and focused audits.",
        features: ["Up to 6 pages / screens","Design + development","Basic SEO setup","1-month post-launch support"],
        cta: "Get started",
        popular: false,
      },
      {
        name: "Growth",
        price: "$20,000",
        period: "project",
        color: "#00d4ff",
        desc: "Full web or mobile product, production-ready.",
        features: ["Unlimited pages / screens","Custom design system","CI/CD pipeline setup","3-month post-launch support","SEO & analytics integration"],
        cta: "Start a project",
        popular: true,
      },
      {
        name: "Scale",
        price: "$4,500",
        period: "/ month",
        color: "#00e5a0",
        desc: "Ongoing development, infrastructure, and growth.",
        features: ["Dedicated engineering hours","Monthly feature sprints","Infrastructure management","SEO retainer","Priority support SLA"],
        cta: "Talk to us",
        popular: false,
      },
    ],
    paymentTitle: "Payment methods",
    paymentItems: [
      { method: "Bank Transfer", detail: "ACH (USD) · SWIFT (USD / EUR / CAD)", icon: "🏦" },
      { method: "Credit Card",   detail: "Visa, Mastercard, Amex — processed via Stripe", icon: "💳" },
      { method: "Crypto",        detail: "USDC · ETH · BTC — 2% discount on invoice total", icon: "🔐" },
    ],
    termsTitle: "Billing terms",
    terms: [
      { label: "Project payment schedule", value: "40% upfront · 40% at mid-point · 20% on delivery" },
      { label: "Retainer billing",         value: "Monthly in advance, 1st of each month" },
      { label: "Invoice currency",         value: "USD by default; EUR and CAD available" },
      { label: "Late payment",             value: "1.5% monthly interest after 14-day grace period" },
      { label: "Refund policy",            value: "Completed milestones are non-refundable" },
    ],
    invoiceTitle: "Need an invoice?",
    invoiceBody: "All invoices are issued via our billing portal within 24 hours of project kick-off or retainer start. For questions about an existing invoice, contact billing@apexdigital.studio.",
  },
  fr: {
    eyebrow: "Facturation",
    headline: ["Tarifs transparents,", "zéro surprise."],
    sub: "Projets à périmètre fixe, retainers mensuels ou jalons — facturés clairement, sans frais cachés.",
    plans: [
      {
        name: "Starter",
        price: "5 000 $",
        period: "forfait unique",
        color: "#6c47ff",
        desc: "Idéal pour les MVPs, pages d'atterrissage et audits ciblés.",
        features: ["Jusqu'à 6 pages / écrans","Design + développement","Référencement de base","1 mois de support post-lancement"],
        cta: "Commencer",
        popular: false,
      },
      {
        name: "Croissance",
        price: "20 000 $",
        period: "projet",
        color: "#00d4ff",
        desc: "Produit web ou mobile complet, prêt pour la production.",
        features: ["Pages / écrans illimités","Système de design sur mesure","Pipeline CI/CD","3 mois de support post-lancement","SEO et intégration analytique"],
        cta: "Lancer un projet",
        popular: true,
      },
      {
        name: "Évolution",
        price: "4 500 $",
        period: "/ mois",
        color: "#00e5a0",
        desc: "Développement continu, infrastructure et croissance.",
        features: ["Heures d'ingénierie dédiées","Sprints de fonctionnalités mensuels","Gestion de l'infrastructure","Retainer SEO","SLA support prioritaire"],
        cta: "Nous contacter",
        popular: false,
      },
    ],
    paymentTitle: "Moyens de paiement",
    paymentItems: [
      { method: "Virement bancaire", detail: "ACH (USD) · SWIFT (USD / EUR / CAD)", icon: "🏦" },
      { method: "Carte bancaire",    detail: "Visa, Mastercard, Amex — via Stripe", icon: "💳" },
      { method: "Crypto",            detail: "USDC · ETH · BTC — 2% de remise", icon: "🔐" },
    ],
    termsTitle: "Conditions de facturation",
    terms: [
      { label: "Calendrier de paiement",      value: "40% à la signature · 40% au jalon intermédiaire · 20% à la livraison" },
      { label: "Facturation du retainer",     value: "Mensuelle à l'avance, le 1er de chaque mois" },
      { label: "Devise de facturation",       value: "USD par défaut ; EUR et CAD disponibles" },
      { label: "Retard de paiement",          value: "1,5% d'intérêt mensuel après 14 jours de grâce" },
      { label: "Politique de remboursement",  value: "Les jalons complétés ne sont pas remboursables" },
    ],
    invoiceTitle: "Besoin d'une facture ?",
    invoiceBody: "Toutes les factures sont émises via notre portail de facturation dans les 24 heures suivant le démarrage du projet ou du retainer. Pour toute question relative à une facture existante, contactez billing@apexdigital.studio.",
  },
} as const;

type Lang = "en" | "fr";

interface Plan {
  name: string;
  price: string;
  period: string;
  color: string;
  desc: string;
  features: readonly string[];
  cta: string;
  popular: boolean;
}

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: E }}
      className="card"
      style={{
        padding: 28,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        position: "relative",
        ...(plan.popular ? { border: `1px solid ${plan.color}50`, boxShadow: `0 0 32px ${plan.color}18` } : {}),
      }}
    >
      {plan.popular && (
        <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", fontSize: 9, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", padding: "5px 14px", borderRadius: 999, background: plan.color, color: "#fff", whiteSpace: "nowrap" }}>
          Most popular
        </div>
      )}

      <div style={{ display: "inline-flex", alignItems: "center", fontSize: 10, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "5px 12px", borderRadius: 999, background: `${plan.color}18`, color: plan.color, border: `1px solid ${plan.color}30`, marginBottom: 20, width: "fit-content" }}>
        {plan.name}
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 8 }}>
        <span style={{ fontSize: 30, fontWeight: 900, color: "var(--text)", letterSpacing: "-0.02em" }}>{plan.price}</span>
        <span style={{ fontSize: 13, color: "var(--muted)" }}>{plan.period}</span>
      </div>

      <p style={{ fontSize: 13.5, color: "var(--muted)", marginBottom: 24, lineHeight: 1.6 }}>{plan.desc}</p>

      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, flex: 1, marginBottom: 24 }}>
        {plan.features.map(feat => (
          <li key={feat} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13.5, color: "var(--text)" }}>
            <span style={{ width: 18, height: 18, borderRadius: "50%", background: `${plan.color}1a`, color: plan.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, flexShrink: 0, marginTop: 2 }}>✓</span>
            {feat}
          </li>
        ))}
      </ul>

      <a href="/contact" style={{ display: "block", textAlign: "center", padding: "12px 20px", borderRadius: 10, fontSize: 13.5, fontWeight: 600, textDecoration: "none", background: plan.popular ? plan.color : `${plan.color}18`, color: plan.popular ? "#fff" : plan.color, border: `1px solid ${plan.color}40` }}>
        {plan.cta} →
      </a>
    </motion.div>
  );
}

export default function BillingPage() {
  const [lang, setLang] = useState<Lang>("en");
  const c = CONTENT[lang];

  return (
    <div style={{ background: "var(--bg)" }}>
      <section style={{ padding: "80px 24px 100px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 65% 50% at 30% -5%, rgba(108,71,255,0.1) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1152, margin: "0 auto", position: "relative", zIndex: 1 }}>

          {/* Language toggle */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 40 }}>
            <div style={{ display: "inline-flex", borderRadius: 999, border: "1px solid var(--border)", overflow: "hidden", padding: 3, gap: 3 }}>
              {(["en","fr"] as Lang[]).map(l => (
                <button key={l} onClick={() => setLang(l)}
                  className={cn("transition-all duration-200")}
                  style={{ padding: "7px 18px", fontSize: 11, fontWeight: 600, borderRadius: 999, border: "none", cursor: "pointer", background: lang === l ? "var(--accent)" : "transparent", color: lang === l ? "#fff" : "var(--muted)" }}
                >
                  {l === "en" ? "English" : "Français"}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: E }}
            >
              {/* Hero */}
              <ScrollReveal className="mb-3"><p className="eyebrow">{c.eyebrow}</p></ScrollReveal>
              <ScrollReveal delay={0.07} style={{ marginBottom: 16 }}>
                <h1 className="section-title" style={{ fontSize: "clamp(2.2rem,4.5vw,3.5rem)" }}>
                  {c.headline[0]}{" "}<span className="g-text">{c.headline[1]}</span>
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={0.13} style={{ marginBottom: 56 }}>
                <p style={{ fontSize: 15, color: "var(--muted)", maxWidth: 520, lineHeight: 1.75 }}>{c.sub}</p>
              </ScrollReveal>

              {/* Plans */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 64 }}>
                {c.plans.map((plan, i) => (
                  <PlanCard key={plan.name} plan={plan} index={i} />
                ))}
              </div>

              {/* Payment + Terms */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 40, marginBottom: 48 }}>
                {/* Payment methods */}
                <div>
                  <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--faint)", marginBottom: 20 }}>
                    {c.paymentTitle}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {c.paymentItems.map(item => (
                      <div key={item.method} className="card" style={{ padding: "16px 20px", display: "flex", alignItems: "flex-start", gap: 16 }}>
                        <span style={{ fontSize: 20, flexShrink: 0 }}>{item.icon}</span>
                        <div>
                          <p style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text)", marginBottom: 3 }}>{item.method}</p>
                          <p style={{ fontSize: 12, color: "var(--muted)" }}>{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Billing terms */}
                <div>
                  <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--faint)", marginBottom: 20 }}>
                    {c.termsTitle}
                  </p>
                  <div className="card" style={{ overflow: "hidden" }}>
                    {c.terms.map((term, i) => (
                      <div key={term.label} style={{ padding: "14px 20px", borderBottom: i < c.terms.length - 1 ? "1px solid var(--border)" : "none", display: "flex", flexDirection: "column", gap: 4 }}>
                        <span style={{ fontSize: 11, color: "var(--muted)" }}>{term.label}</span>
                        <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{term.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Invoice note */}
              <ScrollReveal>
                <div style={{ padding: 24, borderRadius: 16, border: "1px solid rgba(108,71,255,0.25)", background: "rgba(108,71,255,0.05)" }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>{c.invoiceTitle}</p>
                  <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.75 }}>{c.invoiceBody}</p>
                </div>
              </ScrollReveal>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
