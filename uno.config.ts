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
    "card": "bg-surface border border-border p-6 shadow-[2px_2px_0_0_#2a2a35]",
    "btn": "inline-flex items-center gap-2 text-sm px-6 py-3 shadow-[2px_2px_0_0_#2a2a35] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all",
    "btn-primary": "btn bg-gold text-bg font-semibold",
    "btn-outline": "btn border border-gold text-gold shadow-[2px_2px_0_0_#f4a31e]",
  },
});
