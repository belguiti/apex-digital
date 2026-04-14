import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PrivacyPage from "@/components/pages/PrivacyPage";
import { SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `${SITE_META.name} privacy policy and terms of service.`,
};

export default function Privacy() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <PrivacyPage />
      </main>
      <Footer />
    </>
  );
}
