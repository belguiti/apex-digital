import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServicesPage from "@/components/pages/ServicesPage";
import { SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Services",
  description: `${SITE_META.name} offers end-to-end web development, mobile apps, cloud deployment, and SEO services.`,
};

export default function Services() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <ServicesPage />
      </main>
      <Footer />
    </>
  );
}
