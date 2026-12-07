"use client";

import { useRef } from "react";
import { Photo, type ImageKey } from "@/components/Photo";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

// Personnes fictives, comme la marque.
const PEOPLE: { id: ImageKey; name: string; detail: string; wearing: string }[] = [
  { id: "people-1", name: "Inès, 27 ans", detail: "Danseuse, Paris 11e", wearing: "Exposure Shirt" },
  { id: "people-2", name: "Malik, 34 ans", detail: "Architecte, Paris 10e", wearing: "Manteau en laine graphite" },
  { id: "people-3", name: "Odile, 63 ans", detail: "Céramiste, Montreuil", wearing: "Afterglow Knit" },
];

/** Les gens qui portent la marque : portraits qui se dévoilent en léger décalage. */
export function People() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".portrait", {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.15,
          scrollTrigger: { trigger: ".portraits", start: "top 80%" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="people" className="gutter bg-bone py-[clamp(90px,12vw,170px)]">
      <p className="label mb-6 text-graphite">(09) Afterimage people</p>
      <h2 className="display mb-[clamp(40px,6vw,90px)] text-[clamp(56px,9vw,150px)]">
        Worn, lived,
        <br />
        moved<span className="text-cobalt">.</span>
      </h2>
      <ul className="portraits grid list-none gap-x-[2.5vw] gap-y-12 p-0 sm:grid-cols-3">
        {PEOPLE.map((person, i) => (
          <li key={person.id} className={i === 1 ? "sm:mt-[12vh]" : ""}>
            <div className="portrait relative aspect-[3/4] overflow-hidden bg-stone">
              <Photo id={person.id} sizes="(min-width: 640px) 32vw, 100vw" />
            </div>
            <p className="mt-4 font-semibold">{person.name}</p>
            <p className="text-sm text-graphite">
              {person.detail} — porte : {person.wearing}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
