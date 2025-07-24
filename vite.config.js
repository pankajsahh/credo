import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createHtmlPlugin } from "vite-plugin-html";
import legacy from "@vitejs/plugin-legacy";
export default defineConfig({
  base: "./",
  build: {
    minify: "terser",
    terserOptions: {
      compress: true,
      mangle: true,
    },
  },
  esbuild: {
    loader: "jsx",
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
  plugins: [
     legacy({
      targets: [
        'defaults',
        'ie >= 9',
        'chrome >= 49',
        'safari >= 9',
        'firefox >= 45',
        'edge >= 12',
        'android >= 4.4',
        'opera >= 36'
      ],
      polyfills: true,
      modernPolyfills: true
    }),
    react({
      // enable JSX in .js files
      babel: {
        plugins: ["@babel/plugin-transform-react-jsx"],
      },
      include: "**/*.js", // treat all .js files as potential JSX
    }),
    createHtmlPlugin({
      entry: "src/index.js",
      template: "index.html",
    }),
  ],
});
