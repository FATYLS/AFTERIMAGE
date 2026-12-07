import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "AFTERIMAGE™ — Collection 01, Long Exposure",
  description:
    "AFTERIMAGE, marque de mode fictive : des vêtements pensés pour le mouvement. Démo de portfolio front-end — storytelling au scroll, e-commerce éditorial.",
};

export const viewport: Viewport = {
  themeColor: "#0e0e0e",
};

// Avant le premier rendu : .js active les états de départ des animations,
// .seen masque le loader si on l'a déjà vu pendant cette session.
const boot =
  "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('afterimage-seen'))document.documentElement.classList.add('seen')}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
