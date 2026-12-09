import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  // El sitio se diseñó sin el "reset" de Tailwind (preflight); lo dejamos
  // apagado para no cambiar márgenes, títulos ni listas existentes.
  corePlugins: { preflight: false },
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
