import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'



export default defineConfig({
  plugins: [react()],
  server: {
    open: '/', // opens the Home page automatically
  },
});
// https://vite.dev/config/
// export default {
//   base: "/online_bus/",
//   plugins: [react()],
// };