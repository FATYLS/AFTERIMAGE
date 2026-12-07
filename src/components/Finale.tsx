"use client";

import { useRef, useState, type FormEvent } from "react";
import { gsap, POINTER_OK, useGSAP } from "@/lib/gsap";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Final : « Leave a trace. » Sa copie cobalt suit la souris avec du retard,
 * à l'opposé du mouvement : le titre laisse sa propre image rémanente.
 */
export function Finale() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(POINTER_OK, () => {
        const section = ref.current;
        const echo = section?.querySelector<HTMLElement>(".finale-echo");
        if (!section || !echo) return;
        const xTo = gsap.quickTo(echo, "x", { duration: 1.1, ease: "power3" });
        const yTo = gsap.quickTo(echo, "y", { duration: 1.1, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          const dx = (e.clientX - rect.left) / rect.width - 0.5;
          const dy = (e.clientY - rect.top) / rect.height - 0.5;
          xTo(-dx * 60);
          yTo(-dy * 30);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };
        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);
        return () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} className="gutter overflow-hidden bg-ink pt-[clamp(90px,12vw,180px)] pb-8 text-bone">
      <p className="label mb-8 text-bone/60">(10) Fin</p>
      <div className="relative isolate">
        <p aria-hidden="true" className="finale-echo display pointer-events-none absolute inset-0 -z-10 text-[clamp(72px,15vw,260px)] text-cobalt">
          Leave a
          <br />
          trace.
        </p>
        <h2 className="display text-[clamp(72px,15vw,260px)]">
          Leave a
          <br />
          trace.
        </h2>
      </div>

      <div className="mt-[clamp(48px,7vw,100px)] grid gap-12 md:grid-cols-2">
        <div>
          <p className="mb-5 max-w-[36ch] text-bone/80">Reçois les prochaines collections en avant-première, et rien d&apos;autre.</p>
          <Newsletter />
        </div>
        <nav aria-label="Liens du pied de page" className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <p className="label mb-3 text-bone/50">Boutique</p>
            <ul className="list-none space-y-1 p-0">
              <li><a href="#collection" className="hover:underline">Collection 01</a></li>
              <li><a href="#shop" className="hover:underline">Toutes les pièces</a></li>
              <li><a href="#lookbook" className="hover:underline">Lookbook</a></li>
            </ul>
          </div>
          <div>
            <p className="label mb-3 text-bone/50">Maison</p>
            <ul className="list-none space-y-1 p-0">
              <li><a href="#manifesto" className="hover:underline">Manifeste</a></li>
              <li><a href="#campaign" className="hover:underline">Campagne</a></li>
              <li><a href="#people" className="hover:underline">People</a></li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="mt-20 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-bone/20 pt-5 text-xs text-bone/60">
        <span>© 2026 AFTERIMAGE™</span>
        <span>Marque fictive créée pour un projet de portfolio. Photos générées par IA.</span>
      </div>
    </footer>
  );
}

/** Formulaire de démo : il valide l'adresse mais n'envoie rien. */
function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setMessage("Il manque une adresse e-mail valide.");
      return;
    }
    setMessage("Merci. C'est une démo : aucun e-mail n'a été envoyé.");
    setEmail("");
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="finale-email" className="sr-only">
        Ton adresse e-mail
      </label>
      <div className="flex border-b border-bone/40 focus-within:border-bone">
        <input
          id="finale-email"
          type="email"
          autoComplete="email"
          placeholder="ton@email.fr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-12 flex-1 bg-transparent text-base text-bone placeholder:text-bone/40"
        />
        <button type="submit" className="label min-h-12 px-2 hover:text-cobalt">
          S&apos;inscrire →
        </button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-bone/70">
        {message}
      </p>
    </form>
  );
}
