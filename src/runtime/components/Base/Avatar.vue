<template>
  <div
    class="v-avatar"
    :data-ui="useDataUi<BaseAvatarProps>({
      size,
      rounded,
      variant,
      color,
    })"
    v-bind="$attrs"
  >
    <VTransitionFade>
      <VBaseIcon
        v-if="icon || loading"
        v-bind="{ ...iconProps, size, color, loading, icon }"
        :key="icon"
        :class="{ 'scale-80': !!color }"
      />
      <component
        :is="src ? 'img' : 'span'"
        v-else
        v-bind="{
          src,
          alt,
        }"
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
import { useDataUi } from '#vui/composables'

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

defineOptions({
  inheritAttrs: false,
})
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
        @apply h-6 w-6;
      }

      &[data-ui~='size:sm'] {
        @apply h-8 w-8;

      }

      &[data-ui~='size:md'] {
        @apply h-10 w-10;

        svg {
          @apply -mb-0.5;
        }
      }

      &[data-ui~='size:lg'] {
        @apply h-14 w-14;

        svg {
          @apply -mb-0.5;
        }
      }

      &[data-ui~='size:xl'] {
        @apply h-18 w-18;

        svg {
          @apply -mb-1;
        }
      }

      &[data-ui~='size:2xl'] {
        @apply h-24 w-24;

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
