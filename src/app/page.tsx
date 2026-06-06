import ScrollSection from "@/components/ScrollSection";
import Projects from "@/components/Projects";
import Designs from "@/components/Designs";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <ScrollSection />
      
      {/* Sections appearing after the scroll animation */}
      <Projects />
      <Designs />
      <About />
      <Footer />
    </main>
  );
}
