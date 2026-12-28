import vue from "@vitejs/plugin-vue";
import {defineConfig} from "vite";
import {createViteInputs} from "./scripts/create-vite-inputs";
import {cpSync, mkdirSync, writeFileSync} from "node:fs";
import {resolve} from "node:path";

export default defineConfig({
    base: "/",
    // Only selected studio assets are published; keep old games and experiments in the repository.
    plugins: [vue(), {
        name: "studio-public-assets",
        closeBundle() {
            const out = resolve(__dirname, "dist");
            mkdirSync(out, {recursive: true});
            writeFileSync(resolve(out, ".nojekyll"), "");
            for (const asset of ["images", "favicon.ico"]) {
                cpSync(resolve(__dirname, "public", asset), resolve(out, asset), {recursive: true});
            }
        }
    }],
    build: {copyPublicDir: false, rolldownOptions: {input: createViteInputs(__dirname)}}
});
