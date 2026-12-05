import {build} from "esbuild";
import {fileURLToPath} from "node:url";
const dir=fileURLToPath(new URL(".",import.meta.url));
await build({entryPoints:[dir+"main.tsx"],bundle:true,format:"esm",outfile:dir+"workspace.js",alias:{framer:dir+"framer-shim.ts"},minify:true,define:{"process.env.NODE_ENV":JSON.stringify("production")},target:["es2022"]});
