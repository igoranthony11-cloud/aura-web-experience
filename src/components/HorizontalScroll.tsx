"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const cards = [
  { id: 1, title: "INNOVATION", desc: "Pushing the boundaries of what is possible on the web." },
  { id: 2, title: "AESTHETICS", desc: "Curated visuals that speak louder than words." },
  { id: 3, title: "PERFORMANCE", desc: "Optimized for speed without compromising quality." },
  { id: 4, title: "INTERACTION", desc: "Every scroll, click, and hover is a deliberate experience." },
];

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !triggerRef.current) return;
    
    const ctx = gsap.context(() => {
      const scrollWidth = sectionRef.current?.scrollWidth || 0;
      const amountToScroll = scrollWidth - window.innerWidth;

      gsap.to(sectionRef.current, {
        x: -amountToScroll,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: `+=${amountToScroll}`,
          pin: true,
          scrub: 1,
        }
      });
    }, triggerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={triggerRef} className="overflow-hidden bg-background">
      <section 
        ref={sectionRef} 
        className="h-screen w-[400vw] flex items-center relative"
      >
        <div className="absolute top-20 left-10 text-white/5 text-[15vw] leading-none font-sans font-bold tracking-tighter pointer-events-none">
          CAPABILITIES
        </div>
        
        <div className="flex gap-20 px-[10vw] h-[60vh] w-full items-center z-10">
          {cards.map((card, i) => (
            <div 
              key={card.id} 
              className="w-[30vw] min-w-[300px] h-full bg-white/5 border border-white/10 p-10 flex flex-col justify-between backdrop-blur-md rounded-xl hover:bg-white/10 transition-colors duration-500"
            >
              <h3 className="text-4xl md:text-5xl font-sans font-bold text-accent">0{i + 1}</h3>
              <div>
                <h4 className="text-3xl font-sans font-medium text-white mb-4">{card.title}</h4>
                <p className="text-white/60 font-serif text-lg">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
