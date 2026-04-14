import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutPage from "@/components/pages/AboutPage";
import { SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_META.name} — who we are, our mission, and the team behind the products.`,
};

export default function About() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <AboutPage />
      </main>
      <Footer />
    </>
  );
}
