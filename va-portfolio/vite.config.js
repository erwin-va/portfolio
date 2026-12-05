import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// For GitHub Pages project sites, set VITE_BASE=/repository-name/ at build time.
export default defineConfig({ plugins: [react()], base: process.env.VITE_BASE || '/' });
