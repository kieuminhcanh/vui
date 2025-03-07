// @ts-check
import oxlint from 'eslint-plugin-oxlint'
import withNuxt from './.nuxt/eslint.config.mjs'

// Run `npx @eslint/config-inspector` to inspect the resolved config interactively
export default withNuxt({
  ...oxlint.configs['flat/recommended']
}).override('nuxt/vue/rules', {
  rules: {
    'vue/multi-word-component-names': 'off',
    'vue/max-attributes-per-line': ['error', {
      singleline: {
        max: 1,
      },
      multiline: {
        max: 1,
      },
    }],
  },
}).override('nuxt/typescript/rules', {
  rules: {
    '@typescript-eslint/no-empty-object-type': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/ban-ts-comment': [
      'error', {
        'ts-expect-error': 'allow-with-description',
        'ts-nocheck': 'allow-with-description',
      },
    ],
  },
})
