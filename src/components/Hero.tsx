"use client";

import HeroScene from "./canvas/HeroScene";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
  const textRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!textRef.current || !containerRef.current) return;
    
    // Using GSAP Context to avoid duplicate triggers during hot reloading
    const ctx = gsap.context(() => {
      gsap.to(textRef.current, {
        yPercent: 50,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative h-[120vh] w-full flex items-center justify-center overflow-hidden"
    >
      {/* Sticky container for the scene to keep it visible while scrolling the hero section */}
      <div className="sticky top-0 w-full h-screen flex items-center justify-center">
        <HeroScene />
        <div className="z-10 mix-blend-difference px-4 text-center pointer-events-none">
          <h1 
            ref={textRef}
            className="font-sans font-bold text-[clamp(5rem,15vw,14rem)] leading-none tracking-tighter text-white"
          >
            AURA
          </h1>
          <p className="mt-6 text-xl md:text-2xl font-serif italic text-white/70 max-w-xl mx-auto">
            Shaping the unknown into cinematic digital reality.
          </p>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 mix-blend-difference">
          <span className="text-xs tracking-widest uppercase text-white/50 font-sans">Scroll</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-white animate-[scrollDown_1.5s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>
    </section>
  );
}
