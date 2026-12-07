"use client";

import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { Photo } from "@/components/Photo";

const MAX_BLUR = 22;

/**
 * The Motion : la photo est floue, et le pointeur fait la mise au point autour de lui.
 * Deux couches de la même image : une floutée, une nette masquée par un dégradé radial
 * centré sur le pointeur (variables CSS --x / --y, aucun re-rendu React pendant le mouvement).
 * Le curseur « Mise au point » règle le flou de fond : l'effet reste utilisable au clavier et au doigt.
 */
export function MotionFocus() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState(0);

  const moveFocus = (e: ReactPointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    stage.style.setProperty("--x", `${e.clientX - rect.left}px`);
    stage.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  const blur = Math.round(MAX_BLUR * (1 - focus / 100));

  return (
    <section id="motion" className="bg-ink py-[clamp(90px,12vw,180px)] text-bone">
      <div className="gutter mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label mb-6 text-bone/60">(06) The motion</p>
          <h2 className="display text-[clamp(56px,10vw,170px)]">
            Find the
            <br />
            focus<span className="text-cobalt">.</span>
          </h2>
        </div>
        <p className="max-w-[34ch] text-bone/75">
          Une silhouette en mouvement ne se voit jamais entière. Passe la souris sur l&apos;image (ou touche-la) pour faire le point.
        </p>
      </div>

      <div
        ref={stageRef}
        onPointerMove={(e) => e.pointerType === "mouse" && moveFocus(e)}
        onPointerDown={moveFocus}
        style={{ "--blur": `${blur}px` } as CSSProperties}
        className="focus-stage relative mx-[max(4vw,16px)] aspect-[4/5] overflow-hidden bg-graphite md:aspect-[16/9]"
      >
        <div className="blurred absolute inset-0" aria-hidden="true">
          <Photo id="campaign-3" sizes="92vw" decorative className="object-[50%_35%]" />
        </div>
        <div className="sharp absolute inset-0">
          <Photo id="campaign-3" sizes="92vw" className="object-[50%_35%]" />
        </div>
      </div>

      <div className="gutter mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <label htmlFor="focus-range" className="label">
          Mise au point
        </label>
        <input
          id="focus-range"
          type="range"
          min={0}
          max={100}
          value={focus}
          onChange={(e) => setFocus(Number(e.target.value))}
          className="h-11 w-[min(320px,100%)] accent-cobalt"
        />
        <span className="label tabular-nums text-bone/60">{focus}%</span>
      </div>
    </section>
  );
}
