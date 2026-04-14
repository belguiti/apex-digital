import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactPage from "@/components/pages/ContactPage";
import { SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE_META.name}. Start your project today.`,
};

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <ContactPage />
      </main>
      <Footer />
    </>
  );
}
