import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CarriersPage from "@/components/pages/CarriersPage";
import { SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Careers",
  description: `Join the ${SITE_META.name} team. Open roles in engineering, design, and growth.`,
};

export default function Carriers() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <CarriersPage />
      </main>
      <Footer />
    </>
  );
}
