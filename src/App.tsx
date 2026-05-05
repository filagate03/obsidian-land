import { useEffect } from "react";
import Lenis from "lenis";
import { Preloader } from "./components/Preloader";
import { CustomCursor } from "./components/CustomCursor";
import { Hero } from "./components/Hero";
import { Manifesto } from "./components/Manifesto";
import { Collections } from "./components/Collections";
import { Projects } from "./components/Projects";
import { Atelier } from "./components/Atelier";
import { PrivateAccess } from "./components/PrivateAccess";
import { Footer } from "./components/Footer";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-[#0A0A0A] text-[#EDE6D8] min-h-screen font-sans selection:bg-[#C9A86A] selection:text-black relative">
      <div 
        className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] mix-blend-overlay"
        style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}
      ></div>
      <Preloader />
      <CustomCursor />
      <Hero />
      <Manifesto />
      <Collections />
      <Projects />
      <Atelier />
      <PrivateAccess />
      <Footer />
    </main>
  );
}
