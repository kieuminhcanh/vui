<template>
  <div
    class="v-avatar"
    :data-ui="useDataUi<BaseAvatarProps>({
      size,
      rounded,
      variant,
      color,
    })"
  >
    <VTransitionFade>
      <VBaseIcon
        v-if="icon || loading"
        v-bind="useDataFilter({ ...iconProps, size, color, loading, icon })"
        :key="icon"
        :class="{ 'scale-80': !!color }"
      />
      <component
        :is="src ? 'img' : 'span'"
        v-else
        v-bind="useDataFilter({
          src,
          alt,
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

defineProps<BaseAvatarProps>()
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-avatar {
      @apply inline-flex items-center justify-center overflow-hidden;

      &[data-ui~='size:none'] {

        &:has(img) {
          @apply h-1/2 aspect-square;
        }
      }

      &[data-ui~='size:xs'] {
        @apply min-h-6 min-w-6;
      }

      &[data-ui~='size:sm'] {
        @apply min-h-8 min-w-8;

      }

      &[data-ui~='size:md'] {
        @apply min-h-10 min-w-10;

        svg {
          @apply -mb-0.5;
        }
      }

      &[data-ui~='size:lg'] {
        @apply min-h-14 min-w-14;

        svg {
          @apply -mb-0.5;
        }
      }

      &[data-ui~='size:xl'] {
        @apply min-h-18 min-w-18;

        svg {
          @apply -mb-1;
        }
      }

      &[data-ui~='size:2xl'] {
        @apply min-h-24 min-w-24;

        svg {
          @apply -mb-1.5;
        }
      }

      img {
        @apply object-center object-cover w-full h-full;
      }
    }
  }
</style>
