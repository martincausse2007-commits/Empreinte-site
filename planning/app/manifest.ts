import type { MetadataRoute } from "next";

// Application installable (« Ajouter à l'écran d'accueil ») : Quinzo s'ouvre comme une appli.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Quinzo — planning d'équipe",
    short_name: "Quinzo",
    description: "Le planning de l'équipe : pour le gérant comme pour les salariés.",
    // Gérant → planning, salarié → son espace (voir app/app/page.tsx)
    start_url: "/app",
    id: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#fbf6f1",
    theme_color: "#b4442a",
    lang: "fr",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
