// fichier app/manifest.ts
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "François Vauchot — Développeur Web & Cloud",
    short_name: "fvsoft1963",
    description: "Site vitrine et portfolio d'ingénierie logicielle Next.js et Cloudflare.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a", // Couleur de fond du splash screen (votre thème sombre)
    theme_color: "#0f172a",      // Couleur de la barre de statut mobile
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon.ico",
        sizes: "32x32",
        type: "image/x-icon",
      },
    ],
  };
}