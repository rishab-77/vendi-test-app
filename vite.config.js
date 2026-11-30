import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    allowedHosts: process.env.VENDI_PREVIEW_HOST ? [process.env.VENDI_PREVIEW_HOST] : [],
  },
});
