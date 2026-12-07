import Image from "next/image";
import images from "@/data/images.json";

export type ImageKey = keyof typeof images;

type Props = {
  id: ImageKey;
  /** Taille affichée, pour que Next.js serve la bonne résolution (ex. « (min-width: 768px) 50vw, 100vw »). */
  sizes: string;
  priority?: boolean;
  /** Image purement décorative (doublon d'effet) : alt vide, ignorée par les lecteurs d'écran. */
  decorative?: boolean;
  className?: string;
};

/** Photo de la campagne, remplissant son parent (qui doit être en position relative). */
export function Photo({ id, sizes, priority, decorative, className = "" }: Props) {
  const image = images[id];
  return (
    <Image
      src={`/images/${image.file}`}
      alt={decorative ? "" : image.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
