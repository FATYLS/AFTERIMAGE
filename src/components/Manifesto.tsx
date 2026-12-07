"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const TEXT =
  "AFTERIMAGE dessine des vêtements pour les corps qui bougent. Des coupes amples, des matières qui respirent, une seule couleur qui laisse une trace. Ce que l'on retient d'une silhouette, ce n'est pas l'instant où elle s'arrête : c'est l'image qu'elle laisse en passant.";

/**
 * Manifeste. Le titre s'étire en largeur selon la vitesse du scroll (axe variable « wdth » d'Archivo),
 * puis revient au repos : la typo elle-même réagit au mouvement.
 * Le texte fait sa « mise au point » mot par mot, du flou au net.
 */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const title = ref.current?.querySelector<HTMLElement>(".manifesto-title");
        if (!title) return;
        gsap.set(title, { "--wdth": 62 });
        const settle = () => gsap.to(title, { "--wdth": 62, duration: 1.2, ease: "power3.out", overwrite: true });
        ScrollTrigger.create({
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const stretch = gsap.utils.clamp(62, 125, 62 + Math.abs(self.getVelocity()) / 25);
            gsap.to(title, { "--wdth": stretch, duration: 0.35, ease: "power2.out", overwrite: true, onComplete: settle });
          },
        });

        gsap.fromTo(
          ".manifesto-word",
          { opacity: 0.12, filter: "blur(6px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: ".manifesto-text", start: "top 80%", end: "bottom 50%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="manifesto" className="gutter bg-bone py-[clamp(90px,14vw,200px)]">
      <p className="label mb-8 text-graphite">(03) Manifeste</p>
      <h2 className="manifesto-title display text-[clamp(64px,13vw,220px)]">
        <span className="block">Clothes</span>
        <span className="block">
          in motion<span className="text-cobalt">.</span>
        </span>
      </h2>
      <div className="mt-[clamp(48px,7vw,100px)] grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <p className="serif text-[22px] leading-tight text-graphite">Un studio parisien, une collection par an.</p>
        <p className="manifesto-text max-w-[34ch] text-[clamp(24px,2.8vw,40px)] leading-[1.18] font-medium tracking-[-0.01em]">
          {TEXT.split(" ").map((word, i) => (
            <span key={i} className="manifesto-word inline-block pr-[0.26em]">
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
