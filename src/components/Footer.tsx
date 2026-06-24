"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

function MagneticButton({ children, className }: { children: React.ReactNode, className?: string }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const text = textRef.current;
    if (!btn || !text) return;

    const xTo = gsap.quickTo(btn, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    const yTo = gsap.quickTo(btn, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });
    
    const textXTo = gsap.quickTo(text, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    const textYTo = gsap.quickTo(text, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = btn.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      xTo(x * 0.4);
      yTo(y * 0.4);
      textXTo(x * 0.2);
      textYTo(y * 0.2);
    };

    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
      textXTo(0);
      textYTo(0);
    };

    btn.addEventListener("mousemove", onMouseMove);
    btn.addEventListener("mouseleave", onMouseLeave);

    return () => {
      btn.removeEventListener("mousemove", onMouseMove);
      btn.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <button 
      ref={btnRef} 
      className={`relative inline-flex items-center justify-center p-8 bg-accent rounded-full text-background font-bold uppercase tracking-widest transition-colors hover:bg-white \${className}`}
      data-cursor="hover"
    >
      <span ref={textRef} className="pointer-events-none">{children}</span>
    </button>
  );
}

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour12: false, timeZoneName: "short" }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-background pt-32 pb-10 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center mb-32 relative z-10">
          <h2 className="text-[15vw] leading-none font-sans font-bold text-white tracking-tighter text-center uppercase hover:text-transparent hover:[-webkit-text-stroke:2px_white] transition-colors duration-500 cursor-pointer">
            Let's Create
          </h2>
          <div className="mt-[-5vw]">
            <MagneticButton className="w-40 h-40 text-sm">
              Start Project
            </MagneticButton>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/20 pt-10 text-white/50 font-serif text-sm">
          <div className="flex flex-col gap-2 mb-10 md:mb-0">
            <span className="uppercase tracking-widest text-white/30 font-sans">Location</span>
            <span>Tokyo, JP</span>
            <span>{time}</span>
          </div>
          
          <div className="flex flex-col gap-2 text-right">
            <span className="uppercase tracking-widest text-white/30 font-sans">Socials</span>
            <a href="#" className="hover:text-accent transition-colors" data-cursor="hover">Instagram</a>
            <a href="#" className="hover:text-accent transition-colors" data-cursor="hover">Twitter / X</a>
            <a href="#" className="hover:text-accent transition-colors" data-cursor="hover">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
