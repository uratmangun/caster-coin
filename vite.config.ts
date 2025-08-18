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
    noExternal: true,
  },
  resolve: {
    mainFields: ["browser", "module", "main"],
    conditions: ["workerd", "worker", "browser"],
  },
  build: {
    minify: true,
    rollupOptions: {
      external: [],
    },
  },
  server: {
    port: 3000,
    fs: {
      allow: [".."],
    },
  },
});
