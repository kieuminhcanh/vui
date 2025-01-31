// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

// Run `npx @eslint/config-inspector` to inspect the resolved config interactively
export default withNuxt({
  rules: {
  },
}).override('nuxt/vue/rules', {
  rules: {
    'vue/multi-word-component-names': 'off',
  },
}).override('nuxt/typescript/rules', {
  rules: {
    '@typescript-eslint/no-empty-object-type': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
  },
})
