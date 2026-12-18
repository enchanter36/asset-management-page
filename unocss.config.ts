import { defineConfig, presetAttributify, presetUno, presetWind } from 'unocss';
import presetRemToPx from '@unocss/preset-rem-to-px'
export default defineConfig({
  shortcuts: [{ container: '' }],
	presets: [presetUno(), presetAttributify(), presetWind(),presetRemToPx()],
  theme: {
    colors: {
      primaryColor: {
        10: "#F3F3E5",
      },
    },
  },
});
