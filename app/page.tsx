import { About } from "@/components/About";
import { Calculator } from "@/components/Calculator";
import { Consultation } from "@/components/Consultation";
import { Dashboard } from "@/components/Dashboard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Industries } from "@/components/Industries";
import { Insights } from "@/components/Insights";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-green px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Calculator />
        <Dashboard />
        <HowItWorks />
        <Industries />
        <Insights />
        <Consultation />
        <About />
      </main>
      <Footer />
    </>
  );
}
