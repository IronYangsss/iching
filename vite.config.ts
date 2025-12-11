import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // This allows process.env.API_KEY to work in the browser code
    // by replacing it with the value set in Vercel during build time.
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  }
});