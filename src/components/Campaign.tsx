"use client";

import { useRef } from "react";
import { Photo, type ImageKey } from "@/components/Photo";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const FRAMES: { id: ImageKey; caption: string }[] = [
  { id: "campaign-1", caption: "Rotation — costume graphite, Afterglow Knit" },
  { id: "campaign-2", caption: "Envol — Shutter Jacket, pantalon écru" },
  { id: "campaign-3", caption: "Croisement — Trace Coat, Afterglow Knit" },
  { id: "campaign-4", caption: "Rémanence — Exposure Shirt" },
];

/**
 * Campagne : sur grand écran, la section est épinglée et chaque photo se dévoile
 * par-dessus la précédente, qui recule et devient floue — comme une pose longue.
 * Sans animation (mobile étroit, « réduire les animations »), les photos restent en grille.
 */
export function Campaign() {
  const ref = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 768px) and ${MOTION_OK}`, () => {
        const section = ref.current;
        if (!section) return;
        section.classList.add("is-stacked");
        const frames = gsap.utils.toArray<HTMLElement>(".campaign-frame", section);
        gsap.set(frames.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });

        let current = 0;
        const show = (index: number) => {
          if (index === current) return;
          current = index;
          if (counterRef.current) counterRef.current.textContent = String(index + 1).padStart(2, "0");
          if (captionRef.current) captionRef.current.textContent = FRAMES[index].caption;
        };

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${frames.length * 85}%`,
            pin: true,
            scrub: 0.6,
            onUpdate: (self) => show(Math.min(frames.length - 1, Math.floor(self.progress * frames.length))),
          },
        });
        frames.slice(1).forEach((frame, i) => {
          timeline
            .to(frame, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 })
            .to(frames[i], { scale: 0.88, filter: "blur(8px)", opacity: 0.35, duration: 1 }, "<");
        });

        return () => section.classList.remove("is-stacked");
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="campaign" className="campaign gutter flex min-h-[100svh] flex-col justify-center gap-10 bg-paper py-[clamp(60px,8vw,110px)] md:flex-row md:items-center">
      <div className="md:w-[38%]">
        <p className="label mb-6 text-graphite">(04) Campagne</p>
        <h2 className="display text-[clamp(56px,8vw,140px)]">
          Nothing
          <br />
          stays still<span className="text-cobalt">.</span>
        </h2>
        <p className="mt-8 flex items-baseline gap-3">
          <span className="display text-5xl tabular-nums">
            <span ref={counterRef}>01</span>
          </span>
          <span className="label text-graphite">/ {String(FRAMES.length).padStart(2, "0")}</span>
        </p>
        <p ref={captionRef} className="serif mt-2 text-xl text-graphite" aria-live="polite">
          {FRAMES[0].caption}
        </p>
      </div>
      <div className="md:flex md:w-[62%] md:justify-center">
        <div className="campaign-frames">
          {FRAMES.map((frame, i) => (
            <figure key={frame.id} className="campaign-frame m-0 aspect-[3/4] overflow-hidden bg-stone">
              <Photo id={frame.id} sizes="(min-width: 768px) 45vw, 50vw" priority={i === 0} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
