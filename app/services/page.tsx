import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ServicesPage } from "@/components/services/ServicesPage";
import { servicesPage } from "@/content/site";

export const metadata: Metadata = { title: servicesPage.title, description: servicesPage.description };

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-green px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <ServicesPage />
      <Footer />
    </>
  );
}
