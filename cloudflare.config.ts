import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "bwp-site",
    compatibilityDate: "2026-11-25",
    workersDev: true,
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
  },
});
