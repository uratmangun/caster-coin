// Polyfill WebSocket for Cloudflare Workers
if (typeof globalThis.WebSocket === 'undefined' && typeof WebSocket !== 'undefined') {
  globalThis.WebSocket = WebSocket;
}

// Mock 'ws' module for server-side code that expects it
if (typeof globalThis.require === 'undefined') {
  globalThis.require = (module) => {
    if (module === 'ws') {
      return WebSocket;
    }
    throw new Error(`Module ${module} not found`);
  };
}

import { createPagesFunctionHandler } from "@remix-run/cloudflare-pages";

// @ts-ignore
import * as build from "../build/server/index.js";

export const onRequest = createPagesFunctionHandler({
  build,
  mode: process.env.NODE_ENV,
  getLoadContext: (context) => context.env,
});
