import Vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import Layouts from 'vite-plugin-vue-layouts-next'
import VueRouter from 'vue-router/vite'

const config = defineConfig({
  plugins: [
    VueRouter({ caseSensitive: false }),
    Vue(),
    Layouts({
      defaultLayout: 'default',
      // Explicit list instead of a glob (see nested-routes for `src/**/layouts`).
      layoutsDirs: ['src/layouts', 'src/module1/layouts', 'src/module2/layouts'],
      // `src/layouts/drafts/*` is scanned but dropped, so pages asking for it fall back to `default`.
      exclude: ['**/drafts/**'],
      importMode: name => (name === 'default' ? 'sync' : 'async'),
      dts: true,
    }),
  ],
})

export default config
