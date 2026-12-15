// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig(() => {
  return {
    plugins: [
      react(),
      federation({
        name: "pdf-viewer",
        // Same path as before (assets/remoteEntry.js), so the app.mfe.entrypointPath label stays valid.
        filename: "assets/remoteEntry.js",
        // The format viewer (label app.mfe.exposedModule "PdfViewer").
        exposes: {
          "./PdfViewer": "./src/PdfViewer.tsx",
        },
        // One React with the host (PluginHost).
        shared: {
          react: { singleton: true },
          "react-dom": { singleton: true },
        },
        // cssCodeSplit is off, so the one stylesheet belongs to no chunk: attach it to the exposed module.
        bundleAllCSS: true,
        dts: false,
      }),
    ],
    // Asset URLs in JS relative to the importing module (new URL(..., import.meta.url)) instead of
    // "/assets/...": loaded as a remote, the files live under the PluginHost's file proxy, not
    // under the page origin. Needed for the pdf.js worker.
    experimental: {
      renderBuiltUrl(_filename: string, { hostType }: { hostType: "js" | "css" | "html" }) {
        return hostType === "js" ? { relative: true } : undefined;
      },
    },
    build: {
      cssCodeSplit: false,
      target: "esnext",
      minify: false,
      rolldownOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            // The pdf.js worker as .js: served with a JavaScript MIME type by every nginx
            // (module scripts are checked strictly, .mjs is not mapped everywhere).
            if (assetInfo.name && assetInfo.name.endsWith(".mjs")) {
              return "assets/[name]-[hash].js";
            }
            return "assets/[name]-[hash][extname]";
          },
        },
      },
    },
    server: {
      host: "localhost",
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    },
    // Ensure pdfjs-dist assets are handled correctly
    optimizeDeps: {
      include: ["pdfjs-dist"],
    },
    publicDir: "public",
  };
});
