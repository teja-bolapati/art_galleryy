import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion', 'zustand', '@react-three/fiber', '@react-three/drei', 'three', 'lucide-react', 'gsap']
  },
  build: {
    rollupOptions: {
      input: {
        main: './index.html'
      }
    }
  }
});
