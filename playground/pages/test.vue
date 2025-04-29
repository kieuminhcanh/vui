<template>
  <div class="h-screen w-screen">
    <div class="container mx-auto">
      <div class="flex items-center space-x-4">
        <VBaseIcon icon="$checkboxOff" />
        <VBaseIcon icon="$clear" />
        <VIcon icon="$clear" />
        <VAvatar icon="$clear" />
        <VButton icon="$clear" text="Clear" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const keys = [
  'effect',
  'active',
  'iconLoading',
  'activeColor',
  'loading',
  'onClick',
  'userSelect',
  'icon',
  'avatar',
  'button',
  'endIcon',
  'endAvatar',
  'endButton',
  'avatarProps',
  'contentProps',
  'tag',
  'variant',
  'rounded',
  'size',
  'color',
  'shadow',
  'inert',
  'disabled',
  'text',
  'textAlign',
  'exact',
  'to',
  'href',
  'external',
  'target',
  'rel',
  'noRel',
  'prefetchedClass',
  'prefetch',
  'prefetchOn',
  'noPrefetch',
  'custom',
  'activeClass',
  'exactActiveClass',
  'ariaCurrentValue',
  'viewTransition',
  'replace',
]

const defaults = {
  size: 'md',
  rounded: 'sm',
  shadow: 'lg',
  variant: 'solid',
  color: 'primary',
  userSelect: 'none',
  avatarProps: {
    rounded: 'full',
  },
}

const props = {
  icon: '$clear',
  text: 'Clear',
  active: false,
  loading: false,
  inert: false,
  disabled: false,
  exact: false,
  external: false,
  noRel: false,
  prefetch: false,
  noPrefetch: false,
  custom: false,
  viewTransition: false,
  replace: false,
  userSelect: 'none',
  avatarProps: {
    rounded: 'full',
  },
  variant: 'solid',
  rounded: 'sm',
  size: 'md',
  color: 'primary',
  shadow: 'lg',
}

const result = mergePropsByKeys(keys, props, defaults)
console.log(result)
</script>
