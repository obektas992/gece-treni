import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

// `vite build --mode artifact` makes the trial build that runs inside a Claude artifact.
export default defineConfig(({ mode }) => {
  const artifact = mode === 'artifact';
  const src = (f) => fileURLToPath(new URL(`./src/${f}`, import.meta.url));
  return {
    base: './',
    define: { __ARTIFACT__: JSON.stringify(artifact) },
    build: { assetsInlineLimit: 0, outDir: artifact ? 'dist-artifact' : 'dist', copyPublicDir: true },
    resolve: artifact ? { alias: [{ find: /^\.\/ai\.js$/, replacement: src('ai-artifact.js') }, { find: /^\.\/speech\.js$/, replacement: src('speech-artifact.js') }] } : {},
  };
});
