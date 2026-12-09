import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

function routeServicesEndpoint(server) {
  server.middlewares.use((request, response, next) => {
    const url = new URL(request.url, 'http://localhost')
    if (url.pathname === '/services/') {
      response.writeHead(308, { Location: `/services${url.search}` })
      response.end()
      return
    }
    if (url.pathname === '/services') {
      request.url = `/servicios.html${url.search}`
    }
    next()
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'services-endpoint',
      configureServer: routeServicesEndpoint,
      configurePreviewServer: routeServicesEndpoint,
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
