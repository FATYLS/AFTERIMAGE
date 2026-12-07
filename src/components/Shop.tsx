"use client";

import { useId, useRef, useState } from "react";
import { useBag } from "@/components/BagProvider";
import { Photo } from "@/components/Photo";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { CATEGORIES, formatPrice, products, type Category, type Product } from "@/lib/products";

/** Boutique : filtres par catégorie, choix de taille, ajout au bag. */
export function Shop() {
  const ref = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Category | "all">("all");
  const visible = filter === "all" ? products : products.filter((p) => p.category === filter);

  // Quand le filtre change, les cartes restantes réapparaissent en cascade.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(".product-card", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [filter] },
  );

  return (
    <section ref={ref} id="shop" className="gutter bg-paper py-[clamp(90px,12vw,170px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label mb-6 text-graphite">(08) Shop</p>
          <h2 className="display text-[clamp(56px,9vw,150px)]">
            The pieces<span className="text-cobalt">.</span>
          </h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
          {CATEGORIES.map((category) => (
            <button key={category.id} type="button" className="chip" aria-pressed={filter === category.id} onClick={() => setFilter(category.id)}>
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {visible.length} pièce{visible.length > 1 ? "s" : ""} affichée{visible.length > 1 ? "s" : ""}
      </p>
      <ul className="grid list-none grid-cols-2 gap-x-4 gap-y-12 p-0 md:grid-cols-3 md:gap-x-[2.5vw]">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { add } = useBag();
  const sizesId = useId();
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [hint, setHint] = useState("");

  const onAdd = () => {
    if (!size) {
      setHint("Choisis une taille.");
      return;
    }
    setHint("");
    add(product.id, size);
  };

  return (
    <li className="product-card">
      <div className="ghost-frame relative aspect-[3/4] bg-stone">
        <Photo id={product.image} sizes="(min-width: 768px) 30vw, 50vw" />
        <div className="ghost">
          <Photo id={product.image} sizes="(min-width: 768px) 30vw, 50vw" decorative />
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold">{product.name}</h3>
        <span className="whitespace-nowrap text-[15px] tabular-nums">{formatPrice(product.price)}</span>
      </div>
      <p className="text-sm text-graphite">
        {product.description} · {product.color}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5" role="radiogroup" aria-labelledby={sizesId}>
        <span id={sizesId} className="sr-only">
          Taille pour {product.name}
        </span>
        {product.sizes.map((s) => (
          <button key={s} type="button" role="radio" aria-checked={size === s} className="chip" onClick={() => setSize(s)}>
            {s === "TU" ? "Taille unique" : s}
          </button>
        ))}
      </div>
      <button type="button" className="btn mt-3 w-full" onClick={onAdd}>
        <span className="sm:hidden">Ajouter</span>
        <span className="max-sm:hidden">Ajouter au bag</span>
      </button>
      <p role="status" className="mt-2 min-h-5 text-sm text-cobalt">
        {hint}
      </p>
    </li>
  );
}
