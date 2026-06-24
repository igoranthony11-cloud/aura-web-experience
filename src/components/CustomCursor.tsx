"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [hoverState, setHoverState] = useState<"default" | "hover" | "view">("default");
  
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3" });

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      
      const target = e.target as HTMLElement;
      if (!target?.closest) return;

      const viewEl = target.closest("[data-cursor='view']");
      const interactiveEl = target.closest("a, button, [data-cursor='hover']");
      
      if (viewEl) {
        setHoverState("view");
      } else if (interactiveEl) {
        setHoverState("hover");
      } else {
        setHoverState("default");
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <div
      ref={cursorRef}
      className={cn(
        "fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center transition-all duration-300 ease-out",
        hoverState === "default" && "w-4 h-4 bg-accent rounded-full",
        hoverState === "hover" && "w-12 h-12 bg-white rounded-full opacity-80",
        hoverState === "view" && "w-24 h-24 bg-white rounded-full text-black font-bold text-sm tracking-widest"
      )}
    >
      <span 
        className={cn(
          "transition-opacity duration-300", 
          hoverState === "view" ? "opacity-100" : "opacity-0"
        )}
      >
        VIEW
      </span>
    </div>
  );
}
