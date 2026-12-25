import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'homepage',
    compatibilityDate: '2025-08-01',
    assets: {
      notFoundHandling: '404-page',
    },
  },
})
