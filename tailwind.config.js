const plugin = require('tailwindcss/plugin')
const theme = require('tailwindcss/theme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/runtime/components/**/*.{vue,js,jsx,mjs,ts,tsx}',
    '../src/runtime/components/**/*.{vue,js,jsx,mjs,ts,tsx}',
    './playground/pages/**/*.{vue,js,jsx,mjs,ts,tsx}',
    '../playground/pages/**/*.{vue,js,jsx,mjs,ts,tsx}',
    './docs/components/**/*.{vue,js,jsx,mjs,ts,tsx}',
    '../docs/components/**/*.{vue,js,jsx,mjs,ts,tsx}',
    './src/runtime/styles/**/*.{css,scss,sass,less,styl,stylus}',
    '../src/runtime/styles/**/*.{css,scss,sass,less,styl,stylus}',
    './**/*.{vue}',
  ],
  theme: {
    extend: {},
  },
  plugins: [
    plugin(function ({ matchUtilities }) {
      matchUtilities(
        {
          rounded: value => ({
            borderRadius: value,
          }),
        },
        {
          values: {
            none: 'none',
            xl: 'xl',
          },
        },
      )
    }),

  ],
}
