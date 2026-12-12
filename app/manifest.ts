import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VVV Packers and Movers",
    short_name: "VVV Movers",
    description: "House shifting, office relocation and packing services in Madurai.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#06245f",
    icons: [
      { src: "/favicon.png", sizes: "192x192", type: "image/png" },
      { src: "/vvv-packers-logo.jpeg", sizes: "1254x1254", type: "image/jpeg" },
    ],
  };
}
