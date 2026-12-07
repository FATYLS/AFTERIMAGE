"use client";

import { useRef } from "react";
import { Photo, type ImageKey } from "@/components/Photo";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const LOOKS: { id: ImageKey; title: string; pieces: string }[] = [
  { id: "look-1", title: "Look 01", pieces: "Trace Coat · Drift Trouser" },
  { id: "campaign-3", title: "Look 02", pieces: "Trace Coat · Afterglow Knit" },
  { id: "look-2", title: "Look 03", pieces: "Afterglow Knit · Still Tote" },
  { id: "campaign-2", title: "Look 04", pieces: "Shutter Jacket" },
  { id: "look-3", title: "Look 05", pieces: "Shutter Jacket · jupe plissée graphite" },
];

/**
 * Lookbook horizontal. Sur grand écran, la section est épinglée et le scroll vertical
 * fait défiler les looks de gauche à droite. Sinon : défilement horizontal natif avec aimantation.
 */
export function Lookbook() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 900px) and ${MOTION_OK}`, () => {
        const section = ref.current;
        const track = section?.querySelector<HTMLElement>(".lookbook-track");
        if (!section || !track) return;
        section.classList.add("is-pinned");
        const distance = () => track.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(track).paddingLeft);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
        // Chaque photo se déplace un peu à l'intérieur de son cadre : effet de profondeur.
        gsap.utils.toArray<HTMLElement>(".look-img", section).forEach((img) => {
          gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });

        return () => section.classList.remove("is-pinned");
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="lookbook" aria-label="Lookbook" className="lookbook flex min-h-[100svh] flex-col justify-center overflow-hidden bg-bone py-16">
      <div className="gutter mb-10 flex items-end justify-between gap-6">
        <p className="label text-graphite">(07) Lookbook</p>
        <p className="label text-graphite">Faire défiler →</p>
      </div>
      <div className="lookbook-track gutter items-end" tabIndex={0} aria-label="Looks de la collection, défilement horizontal">
        <div className="flex w-[min(70vw,420px)] flex-col justify-end">
          <h2 className="display text-[clamp(64px,9vw,150px)]">
            Five
            <br />
            looks<span className="text-cobalt">.</span>
          </h2>
          <p className="serif mt-4 text-[22px] leading-tight text-graphite">Photographiés en pose longue, à Paris.</p>
        </div>
        {LOOKS.map((look, i) => (
          <figure key={look.id + look.title} className={`m-0 ${i % 2 ? "w-[min(62vw,380px)]" : "w-[min(78vw,500px)]"}`}>
            <div className="relative aspect-[2/3] overflow-hidden bg-stone">
              <div className="look-img absolute inset-y-0 -right-[10%] -left-[10%]">
                <Photo id={look.id} sizes="(min-width: 900px) 35vw, 78vw" />
              </div>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4">
              <span className="display text-3xl">{look.title}</span>
              <span className="text-right text-sm text-graphite">{look.pieces}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
