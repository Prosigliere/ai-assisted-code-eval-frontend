import { defineConfig } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import path from 'node:path';

export default defineConfig({
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  server: { port: 5173 },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules\/(react|react-dom|scheduler)\//,
            },
            { name: 'tanstack', test: /node_modules\/@tanstack\// },
            { name: 'jspdf', test: /node_modules\/jspdf\// },
            {
              name: 'markdown',
              test: /[/](react-markdown|remark-[\w-]+|rehype-[\w-]+|mdast-util-[\w-]+|micromark[\w-]*|hast-util-[\w-]+|unist-util-[\w-]+|vfile|vfile-message|unified|devlop|trough|bail|property-information|space-separated-tokens|comma-separated-tokens|html-url-attributes|decode-named-character-reference|character-entities[\w-]*|stringify-entities|longest-streak|zwitch|ccount|estree-util-[\w-]+)[@/]/,
            },
            { name: 'ui', test: /node_modules\/@base-ui\// },
            { name: 'icons', test: /node_modules\/lucide-react\// },
            {
              name: 'forms',
              test: /node_modules\/(react-hook-form|@hookform|zod)\//,
            },
            { name: 'vendor', test: /node_modules\// },
          ],
        },
      },
    },
  },
});
