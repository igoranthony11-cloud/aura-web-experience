"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Loading simulation
    const loadingDuration = 1.5; 
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 20) + 2;
      });
    }, loadingDuration * 1000 / 15);

    const checkProgress = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(checkProgress);
          
          tl.to(textRef.current, {
            y: -50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.inOut"
          })
          .to(containerRef.current, {
            yPercent: -100,
            duration: 1.2,
            ease: "expo.inOut",
            onComplete: onComplete
          });
        }
        return p;
      });
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(checkProgress);
    };
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[10000] bg-background flex flex-col items-center justify-center text-foreground"
    >
      <div className="overflow-hidden">
        <h1 
          ref={textRef}
          className="text-6xl md:text-8xl font-sans font-bold tracking-tighter"
        >
          AURA <span className="text-accent text-3xl align-top">{Math.min(progress, 100)}%</span>
        </h1>
      </div>
    </div>
  );
}
