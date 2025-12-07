import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",      // <--- AQUI MUDOU (Sem src/)
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",    // <--- AQUI MUDOU (Sem src/)
    "./components/**/*.{js,ts,jsx,tsx,mdx}",// <--- AQUI MUDOU (Sem src/)
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};
export default config;