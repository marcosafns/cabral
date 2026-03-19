import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Historia from "@/components/sections/Historia";
import Grade from "@/components/sections/Grade";
import Projetos from "@/components/sections/Projetos";
import Contato from "@/components/sections/Contato";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <Hero />
      <Historia />
      <Grade />
      <Projetos />
      <Contato />
      <Footer />
    </main>
  );
}