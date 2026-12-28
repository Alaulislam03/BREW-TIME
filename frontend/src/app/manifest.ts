import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BREW TIME - Your Coffee Companion",
    short_name: "BREW TIME",
    description: "Explore coffee knowledge and discover coffee shops.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5eee5",
    theme_color: "#493326",
    orientation: "portrait",
  };
}
