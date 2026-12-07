import type { ImageKey } from "@/components/Photo";

export type Category = "outerwear" | "tops" | "bottoms" | "accessories";

export type Product = {
  id: string;
  name: string;
  description: string;
  color: string;
  category: Category;
  price: number;
  image: ImageKey;
  sizes: string[];
};

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "outerwear", label: "Vestes & manteaux" },
  { id: "tops", label: "Hauts" },
  { id: "bottoms", label: "Bas" },
  { id: "accessories", label: "Accessoires" },
];

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL"];

// Catalogue fictif : AFTERIMAGE est une marque inventée pour un projet de portfolio.
export const products: Product[] = [
  { id: "trace-coat", name: "Trace Coat", description: "Trench oversize en coton déperlant", color: "Os", category: "outerwear", price: 420, image: "product-coat", sizes: CLOTHING_SIZES },
  { id: "shutter-jacket", name: "Shutter Jacket", description: "Veste technique mate à col montant", color: "Noir", category: "outerwear", price: 360, image: "product-jacket", sizes: CLOTHING_SIZES },
  { id: "afterglow-knit", name: "Afterglow Knit", description: "Pull côtelé épais en laine mérinos", color: "Cobalt", category: "tops", price: 190, image: "product-knit", sizes: CLOTHING_SIZES },
  { id: "exposure-shirt", name: "Exposure Shirt", description: "Chemise ample en popeline, col montant", color: "Écru", category: "tops", price: 150, image: "product-shirt", sizes: CLOTHING_SIZES },
  { id: "drift-trouser", name: "Drift Trouser", description: "Pantalon large plissé en laine", color: "Graphite", category: "bottoms", price: 240, image: "product-trouser", sizes: ["36", "38", "40", "42", "44"] },
  { id: "still-tote", name: "Still Tote", description: "Grand cabas en toile épaisse", color: "Os", category: "accessories", price: 90, image: "product-tote", sizes: ["TU"] },
];

export const productById = (id: string) => products.find((p) => p.id === id);

export const formatPrice = (value: number) => `${value.toLocaleString("fr-FR")} €`;
