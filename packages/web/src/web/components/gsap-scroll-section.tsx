'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function GSAPScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dogRef = useRef<HTMLDivElement>(null);
  const tshirtCardRef = useRef<HTMLDivElement>(null);
  const textTopRef = useRef<HTMLDivElement>(null);
  const textBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !dogRef.current || !tshirtCardRef.current) return;

    // Kill previous animations
    gsap.killTweensOf([dogRef.current, textTopRef.current, textBottomRef.current, tshirtCardRef.current]);
    
    // Kill previous ScrollTriggers
    ScrollTrigger.getAll().forEach((trigger: any) => {
      if (trigger.vars?.id === 'petWalkAnimation') trigger.kill();
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        id: 'petWalkAnimation',
        trigger: sectionRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        markers: false,
      }
    });

    // Entrada do cachorro
    tl.fromTo(dogRef.current,
      { x: -500, opacity: 0 },
      { x: 0, opacity: 1, duration: 1 },
      0
    );

    // Caminhada
    tl.to(dogRef.current, { x: 250, duration: 2 }, 0.5);

    // Salto
    tl.to(dogRef.current, { y: -300, scaleY: 1.1, duration: 1.5 }, 2.2);

    // Queda
    tl.to(dogRef.current, { y: 0, scaleY: 1, duration: 0.8 }, 3.7);

    // Desaparece
    tl.to(dogRef.current, { opacity: 0, scale: 0.5, duration: 0.6 }, 4.2);

    // Camiseta aparece
    tl.fromTo(tshirtCardRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1 },
      4.1
    );

    // Textos
    tl.fromTo(textTopRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.5);
    tl.fromTo(textBottomRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 4.3);

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((trigger: any) => {
        if (trigger.vars?.id === 'petWalkAnimation') trigger.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[300vh] bg-gradient-to-b from-[#0F0E0C] via-[#1A1816] to-[#0F0E0C]"
    >
      <div ref={containerRef} className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Texto superior */}
        <div ref={textTopRef} className="absolute top-20 text-center opacity-0">
          <h2 className="font-serif text-6xl font-bold text-white">O seu pet...</h2>
          <p className="text-white/60 mt-4">em uma experiência inesperada</p>
        </div>

        {/* Cachorro */}
        <div ref={dogRef} className="absolute left-1/4 top-1/2 -translate-y-1/2 opacity-0 w-64 h-64 overflow-hidden rounded-2xl shadow-2xl">
          <img
            src="/gallery/dog-running.png"
            alt="Pet"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Camiseta */}
        <div ref={tshirtCardRef} className="absolute inset-0 flex items-center justify-center opacity-0">
          <div className="w-72 h-full max-h-96 bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="w-full h-full bg-gradient-to-b from-gray-50 to-gray-100 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-8 bg-gray-200 rounded-b-2xl" />
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <img
                  src="/gallery/dog-1.png"
                  alt="Estampa"
                  className="w-32 h-40 object-cover rounded-lg filter contrast-125 saturate-150"
                />
              </div>
              <div className="absolute -top-3 -right-3 bg-[#A07855] text-white px-3 py-1 rounded-full text-xs font-bold">Premium ✨</div>
            </div>
          </div>
        </div>

        {/* Texto inferior */}
        <div ref={textBottomRef} className="absolute bottom-20 text-center opacity-0">
          <h3 className="font-serif text-6xl font-bold text-white">
            ...agora na sua <span className="italic text-[#A07855]">pele</span>
          </h3>
          <p className="text-white/60 mt-4">A camiseta que leva seu melhor amigo</p>
        </div>
      </div>

      {/* CTA */}
      <div className="relative z-10 h-screen flex flex-col items-center justify-center px-6 text-white text-center">
        <h2 className="font-serif text-5xl font-bold mb-6">Crie sua Camiseta Premium</h2>
        <p className="text-lg text-white/70 mb-8 max-w-xl">Transforme a foto do seu pet em uma estampa artística única.</p>
        <div className="flex gap-4">
          <button className="px-8 py-3 bg-[#A07855] hover:bg-[#8A6844] text-white font-semibold rounded-lg">Encomendar Agora</button>
          <button className="px-8 py-3 border-2 border-[#A07855] text-[#A07855] font-semibold rounded-lg hover:bg-[#A07855]/10">Ver Coleção</button>
        </div>
      </div>
    </section>
  );
}
