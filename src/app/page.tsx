"use client";

import { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import ScrollVideo from "@/components/ScrollVideo";
import Gallery from "@/components/Gallery";
import HorizontalScroll from "@/components/HorizontalScroll";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Forçar o lenis a ir pro topo no refresh
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="relative bg-background">
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      
      <div className={`transition-opacity duration-1000 ${isLoading ? "opacity-0 h-screen overflow-hidden" : "opacity-100"}`}>
        <Hero />
        <Manifesto />
        <ScrollVideo />
        <Gallery />
        <HorizontalScroll />
        <Stats />
        <Footer />
      </div>
    </main>
  );
}
