import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
<<<<<<< HEAD
    tailwindcss(),
  ],
  server: {
    port: 3000,
  },
=======
    tailwindcss()
  ],
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
})