// Enhanced WebSocket polyfill for Cloudflare Workers
// Set up WebSocket globals
if (typeof globalThis.WebSocket === 'undefined' && typeof WebSocket !== 'undefined') {
  globalThis.WebSocket = WebSocket;
}

// Comprehensive require() polyfill with try/catch handling
if (typeof globalThis.require === 'undefined') {
  globalThis.require = (module) => {
    try {
      if (module === 'ws') {
        // Return Cloudflare Workers WebSocket constructor
        return WebSocket;
      }
      // Handle other Node.js modules that might be required
      if (module.startsWith('node:')) {
        throw new Error(`Node.js module ${module} not available in Cloudflare Workers`);
      }
      throw new Error(`Module ${module} not found`);
    } catch (error) {
      console.warn(`Failed to require module "${module}":`, error.message);
      // Return a mock object for compatibility
      return {};
    }
  };
}

// Set up additional WebSocket polyfills
globalThis.WebSocket = globalThis.WebSocket || WebSocket;

// Mock Node.js modules that might be imported
const mockModules = {
  'ws': WebSocket,
  'node:crypto': {},
  'node:buffer': {},
  'node:url': {},
  'node:util': {},
};

// Override module resolution for runtime compatibility
if (typeof globalThis.module === 'undefined') {
  globalThis.module = { exports: {} };
}

// Enhanced error handling for WebSocket operations
const originalWebSocket = globalThis.WebSocket;
if (originalWebSocket) {
  globalThis.WebSocket = class extends originalWebSocket {
    constructor(url, protocols) {
      try {
        super(url, protocols);
      } catch (error) {
        console.warn('WebSocket construction failed:', error);
        throw error;
      }
    }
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
