import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// lucide-animated ships every icon in one file that can't be tree-shaken.
// This marks each icon as removable, so the build keeps only the used ones.
const treeShakeIcons = {
  name: 'tree-shake-icons',
  apply: 'build',
  transform(code, id) {
    if (!id.includes('lucide-animated')) return null
    return {
      code: code
        .replace(/= (forwardRef\d*\()/g, '= /* @__PURE__ */ $1')
        .replace(/^\w+\.displayName = .*$/gm, ''),
      map: null,
    }
  },
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), treeShakeIcons],
})
