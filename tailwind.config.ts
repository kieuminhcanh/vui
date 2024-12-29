import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'

export default <Partial<Config>>{
  safelist: [
    { pattern: /^w-/ }, // width
    { pattern: /^h-/ }, // height
    { pattern: /^m-/ }, // margin
    { pattern: /^mx-/ }, // margin-x
    { pattern: /^my-/ }, // margin-y
    { pattern: /^p-/ }, // padding
    { pattern: /^py-/ }, // padding-y
    { pattern: /^px-/ }, // padding-x
    { pattern: /^gap-/ }, // gap
    { pattern: /^rounded-/ }, // rounded
    { pattern: /^bg-(default|primary|secondary|success|info|warning|error)/ }, // default background colors
    { pattern: /^text-(default|primary|secondary|success|info|warning|error)/ }, // default text colors
    { pattern: /^border-(default|primary|secondary|success|info|warning|error)/ }, // default text colors
    { pattern: /^variant-/ }, // default text colors
    { pattern: /^color-/ }, // default text colors
  ],
  theme: {
    extend: {
      colors: {
        'default': colors.white,
        'default-surface': colors.black,
        'primary': colors.blue[500],
        'primary-surface': colors.white,
        'secondary': colors.slate[500],
        'secondary-surface': colors.white,
        'success': colors.green[500],
        'success-surface': colors.white,
        'info': colors.sky[500],
        'info-surface': colors.white,
        'warning': colors.yellow[500],
        'warning-surface': colors.white,
        'error': colors.red[500],
        'error-surface': colors.white,
      },
    },
  },
  content: [
    './src/runtime/components/**/*.{vue,js,jsx,mjs,ts,tsx}',
    '../src/runtime/components/**/*.{vue,js,jsx,mjs,ts,tsx}',
    './src/runtime/styles/**/*.{css,scss,sass,less,styl,stylus}',
    '../src/runtime/styles/**/*.{css,scss,sass,less,styl,stylus}',
  ],
}
