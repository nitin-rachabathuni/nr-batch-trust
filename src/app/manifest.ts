import { SITE_URL } from "@/lib/site";

export default function manifest() {
  return {
    name: "NR Trust Lab — Every Batch Verified",
    short_name: "NR Trust Lab",
    description:
      "Look up independent third-party batch certificates for wellness products. Demo by Nitin Rachabathuni.",
    start_url: "/",
    display: "standalone",
    background_color: "#eef6f3",
    theme_color: "#053F37",
    lang: "en-IN",
    icons: [
      {
        src: "/assets/graphics/seal.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any maskable",
      },
    ],
    id: SITE_URL,
  };
}
