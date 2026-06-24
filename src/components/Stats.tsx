"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const stats = [
  { label: "Awwwards", value: 14, suffix: "" },
  { label: "FWA of the Day", value: 8, suffix: "" },
  { label: "Global Clients", value: 250, suffix: "+" },
];

export default function Stats() {
  const containerRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    const ctx = gsap.context(() => {
      const numbers = containerRef.current?.querySelectorAll(".stat-number");
      
      numbers?.forEach((el) => {
        const targetValue = parseFloat(el.getAttribute("data-target") || "0");
        
        gsap.to(el, {
          innerHTML: targetValue,
          duration: 2,
          snap: { innerHTML: 1 },
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          }
        });
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-40 bg-background border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-20">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <h3 className="text-7xl md:text-8xl font-sans font-bold text-white tracking-tighter mb-4 flex items-center justify-center">
                <span className="stat-number" data-target={stat.value}>0</span>
                <span className="text-accent">{stat.suffix}</span>
              </h3>
              <p className="text-xl text-white/50 font-serif uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
