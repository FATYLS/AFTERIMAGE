"use client";

import { type RefObject } from "react";
import { gsap, POINTER_OK, useGSAP } from "@/lib/gsap";

const SPACING = 90; // distance (px) à parcourir avant de faire apparaître l'image suivante

/**
 * Traînée d'images qui suit la souris : chaque fois que le pointeur a parcouru
 * SPACING pixels, la photo suivante du « pool » apparaît sous le curseur puis
 * s'efface en rétrécissant — une image rémanente, littéralement.
 * Les éléments sont réutilisés en boucle : aucune création de DOM pendant le mouvement.
 */
export function useImageTrail(areaRef: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(POINTER_OK, () => {
        const area = areaRef.current;
        if (!area) return;
        const items = gsap.utils.toArray<HTMLElement>(".trail-item", area);
        if (!items.length) return;

        let index = 0;
        let z = 1;
        let last: { x: number; y: number } | null = null;

        const onMove = (e: PointerEvent) => {
          const rect = area.getBoundingClientRect();
          const point = { x: e.clientX - rect.left, y: e.clientY - rect.top };
          if (last && Math.hypot(point.x - last.x, point.y - last.y) < SPACING) return;
          const from = last ?? point;
          last = point;

          const item = items[index];
          index = (index + 1) % items.length;
          const { width, height } = item.getBoundingClientRect();
          gsap.killTweensOf(item);
          gsap
            .timeline()
            .set(item, { zIndex: z++, opacity: 1, scale: 1, x: from.x - width / 2, y: from.y - height / 2, rotation: gsap.utils.random(-6, 6) })
            .to(item, { x: point.x - width / 2, y: point.y - height / 2, duration: 0.6, ease: "expo.out" }, 0)
            .to(item, { opacity: 0, scale: 0.4, duration: 0.9, ease: "power3.in" }, 0.35);
        };
        const onLeave = () => {
          last = null;
        };

        area.addEventListener("pointermove", onMove);
        area.addEventListener("pointerleave", onLeave);
        return () => {
          area.removeEventListener("pointermove", onMove);
          area.removeEventListener("pointerleave", onLeave);
        };
      });
      return () => mm.revert();
    },
    { scope: areaRef },
  );
}
