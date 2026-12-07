"use client";

import { useEffect, useRef, useState } from "react";
import { useBag } from "@/components/BagProvider";
import { Photo } from "@/components/Photo";
import { formatPrice, productById } from "@/lib/products";
import { lockScroll } from "@/lib/scroll";

/**
 * Panier en panneau latéral : vraie boîte de dialogue (focus déplacé à l'ouverture,
 * Échap pour fermer, focus rendu au bouton d'origine, scroll de la page bloqué).
 */
export function BagDrawer() {
  const { lines, total, isOpen, close, setQty, remove } = useBag();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panelRef.current) return;
      // Garde le focus dans le panneau.
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
      returnFocus.current?.focus();
      setMessage("");
    };
  }, [isOpen, close]);

  return (
    <div className={`fixed inset-0 z-[90] ${isOpen ? "visible" : "invisible"}`} aria-hidden={!isOpen}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fermer le panier"
        onClick={close}
        className={`absolute inset-0 bg-ink/40 transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        className={`absolute inset-y-0 right-0 flex w-[min(440px,100vw)] flex-col bg-paper transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-ink/15 px-6 py-4">
          <h2 id="bag-title" className="label text-[13px]">
            Bag ({lines.reduce((s, l) => s + l.qty, 0)})
          </h2>
          <button ref={closeRef} type="button" onClick={close} className="label min-h-11 px-2 hover:underline">
            Fermer
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-4 px-6">
            <p className="display text-5xl">Ton bag est vide.</p>
            <p className="text-graphite">Choisis une taille dans la boutique pour ajouter une pièce.</p>
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6" data-lenis-prevent>
            {lines.map((line) => {
              const product = productById(line.productId);
              if (!product) return null;
              return (
                <li key={line.key} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-5">
                  <div className="relative aspect-[3/4] bg-stone">
                    <Photo id={product.image} sizes="88px" />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex justify-between gap-3">
                      <p className="font-semibold">{product.name}</p>
                      <p className="whitespace-nowrap tabular-nums">{formatPrice(product.price * line.qty)}</p>
                    </div>
                    <p className="text-sm text-graphite">
                      {product.color} · Taille {line.size}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-ink/20">
                        <button type="button" className="min-h-10 min-w-10" aria-label={`Retirer un ${product.name}`} onClick={() => setQty(line.key, line.qty - 1)}>
                          −
                        </button>
                        <span className="min-w-8 text-center tabular-nums" aria-label={`Quantité : ${line.qty}`}>
                          {line.qty}
                        </span>
                        <button type="button" className="min-h-10 min-w-10" aria-label={`Ajouter un ${product.name}`} onClick={() => setQty(line.key, line.qty + 1)}>
                          +
                        </button>
                      </div>
                      <button type="button" onClick={() => remove(line.key)} className="min-h-10 text-sm text-graphite underline">
                        Supprimer
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="border-t border-ink/15 px-6 py-5">
          <div className="mb-4 flex justify-between">
            <span className="label">Total</span>
            <span className="font-semibold tabular-nums">{formatPrice(total)}</span>
          </div>
          <button type="button" className="btn w-full" disabled={lines.length === 0} onClick={() => setMessage("Démo : aucune commande n'est passée.")}>
            Passer commande
          </button>
          <p role="status" className="mt-3 min-h-5 text-sm text-graphite">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
