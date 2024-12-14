import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'

export default <Partial<Config>>{
  safelist: [{
    pattern: /^rounded-/,
  }],
  theme: {
    extend: {
      colors: {
        primary: colors.blue,
        secondary: colors.slate,
        success: colors.green,
        danger: colors.red,
        warning: colors.yellow,
        info: colors.sky,
      },
    },
  },
  content: [
    './src/runtime/components/**/*.{vue,js,jsx,mjs,ts,tsx}',
    '../src/runtime/components/**/*.{vue,js,jsx,mjs,ts,tsx}',
  ],
}
