<template>
  <component :is="to || href ? Link : 'button'" class="v-button" :type="type" v-bind="useVuiBind(props, {
    defaultProps: events,
    ifProps: [
      [active, { color: activeColor || color }],
    ],
    inheritPropName: 'buttonProps',
    emit,
  })" :class="{ 'cursor-pointer': hasEvents }">
    <slot name="start">
      <VAvatar v-if="startIcon || avatar || icon || loading" v-bind="useVuiBindObject(iconProps, {
        defaultProps: {
          loading,
          iconLoading,
          size,
          src: startAvatar || avatar,
          icon: startIcon || icon,
        },
      })" />
    </slot>
    <slot>
      <VBaseContent v-bind="{ title, subtitle, text }" />
    </slot>
    <slot name="end">
      <VAvatar v-if="endIcon || endAvatar" v-bind="useVuiBindObject(iconProps, {
        defaultProps: {
          size,
          src: endAvatar,
          icon: endIcon,
        },
      })

        " />
    </slot>
  </component>
</template>

<script
  lang="ts"
  setup
>
import Link from '#vui/components/Link/Index.vue'
import type { BaseBoolean, BaseContentProps, BaseIcon, BaseProps, BaseEffect, LinkProps, BaseColor, AvatarProps } from '#vui/types'
import { useVuiBind, useVuiBindObject, useVuiDefaults } from '#vui/composables'

defineOptions({
  name: 'VButton',
})
const emit = defineEmits(['focus', 'blur'])

export interface ButtonProps extends BaseProps, LinkProps, BaseContentProps {
  icon?: BaseIcon
  startIcon?: BaseIcon
  avatar?: string
  startAvatar?: string
  endIcon?: BaseIcon
  endAvatar?: string
  block?: BaseBoolean
  effect?: BaseEffect
  active?: boolean
  iconLoading?: BaseIcon
  activeColor?: BaseColor
  iconProps?: AvatarProps
  onClick?: ((event: MouseEvent) => unknown | Promise<unknown>) | Array<((event: MouseEvent) => unknown | Promise<unknown>)>
}



const props = withDefaults(defineProps<ButtonProps>(), useVuiDefaults('Button'))
const attrs = useAttrs()
const loading = defineModel<boolean>('loading')

const hasEvents = computed(() => {
  if (props.to || props.href) {
    return true
  }
  
  return Object.entries({ ...attrs, ...props }).some(([key,value]) => key.match(/^on[A-Z]/) && value)
})

const type = !props.to ? 'button' : undefined

const events = {
  onClick: async (event: MouseEvent) => {
    const callbacks = Array.isArray(props.onClick) ? props.onClick : [props.onClick]

    try {
      loading.value = true
      await Promise.all(callbacks.map(fn => fn?.(event)))
    }
    finally {
      loading.value = false
    }
  },
}
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-button {
      @apply rounded-sm inline-flex items-center space-x-1 select-none;

      &[data-ui~='size:xs'] {
        @apply text-xs;
      }

      &[data-ui~='size:sm'] {
        @apply text-sm;
      }

      &[data-ui~='size:md'] {
        @apply text-base;
      }

      &[data-ui~='size:lg'] {
        @apply text-lg;
      }

      &[data-ui~='size:xl'] {
        @apply text-xl;
      }

      &[data-ui~='size:2xl'] {
        @apply text-2xl;
      }
    }
  }
</style>
