import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  //para pruebas
  // server:{ 
  //   https:true,
  //   host:true, // permite conexiones desde móviles
  //   port: 5173, 
  // },
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
})
