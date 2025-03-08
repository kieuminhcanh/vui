<template>
  <component
    :is="isExternal ? 'a' : 'router-link'"
    v-bind="$props"
  >
    <slot />
  </component>
</template>

<script
  setup
  lang="ts"
>
import { computed } from 'vue'

export interface LinkProps {
  to?: any
  href?: string
  // type?: ButtonHTMLAttributes['type']
  // disabled?: boolean
  // active?: boolean
  // exact?: boolean
  // exactQuery?: boolean | 'partial'
  // exactHash?: boolean
  // inactiveClass?: string
  // custom?: boolean
}

const props = withDefaults(defineProps<LinkProps>(), {
  to: '',
})

const isExternal = computed(() => props.href || (typeof props.to === 'string' && props.to.startsWith('http')))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    a {
      @apply cursor-pointer;
    }

    .router-link-active {
      @apply bg-current/10;
    }
  }
</style>
