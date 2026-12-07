"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export const READY_EVENT = "afterimage:ready";

/** Signale au reste de la page que l'intro peut commencer. */
const announceReady = () => {
  document.documentElement.dataset.ready = "true";
  window.dispatchEvent(new Event(READY_EVENT));
};

/**
 * Écran d'ouverture : compteur de 0 à 100, puis le rideau se lève.
 * Affiché une fois par session (sessionStorage). Le CSS le masque déjà
 * si on l'a vu, sans JavaScript, ou avec « réduire les animations ».
 */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || getComputedStyle(el).display === "none") {
        announceReady();
        return;
      }
      const counter = { value: 0 };
      gsap
        .timeline({
          onComplete: () => {
            try {
              sessionStorage.setItem("afterimage-seen", "1");
            } catch {
              /* stockage indisponible : le loader réapparaîtra, ce n'est pas grave */
            }
            el.style.display = "none";
          },
        })
        .from(".loader-word", { yPercent: 100, duration: 0.9, ease: "expo.out" })
        .to(
          counter,
          {
            value: 100,
            duration: 1.4,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(Math.round(counter.value)).padStart(3, "0");
            },
          },
          0.2,
        )
        .to(".loader-word", { filter: "blur(10px)", opacity: 0, duration: 0.5, ease: "power2.in" })
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut", onStart: announceReady }, "-=0.2");
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="loader fixed inset-0 z-[100] items-end justify-between bg-ink p-[max(4vw,16px)] text-bone [clip-path:inset(0_0_0_0)]"
    >
      <span className="line display text-[clamp(56px,13vw,220px)]">
        <span className="loader-word">AFTERIMAGE™</span>
      </span>
      <span ref={countRef} className="label tabular-nums">
        000
      </span>
    </div>
  );
}
