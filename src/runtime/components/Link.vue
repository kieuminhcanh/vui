<template>
  <component
    :is="tag"
    v-bind="bind"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
import type { RouteLocationRaw, RouterLinkProps } from 'vue-router'

const { to, href } = defineProps<Partial<RouterLinkProps & {
  to: string | RouteLocationRaw
  href: string
}>>()

const tag = to?.toString().includes('://') ? 'a' : 'router-link'
const bind = tag === 'a' ? { href: href || to } : { to }
</script>

<style lang="scss">

</style>
