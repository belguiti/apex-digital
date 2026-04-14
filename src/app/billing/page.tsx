import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BillingPage from "@/components/pages/BillingPage";
import { SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Billing / Facturation",
  description: `${SITE_META.name} billing information, pricing, and payment terms. Available in English and French.`,
};

export default function Billing() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <BillingPage />
      </main>
      <Footer />
    </>
  );
}
