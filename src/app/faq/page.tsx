import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FaqPage from "@/components/pages/FaqPage";
import { SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Frequently asked questions about ${SITE_META.name} services, process, and pricing.`,
};

export default function Faq() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <FaqPage />
      </main>
      <Footer />
    </>
  );
}
