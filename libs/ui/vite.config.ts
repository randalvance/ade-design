import { readFileSync } from "node:fs"
import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const root = path.resolve(import.meta.dirname, "../..")
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")) as {
  dependencies: Record<string, string>
}
// Every runtime dependency stays external, including deep imports (`shiki/core`, `motion/react`).
const external = [...Object.keys(pkg.dependencies), "react/jsx-runtime"]
const isExternal = (id: string) => external.some((dep) => id === dep || id.startsWith(`${dep}/`))

// Library build: ESM entry plus a compiled stylesheet (dist/libs/ui).
export default defineConfig({
  root: import.meta.dirname,
  plugins: [react(), tailwindcss()],
  build: {
    outDir: path.join(root, "dist/libs/ui"),
    emptyOutDir: true,
    sourcemap: true,
    // Lets the CSS entry below be emitted as its own styles.css.
    cssCodeSplit: true,
    lib: {
      entry: {
        index: path.resolve(import.meta.dirname, "src/index.ts"),
        // Precompiled CSS (Tailwind + tokens + themes + fonts) for apps without Tailwind.
        styles: path.resolve(import.meta.dirname, "src/styles.css"),
      },
      formats: ["es"],
    },
    rolldownOptions: {
      external: isExternal,
    },
  },
})
