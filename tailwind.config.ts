import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}" // 扫描 markdown 里的类名（如 prose）
  ],
  theme: { extend: {} },
  plugins: [require("@tailwindcss/typography")],
}
export default config

