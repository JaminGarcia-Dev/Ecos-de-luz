import { Easing } from "remotion";
import { loadFont as loadDisplay } from "@remotion/google-fonts/ShipporiMincho";
import { loadFont as loadBody } from "@remotion/google-fonts/ZenMaruGothic";

const { fontFamily: displayFamily } = loadDisplay("normal", {
  subsets: ["latin", "latin-ext"],
  weights: ["600", "700", "800"]
});
const { fontFamily: bodyFamily } = loadBody("normal", {
  subsets: ["latin", "latin-ext"],
  weights: ["400", "500", "700"]
});

export const theme = {
  colors: {
    bg: "#070B16",
    bgAlt: "#0F172A",
    surface: "rgba(12, 19, 36, 0.86)",
    primary: "#F3C56B", // Único color héroe cálido
    accent: "#5FF2E0",  // Luz espiritual / cyan
    crimson: "#E0584B", // Luna Roja
    text: "#F6F3EB",
    textDim: "#C2C8D6",
    border: "rgba(243, 197, 107, 0.30)",
    glow: "rgba(243, 197, 107, 0.42)"
  },
  fonts: {
    display: displayFamily,
    body: bodyFamily,
    mono: "'JetBrains Mono', Consolas, monospace"
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0)
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
    heavy: { damping: 16, stiffness: 80, mass: 1.8 }
  }
} as const;
