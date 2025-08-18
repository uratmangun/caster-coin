import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

declare module "@remix-run/cloudflare" {
  interface Future {
    v3_singleFetch: true;
  }
}

export default defineConfig({
  plugins: [
    remix({
      future: {
        v3_fetcherPersist: true,
        v3_relativeSplatPath: true,
        v3_throwAbortReason: true,
      },
      serverBuildFile: "index.js",
    }),
    tsconfigPaths(),
  ],
  ssr: {
    target: "webworker",
    external: ["ws", "node:*"],
    resolve: {
      conditions: ["workerd", "worker", "browser"],
    },
  },
  resolve: {
    mainFields: ["browser", "module", "main"],
    conditions: ["workerd", "worker", "browser"],
    alias: {
      stream: "stream-browserify",
      crypto: "crypto-browserify",
      buffer: "buffer",
      process: "process/browser",
      util: "util",
      ws: "isomorphic-ws",
    },
  },
  build: {
    minify: true,
    rollupOptions: {
      external: ["node:*", "ws"],
      output: {
        globals: {
          ws: "globalThis.WebSocket",
        },
      },
    },
  },
  define: {
    "global.WebSocket": "globalThis.WebSocket",
    "globalThis.WebSocket": "WebSocket",
  },
  server: {
    port: 3000,
    fs: {
      allow: [".."],
    },
  },
});
