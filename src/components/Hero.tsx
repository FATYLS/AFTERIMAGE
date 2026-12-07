"use client";

import { useRef } from "react";
import { READY_EVENT } from "@/components/Loader";
import { Photo, type ImageKey } from "@/components/Photo";
import { useImageTrail } from "@/hooks/useImageTrail";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const TRAIL: ImageKey[] = ["campaign-1", "look-2", "campaign-3", "look-1", "campaign-4", "look-3", "campaign-2", "people-3"];
const LINES = ["You were", "here."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useImageTrail(ref);

  // Intro jouée quand le loader se lève : la photo fait sa mise au point,
  // le titre monte ligne par ligne, et sa copie cobalt traîne derrière puis s'efface.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const intro = gsap
          .timeline({ paused: true })
          .to(".hero-photo", { scale: 1, filter: "blur(0px)", duration: 1.8, ease: "expo.out" })
          .to(".hero-line > span", { y: 0, duration: 1.2, ease: "expo.out", stagger: 0.1 }, 0.2)
          .fromTo(".hero-echo", { x: -40, opacity: 0.9 }, { x: 0, opacity: 0, duration: 1.6, ease: "power3.out" }, 0.45)
          .to(".hero-fade", { opacity: 1, duration: 0.8, stagger: 0.1 }, 0.8);

        // Léger décalage du titre au scroll : il « glisse » plus lentement que la photo.
        gsap.to(".hero-title", {
          yPercent: -30,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });

        const play = () => intro.play();
        if (document.documentElement.dataset.ready) play();
        else window.addEventListener(READY_EVENT, play, { once: true });
        return () => window.removeEventListener(READY_EVENT, play);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-label="Collection 01" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink text-bone">
      <div className="hero-photo absolute inset-0">
        <Photo id="hero" sizes="100vw" priority />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />

      {/* Pool d'images pour la traînée, dans son propre plan (le z-index interne peut grimper sans dépasser le titre). */}
      <div className="absolute inset-0 isolate z-[1]" aria-hidden="true">
        {TRAIL.map((id) => (
          <div key={id} className="trail-item">
            <Photo id={id} sizes="190px" decorative />
          </div>
        ))}
      </div>

      <div className="gutter pointer-events-none absolute inset-x-0 bottom-0 z-[2] pb-[max(4vw,20px)]">
        <p className="hero-fade serif mb-3 text-[clamp(18px,1.8vw,26px)]">Collection 01 — Long Exposure</p>
        <div className="hero-title relative">
          <h1 className="display text-[clamp(72px,15vw,260px)]">
            {LINES.map((line) => (
              <span key={line} className="line hero-line">
                <span>{line}</span>
              </span>
            ))}
          </h1>
          {/* Image rémanente du titre, en cobalt : purement décorative. */}
          <p aria-hidden="true" className="hero-echo display pointer-events-none absolute inset-0 text-[clamp(72px,15vw,260px)] text-cobalt opacity-0 mix-blend-screen">
            {LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
        <div className="hero-fade mt-6 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-[36ch] text-[15px] text-bone/85">
            Des vêtements pensés pour le mouvement. Ce qu&apos;il reste d&apos;une silhouette quand elle est déjà passée.
          </p>
          <span className="label">Scroll ↓</span>
        </div>
      </div>
    </section>
  );
}
