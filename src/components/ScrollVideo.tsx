"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Environment, MeshDistortMaterial } from "@react-three/drei";

function ProceduralSequence() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useEffect(() => {
    if (!meshRef.current) return;
    
    const ctx = gsap.context(() => {
      const section = document.querySelector("#scroll-video-section");
      
      if (section && meshRef.current) {
        gsap.to(meshRef.current.rotation, {
          y: Math.PI * 4,
          x: Math.PI * 2,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
          }
        });
        
        // Animação de deformação para simular metamorfose
        gsap.to(meshRef.current.scale, {
          x: 1.5,
          y: 1.5,
          z: 1.5,
          ease: "sine.inOut",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          }
        });
      }
    });
    
    return () => ctx.revert();
  }, []);

  return (
    <mesh ref={meshRef} scale={1}>
      <torusKnotGeometry args={[1.5, 0.4, 256, 64]} />
      <MeshDistortMaterial 
        color="#ffffff" 
        envMapIntensity={2} 
        clearcoat={1} 
        clearcoatRoughness={0.1} 
        metalness={0.9}
        roughness={0.1}
        distort={0.4}
        speed={1} 
      />
    </mesh>
  );
}

export default function ScrollVideo() {
  const containerRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !pinRef.current) return;
    
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=3000",
        pin: pinRef.current,
        anticipatePin: 1,
      });
      
      const texts = pinRef.current?.querySelectorAll(".scroll-text");
      if (texts && texts.length > 0) {
        gsap.fromTo(texts[0], 
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, scrollTrigger: { trigger: containerRef.current, start: "top top", end: "+=400", scrub: true } }
        );
        gsap.to(texts[0], { opacity: 0, y: -50, scrollTrigger: { trigger: containerRef.current, start: "+=800", end: "+=1200", scrub: true } });
        
        gsap.fromTo(texts[1], 
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, scrollTrigger: { trigger: containerRef.current, start: "+=1500", end: "+=1900", scrub: true } }
        );
        gsap.to(texts[1], { opacity: 0, y: -50, scrollTrigger: { trigger: containerRef.current, start: "+=2300", end: "+=2800", scrub: true } });
      }
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="scroll-video-section"
      ref={containerRef} 
      className="relative bg-background"
      style={{ height: "3000px" }} 
    >
      <div 
        ref={pinRef}
        className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center"
      >
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} />
            <directionalLight position={[-10, -10, -5]} intensity={1} color="#00E5FF" />
            <Environment preset="city" />
            <ProceduralSequence />
          </Canvas>
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pointer-events-none flex flex-col justify-between h-full py-32">
          <div className="scroll-text text-left max-w-md">
            <h3 className="text-3xl font-sans mb-4 text-white">Precision.</h3>
            <p className="text-white/60 font-serif text-lg">Every frame meticulously calculated. The motion is not just an effect, it's an extension of your interaction.</p>
          </div>
          
          <div className="scroll-text text-right max-w-md self-end opacity-0">
            <h3 className="text-3xl font-sans mb-4 text-white">Fluidity.</h3>
            <p className="text-white/60 font-serif text-lg">Breaking the boundaries of traditional web design. Rendering cinematic sequences in real-time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
