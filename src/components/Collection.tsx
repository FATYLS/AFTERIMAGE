"use client";

import { useRef } from "react";
import { Photo } from "@/components/Photo";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { formatPrice, productById } from "@/lib/products";

// Trois pièces fortes de la collection, mises en scène de façon éditoriale (asymétrique).
const FEATURED = [
  { id: "trace-coat", note: "La pièce manifeste. Coupée large pour que le tissu suive le pas avec un temps de retard.", layout: "md:col-span-7" },
  { id: "afterglow-knit", note: "Le seul bleu de la collection. Celui qui reste sur la rétine.", layout: "md:col-span-5 md:mt-[22vh]" },
  { id: "shutter-jacket", note: "Mate, silencieuse, pensée pour la pluie et la vitesse.", layout: "md:col-span-6 md:col-start-4" },
];

/** Collection 01 : les pièces apparaissent progressivement, en se dévoilant de bas en haut. */
export function Collection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".piece", ref.current).forEach((piece) => {
          const frame = piece.querySelector(".piece-frame");
          const img = piece.querySelector(".piece-img");
          gsap
            .timeline({ scrollTrigger: { trigger: piece, start: "top 82%" } })
            .from(frame, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, ease: "expo.out" })
            .from(img, { scale: 1.25, duration: 1.6, ease: "expo.out" }, 0)
            .from(piece.querySelectorAll(".piece-text"), { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, 0.3);
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="collection" className="gutter bg-bone py-[clamp(90px,12vw,180px)]">
      <div className="mb-[clamp(48px,7vw,110px)] flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label mb-6 text-graphite">(05) Collection 01</p>
          <h2 className="display text-[clamp(56px,10vw,170px)]">
            Long
            <br />
            exposure<span className="text-cobalt">.</span>
          </h2>
        </div>
        <p className="serif max-w-[24ch] text-[22px] leading-tight text-graphite">Six pièces, trois couleurs, une seule idée : le mouvement.</p>
      </div>

      <div className="grid gap-x-[4vw] gap-y-20 md:grid-cols-12">
        {FEATURED.map((item, i) => {
          const product = productById(item.id);
          if (!product) return null;
          return (
            <article key={item.id} className={`piece ${item.layout}`}>
              <a href="#shop" className="block no-underline">
                <div className="piece-frame ghost-frame relative aspect-[3/4] bg-stone">
                  <div className="piece-img absolute inset-0">
                    <Photo id={product.image} sizes="(min-width: 768px) 55vw, 100vw" />
                  </div>
                  <div className="ghost">
                    <Photo id={product.image} sizes="(min-width: 768px) 55vw, 100vw" decorative />
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-4">
                  <span className="piece-text display text-4xl text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                  <div className="piece-text">
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <p className="max-w-[40ch] text-graphite">{item.note}</p>
                  </div>
                  <span className="piece-text whitespace-nowrap font-semibold tabular-nums">{formatPrice(product.price)}</span>
                </div>
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
