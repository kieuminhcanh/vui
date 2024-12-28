// @ts-check
import { createConfigForNuxt } from '@nuxt/eslint-config/flat'

// Run `npx @eslint/config-inspector` to inspect the resolved config interactively
export default createConfigForNuxt({
  features: {
    // Rules for module authors
    tooling: true,
    // Rules for formatting
    stylistic: true,

  },
  dirs: {
    src: [
      './playground',
      './src/runtime',
    ],
  },
})
  .append({
    rules: {
      'vue/multi-word-component-names': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      'vue/max-attributes-per-line': ['error', {
        singleline: {
          max: 3,
        },
        multiline: {
          max: 1,
        },
      }],
      'vue/block-lang': ['error',
        {
          script: {
            lang: 'ts',
          },
        },
      ],
    },
  })
  // .append({
  //   files: ['**/*.vue'],
  //   rules: {
  //     '@stylistic/script-indent': 'off',
  //     '@stylistic/indent': 'off',
  //     'indent': 'off',
  //     'vue/script-indent': ['off', 2, {
  //       baseIndent: 1,
  //       switchCase: 1,
  //       ignores: [],
  //     }],
  //   },
  // })
