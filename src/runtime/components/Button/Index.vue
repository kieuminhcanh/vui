<template>
  <component
    :is="to || href ? Link : 'button'"
    class="v-button"
    :type="type"
    v-bind="useVuiBind(props, {
      defaultProps: events,
      ifProps: [
        [active, { color: activeColor || color }],
      ],
      inheritPropName: 'buttonProps',
      emit,
    })"
    :class="{ 'cursor-pointer': hasEvents }"
  >
    <slot name="start">
      <VAvatar
        v-if="startIcon || avatar || icon || loading"
        v-bind="useVuiBindObject(iconProps, {
          defaultProps: {
            loading,
            iconLoading,
            src: startAvatar || avatar,
            icon: startIcon || icon,
          },
        })"
        :size="!text && !$slots.default ? size : 'none'"
        :class="{ '-mb-0.5': !startAvatar && !avatar }"
      />
    </slot>
    <slot>
      <VBaseContent v-bind="{ title, subtitle, text }" />
    </slot>
    <slot name="end">
      <VAvatar
        v-if="endIcon || endAvatar"
        v-bind="useVuiBindObject(iconProps, {
          defaultProps: {
            size,
            src: endAvatar,
            icon: endIcon,
          },
        })

        "
      />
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

  return Object.entries({ ...attrs, ...props }).some(([key, value]) => key.match(/^on[A-Z]/) && value)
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
      @apply inline-flex items-center select-none;

      &[data-ui~='size:none'] {
        @apply text-inherit;
      }

      &[data-ui~='size:xs'] {
        @apply h-6 text-xs px-2 gap-1;

        .v-avatar{
          height: var(--text-xs);
        }
      }

      &[data-ui~='size:sm'] {
        @apply h-8 text-sm px-3 gap-1;
      }

      &[data-ui~='size:md'] {
        @apply h-10 text-md px-4 gap-1.5;
      }

      &[data-ui~='size:lg'] {
        @apply h-12 text-lg px-5 gap-1.5;
      }

      &[data-ui~='size:xl'] {
        @apply h-14 text-xl px-6 gap-2;
      }

      &[data-ui~='size:2xl'] {
        @apply h-16 text-2xl px-7 gap-2;

        .v-avatar{
          height: var(--text-2xl);
        }
      }

    }
  }
</style>
