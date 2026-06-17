import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import pxToViewport from 'postcss-px-to-viewport-8-plugin'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],

  css: {
    postcss: {
      plugins: [
        pxToViewport({
          viewportWidth: 375, // 设计稿宽度（375 稿）；若用 750 稿改成 750
          unitToConvert: 'px',
          viewportUnit: 'vw',
          // 布局尺寸全部转 vw 等比缩放，但字体保持固定 px 保证可读性
          propList: ['*', '!font-size'],
          selectorBlackList: ['ignore-'], // 类名含 ignore- 的元素不转换
          minPixelValue: 1, // 小于 1px 不转换（如 1px 边框）
          mediaQuery: false,
          exclude: [/node_modules/], // 三方库（如组件库自带适配）不转换
        }),
      ],
    },
  },

  server: {
    port: 8018,
  },
})
