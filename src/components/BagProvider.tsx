"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { productById } from "@/lib/products";

export type BagLine = { key: string; productId: string; size: string; qty: number };

type Bag = {
  lines: BagLine[];
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (productId: string, size: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
};

const BagContext = createContext<Bag | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const add = useCallback((productId: string, size: string) => {
    const key = `${productId}-${size}`;
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) return current.map((line) => (line.key === key ? { ...line, qty: line.qty + 1 } : line));
      return [...current, { key, productId, size, qty: 1 }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((current) =>
      qty <= 0 ? current.filter((line) => line.key !== key) : current.map((line) => (line.key === key ? { ...line, qty } : line)),
    );
  }, []);

  const remove = useCallback((key: string) => setLines((current) => current.filter((line) => line.key !== key)), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    const total = lines.reduce((sum, line) => sum + line.qty * (productById(line.productId)?.price ?? 0), 0);
    return { lines, count, total, isOpen, open, close, add, setQty, remove };
  }, [lines, isOpen, open, close, add, setQty, remove]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): Bag {
  const bag = useContext(BagContext);
  if (!bag) throw new Error("useBag doit être utilisé dans <BagProvider>");
  return bag;
}
