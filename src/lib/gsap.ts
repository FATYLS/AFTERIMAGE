import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/** Les animations ne tournent que si l'utilisateur n'a pas demandé à réduire les mouvements. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
/** Effets qui suivent la souris : seulement avec un vrai pointeur. */
export const POINTER_OK = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
