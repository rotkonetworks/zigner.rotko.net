import { defineConfig, presetUno, presetWebFonts } from "unocss";
import presetIcons from "@unocss/preset-icons";

export default defineConfig({
  presets: [
    presetUno(),
    presetIcons({
      cdn: "https://esm.sh/",
      extraProperties: {
        display: "inline-block",
        "vertical-align": "middle",
      },
    }),
    presetWebFonts({
      fonts: {
        mono: "JetBrains Mono:400;600",
      },
    }),
  ],
  theme: {
    colors: {
      bg: "#0d0d12",
      surface: "#16161d",
      border: "#2a2a35",
      gold: "#f4a31e",
      text: "#e0e0e4",
      dim: "#707078",
      ok: "#50c878",
      err: "#c05050",
    },
  },
  shortcuts: {
    "section-container": "max-w-5xl mx-auto px-6",
    "gold-link": "text-gold hover:underline transition-colors",
    "card": "bg-surface border border-border rounded-lg p-6",
  },
});
