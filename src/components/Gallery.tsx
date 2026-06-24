"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { gsap } from "gsap";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { cn } from "@/lib/utils";

const projects = [
  { id: 1, title: "LUMINA", category: "Digital Experience", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop" },
  { id: 2, title: "SYNTHESIS", category: "Web3 Platform", img: "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=1600&auto=format&fit=crop" },
  { id: 3, title: "CHROMA", category: "E-Commerce", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1600&auto=format&fit=crop" },
  { id: 4, title: "NEXUS", category: "Brand Identity", img: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1600&auto=format&fit=crop" },
];

const liquidVertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const liquidFragmentShader = `
uniform sampler2D tDiffuse;
uniform float uHoverState;
uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 p = vUv;
  
  float x = uHoverState * (p.x * p.y * sin(uTime * 5.0) * 0.05);
  float y = uHoverState * (p.y * p.x * cos(uTime * 5.0) * 0.05);
  
  vec4 cr = texture2D(tDiffuse, p + vec2(x, y) * 2.0);
  vec4 cga = texture2D(tDiffuse, p);
  vec4 cb = texture2D(tDiffuse, p - vec2(x, y) * 2.0);
  
  gl_FragColor = vec4(cr.r, cga.g, cb.b, cga.a);
}
`;

function GalleryImage({ src, isHovered }: { src: string; isHovered: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const texture = useTexture(src);
  
  const uniforms = useMemo(() => ({
    tDiffuse: { value: texture },
    uHoverState: { value: 0 },
    uTime: { value: 0 }
  }), [texture]);

  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime.value = state.clock.getElapsedTime();
      material.current.uniforms.uHoverState.value = THREE.MathUtils.lerp(
        material.current.uniforms.uHoverState.value,
        isHovered ? 1 : 0,
        0.1
      );
    }
  });

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial 
        ref={material}
        vertexShader={liquidVertexShader}
        fragmentShader={liquidFragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1, 
          y: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
          }
        }
      );
    }, cardRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={cardRef}
      className={cn(
        "relative group cursor-none overflow-hidden rounded-sm",
        index % 2 === 0 ? "md:mt-0" : "md:mt-32" 
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="view"
    >
      <div className="w-full aspect-[4/5] relative bg-white/5 overflow-hidden">
        <Canvas camera={{ position: [0, 0, 1] }} className="pointer-events-none">
          <GalleryImage src={project.img} isHovered={isHovered} />
        </Canvas>
      </div>
      
      <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out pointer-events-none">
        <h4 className="text-white text-3xl font-sans font-bold">{project.title}</h4>
        <p className="text-accent font-serif mt-2 italic">{project.category}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section className="py-32 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        <div className="mb-20 overflow-hidden">
          <h2 className="text-5xl md:text-7xl font-sans font-bold text-white uppercase tracking-tighter">
            Selected <br/> Works
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
