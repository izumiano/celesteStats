import path, { resolve } from "node:path";
import logPlugin from "@izumiano/vite-plugin-logger";
import { biomePlugin } from "@pbr1111/vite-plugin-biome";
import { defineConfig, loadEnv, type Plugin } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
	const { VITE_TRACE, VITE_DO_SERVER_LOG, VITE_LOG_URL } = loadEnv(
		mode,
		path.resolve(import.meta.dirname),
	);

	const isVitest = !!process.env.VITEST;

	return {
		plugins: [
			!isVitest ? biomePlugin() : undefined,
			!isVitest
				? (logPlugin({
						mode,
						traceEnabled: VITE_TRACE === "true",
						doServerLog: VITE_DO_SERVER_LOG === "true",
						logUrl: VITE_LOG_URL,
					}) as Plugin)
				: undefined,
		],
		base: "/celesteStats/",
		build: {
			rolldownOptions: {
				input: {
					main: resolve(import.meta.dirname, "index.html"),
					resetStats: resolve(import.meta.dirname, "resetStats/index.html"),
					maps: resolve(import.meta.dirname, "maps/index.html"),
				},
				output: {
					// ==For GitHub Pages==
					entryFileNames: `[name].js`,
					chunkFileNames: `[name]-[hash].js`,
					assetFileNames: `[name]-[hash][extname]`,
					// ====================
				},
			},
		},
		resolve: {
			alias: {
				"@assets": "/src/assets",
			},
		},
	};
});
