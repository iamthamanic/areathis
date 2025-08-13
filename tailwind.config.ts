import type { Config } from "tailwindcss";
import daisyui from "daisyui";

// Extend Config type with daisyui to satisfy TS
type DaisyConfig = Config & { daisyui?: { themes?: string[] } };

const config: DaisyConfig = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}", "./src/features/**/*.{ts,tsx}", "./src/hooks/**/*.{ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: ["light", "dark"],
  },
};

export default config;


