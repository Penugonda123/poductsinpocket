import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "products in pocket",
    short_name: "products",
    description: "PWA-ready ecommerce website for products in pocket.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbfff8",
    theme_color: "#15803d",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml"
      }
    ]
  };
}
