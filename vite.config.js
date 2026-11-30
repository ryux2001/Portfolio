import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

function redirectServicesTrailingSlash(server) {
  server.middlewares.use((request, response, next) => {
    const url = new URL(request.url, 'http://localhost')
    if (url.pathname !== '/servicios/') return next()

    response.writeHead(308, { Location: `/servicios${url.search}` })
    response.end()
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'servicios-trailing-slash',
      configureServer: redirectServicesTrailingSlash,
      configurePreviewServer: redirectServicesTrailingSlash,
    },
  ],
  base: './',
  build: {
    rollupOptions: {
      input: {
        portfolio: fileURLToPath(new URL('./index.html', import.meta.url)),
        servicios: fileURLToPath(new URL('./servicios.html', import.meta.url)),
      },
    },
  },
})
