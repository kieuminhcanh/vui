<template>
  <div
    class="v-avatar"
    :data-ui="useDataUi({
      size,
      rounded,
      variant,
      color,
    })"
  >
    <VTransitionFade>
      <component
        :is="tag"
        v-bind="useDataFilter(props, {
          propsIf: [
            [tag === 'img', { src, alt }, { icon, size }],
          ],
        })"
      >
        <slot>{{ text }}</slot>
      </component>
    </VTransitionFade>
  </div>
</template>

<script
  lang="ts"
  setup
>
import { computed } from 'vue'
import Icon from './Icon.vue'
import type { BaseIcon, BaseIconProps, BaseProps } from '#vui/types'
import { useDataFilter, useDataUi } from '#vui/composables'

export interface BaseAvatarProps extends BaseProps {
  src?: string
  icon?: BaseIcon
  alt?: string
  text?: string
  loading?: boolean
  iconLoading?: BaseIcon
  iconProps?: BaseIconProps
}

const { src, icon, alt, text, size, rounded, variant, color, ...props } = defineProps<BaseAvatarProps>()
const tag = computed(() => {
  if (props.loading) {
    return Icon
  }
  if (src) {
    return 'img'
  }
  if (icon) {
    return Icon
  }
  return 'span'
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-avatar {
      @apply inline-flex items-center justify-center overflow-hidden;

      img {
        @apply object-center object-cover w-full h-full aspect-square;
      }

      &:not([data-ui*='size:']) {

        &:has(img) {
          @apply h-1/2;
        }
      }

      &[data-ui~='size:xs'] {
        @apply h-6 w-6 min-h-6 min-w-6;
      }

      &[data-ui~='size:sm'] {
        @apply h-8 w-8 min-h-8 min-w-8;

      }

      &[data-ui~='size:md'] {
        @apply h-10 w-10 min-h-10 min-w-10;

        svg {
          @apply -mb-0.5;
        }
      }

      &[data-ui~='size:lg'] {
        @apply h-14 w-14 min-h-14 min-w-14;

        svg {
          @apply -mb-0.5;
        }
      }

      &[data-ui~='size:xl'] {
        @apply h-18 w-18 min-h-18 min-w-18;

        svg {
          @apply -mb-1;
        }
      }

      &[data-ui~='size:2xl'] {
        @apply h-24 w-24 min-h-24 min-w-24;

        svg {
          @apply -mb-1.5;
        }
      }

    }
  }
</style>
