import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import { SITE_META, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE_META.name} — ${SITE_META.tagline}`,
  description: SITE_META.description,
  alternates: { canonical: SITE_URL },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
      </main>
      <Footer />
    </>
  );
}
