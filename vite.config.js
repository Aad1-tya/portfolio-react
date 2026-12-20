import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' ensures assets resolve cleanly on both
// https://aad1-tya.github.io/portfolio/ and custom domains like aadityatomar.in
export default defineConfig({
  plugins: [react()],
  base: './',
});
