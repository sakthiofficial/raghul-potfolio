import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Work from "@/components/Work";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="page-enter">
        <Hero />
        <Ticker />
        <Work />
        <About />
        <Experience />
        <Skills />
        <Awards />
        <Contact />
      </main>
      <div className="page-enter page-enter-footer">
        <Footer />
      </div>
    </>
  );
}
