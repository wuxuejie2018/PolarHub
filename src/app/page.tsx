import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ModelProviders from "@/components/ModelProviders";
import AgentMarket from "@/components/AgentMarket";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <ModelProviders />
        <AgentMarket />
      </main>
      <Footer />
    </>
  );
}
