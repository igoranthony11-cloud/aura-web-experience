"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Manifesto() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  
  const text = "We exist at the intersection of design, technology, and art. Blurring the lines between physical and digital reality.";
  const words = text.split(" ");

  useEffect(() => {
    if (!containerRef.current || !textRef.current) return;
    
    const wordElements = textRef.current.querySelectorAll(".word");
    
    const ctx = gsap.context(() => {
      gsap.to(".parallax-bg", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.fromTo(wordElements, 
        { opacity: 0.1, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            end: "bottom 40%",
            scrub: 1,
          }
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[150vh] flex items-center justify-center overflow-hidden bg-background py-32"
    >
      <div className="parallax-bg absolute top-0 left-0 w-full h-[120%] opacity-20 pointer-events-none z-0">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-accent/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-10 w-[30rem] h-[30rem] bg-white/5 blur-[150px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <p 
          ref={textRef}
          className="text-4xl md:text-6xl lg:text-7xl font-sans font-medium leading-[1.1] tracking-tight max-w-5xl"
        >
          {words.map((word, i) => (
            <span key={i} className="inline-block mr-[0.25em] overflow-hidden py-1">
              <span className="word inline-block">{word}</span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
