<template>
  <div
    class="v-avatar"
    v-bind="useVuiBind(props, {
      defaultProps: { class: $attrs.class },
      pick: ['size', 'rounded', 'variant', 'color', 'aspect'],
    })"
  >
    <VTransitionFade>
      <VIcon v-if="icon || loading" v-bind="useVuiBindObject(props)" :key="icon" :class="{ 'scale-80': !!color }" />
      <component :is="src ? 'img' : 'span'" v-else v-bind="useVuiBindObject(props)">
        <slot>{{ text }}</slot>
      </component>
    </VTransitionFade>
  </div>
</template>

<script
  lang="ts"
  setup
>
import type { BaseIcon, BaseProps } from '#vui/types'
import { useVuiDefaults, useVuiBind, useVuiBindObject } from '#vui/composables'

export interface AvatarProps extends BaseProps {
  src?: string
  icon?: BaseIcon
  alt?: string
  text?: string
  loading?: boolean
}

const props = withDefaults(defineProps<AvatarProps>(), useVuiDefaults('Avatar'))

defineOptions({
  inheritAttrs: false,
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-avatar {
      @apply inline-flex items-center justify-center overflow-hidden;

      &[data-ui~='size:xs'] {
        @apply h-6 w-6;
      }

      &[data-ui~='size:sm'] {
        @apply h-8 w-8;
      }

      &[data-ui~='size:md'] {
        @apply h-10 w-10;
      }

      &[data-ui~='size:lg'] {
        @apply h-14 w-14;
      }

      &[data-ui~='size:xl'] {
        @apply h-18 w-18;
      }

      &[data-ui~='size:2xl'] {
        @apply h-24 w-24;
      }

      img{
        @apply object-center object-cover w-full h-full ;
      }
    }
  }
</style>
