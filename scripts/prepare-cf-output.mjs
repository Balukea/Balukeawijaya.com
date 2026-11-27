import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  cleanBuildOutputDir,
  writeAssets,
  writeRootConfig,
  writeWorkerConfig,
} from "@cloudflare/build-output-utils";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

await cleanBuildOutputDir(root);
await writeRootConfig({
  root,
  buildContext: {
    isPreview: false,
    mode: undefined,
  },
});
await writeWorkerConfig({
  root,
  config: {
    name: "bwp-site",
    compatibilityDate: "2026-11-25",
    workersDev: true,
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
  },
});
await writeAssets({
  root,
  sourceDirectory: path.resolve(root, "dist"),
});
