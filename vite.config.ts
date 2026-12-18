import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import { defineConfig, loadEnv, ConfigEnv } from 'vite';
import vueSetupExtend from 'vite-plugin-vue-setup-extend-plus';
import viteCompression from 'vite-plugin-compression';
import { buildConfig } from './src/utils/build';
import AutoImport from 'unplugin-auto-import/vite';
import Unocss from 'unocss/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';
import { createSvg } from './src/utils/svgIcon';
import VueSetupExtend from 'vite-plugin-vue-setup-extend';
import path from 'path';
import autoprefixer from 'autoprefixer';
import postcsspxtorem from 'postcss-pxtorem';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';

const pathResolve = (dir: string) => {
	return resolve(__dirname, '.', dir);
};

const alias: Record<string, string> = {
	'/@': pathResolve('./src/'),
	'@': resolve(__dirname, './src'),
	'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js',
};

const viteConfig = defineConfig((mode: ConfigEnv) => {
	const env = loadEnv(mode.mode, process.cwd());
	return {
		plugins: [
			createSvgIconsPlugin({
				// Specify the icon folder to be cached
				iconDirs: [path.resolve(process.cwd(), 'src/assets/menu')],
				// Specify symbolId format
				symbolId: 'icon-[dir]-[name]',
			}),
			Unocss(),
			createSvg('./src/assets/menu/'),
			Components({
				resolvers: [ElementPlusResolver()],
			}),
			AutoImport({
				resolvers: [ElementPlusResolver()],
				include: [
					/\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
					/\.vue$/,
					/\.vue\?vue/, // .vue
				],
				imports: ['vue', 'vue-router', '@vueuse/core'],
				vueTemplate: true,
				dts: 'src/auto-import.d.ts',
			}),
			vue(),
			vueSetupExtend(),
			viteCompression(),
			JSON.parse(env.VITE_OPEN_CDN) ? buildConfig.cdn() : null,
		],
		root: process.cwd(),
		resolve: { alias },
		base: mode.command === 'serve' ? './' : env.VITE_PUBLIC_PATH,
		optimizeDeps: { exclude: ['pdfjs-dist', 'echarts'] },
		server: {
			host: '0.0.0.0',
			port: 1233,
			open: JSON.parse(env.VITE_OPEN),
			hmr: true,
			proxy: {
				'/api': {
					target: env.VITE_API_URL,
					ws: true,
					changeOrigin: true,
					rewrite: (path) => path.replace(/^\/api/, ''),
				},
			},
		},
		build: {
			target: 'es2015',
			sourcemap: false,
			outDir: 'dist',
			minify: 'terser',
			terserOptions: {
				compress: {
					drop_console: true,
					drop_debugger: true,
				},
			},
			chunkSizeWarningLimit: 1000,
			cssCodeSplit: true,
			rollupOptions: {
				output: {
					chunkFileNames: 'assets/js/[name]-[hash].js',
					entryFileNames: 'assets/js/[name]-[hash].js',
					assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
					manualChunks(id) {
						// if (id.includes('node_modules')) {
						// 	return id.toString().match(/\/node_modules\/(?!.pnpm)(?<moduleName>[^\/]*)\//)?.groups!.moduleName ?? 'vender';
						// }
						if (id.includes('node_modules')) {
							if (id.includes('element-plus')) {
								return 'vendor-element-plus';
							}
							if (id.includes('echarts') || id.includes('zrender')) {
								return 'vendor-echarts';
							}
							if (id.includes('pdfjs-dist')) {
								return 'vendor-pdfjs';
							}
							if (id.includes('vue') || id.includes('pinia') || id.includes('vue-router') || id.includes('vue-i18n')) {
								return 'vendor-vue';
							}
							if (id.includes('lodash')) {
								return 'vendor-lodash';
							}
							if (id.includes('axios')) {
								return 'vendor-axios';
							}
							return 'vendor-others';
						}
						if (id.includes('src/views') || id.includes('src/pages')) {
							const match = id.match(/src[\\/](?:views|pages)[\\/](.+?)[\\/]/);
							if (match) {
								return `view-${match[1]}`;
							}
							return 'view-common';
						}
					},
				},
				...(JSON.parse(env.VITE_OPEN_CDN) ? { external: buildConfig.external } : {}),
			},
		},
		// css: { preprocessorOptions: { css: { charset: false } } },

		css: {
			postcss: {
				plugins: [
					autoprefixer({
						overrideBrowserslist: [
							'Android 4.1',
							'iOS 7.1',
							'Chrome > 31',
							'ff > 31',
							'ie >= 8',
							'last 10 versions', // 所有主流浏览器最近10版本用
						],
						grid: true,
					}),
					postcsspxtorem({
						rootValue: 192, // 设计稿宽度的1/ 10 例如设计稿按照 1920设计 此处就为192
						propList: ['*', '!border'], // 除 border 外所有px 转 rem
						selectorBlackList: [/norem/, /norem-font/], // 过滤掉.el-开头的class，不进行rem转换
					}),
				],
			},
		},
		define: {
			__VUE_I18N_LEGACY_API__: JSON.stringify(false),
			__VUE_I18N_FULL_INSTALL__: JSON.stringify(false),
			__INTLIFY_PROD_DEVTOOLS__: JSON.stringify(false),
			__NEXT_VERSION__: JSON.stringify(process.env.npm_package_version),
			__NEXT_NAME__: JSON.stringify(process.env.npm_package_name),
		},
	};
});

export default viteConfig;
