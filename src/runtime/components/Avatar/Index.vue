<template>
  <div
    class="v-avatar"
    v-bind="useVuiBind(props, { pick: ['size', 'rounded', 'variant', 'color'] })"
    :class="{
      'p-1': variant !== 'none' && !src,
    }"
    :style="{
      '--icon-size': `calc(var(--text-${size}) * 1.2)`,
    }"
  >
    <VTransitionFade>
      <VIcon
        v-if="icon || loading"
        v-bind="useVuiBindObject(props, { pick: ['icon', 'loading', 'iconLoading', 'mode', 'flip', 'rotate', 'inline', 'iconLoading'] })"
        :key="icon"
        height="none"
        class="animate-spin"
      />
      <component
        :is="src ? 'img' : 'span'"
        v-else
        v-bind="useVuiBindObject(props)"
      >
        <slot>{{ text }}</slot>
      </component>
    </VTransitionFade>
  </div>
</template>

<script lang="ts" setup>
import type { BaseIcon, BaseProps, IconProps } from '#vui/types'
import { useVuiDefaults, useVuiBind, useVuiBindObject } from '#vui/composables'

export interface AvatarProps extends BaseProps, Omit<IconProps, 'color' | 'height' | 'width'> {
  src?: string
  icon?: BaseIcon
  alt?: string
  text?: string
}

const props = withDefaults(defineProps<AvatarProps>(), useVuiDefaults('Avatar'))

// defineOptions({
//   inheritAttrs: false,
// })
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-avatar {
      @apply p-0 aspect-square inline-flex items-center justify-center overflow-hidden h-(--icon-size) w-(--icon-size);
      --text-md: var(--text-base);

      &[ui-variant]:not([data-ui~="variant:text"]) {
        svg {
          /* @apply m-0.5; */
        }
      }

      img {
        @apply object-cover;
      }

      span {
        @apply bg-amber-300
      }

      &[ui-variant]:not([data-ui~="variant:none"]) {

        &[data-ui~="size:xs"] {
          @apply w-6 h-6;

        }

        &[data-ui~="size:sm"] {
          @apply w-8 h-8;

        }

        &[data-ui~="size:md"] {
          @apply w-10 h-10;

        }

        &[data-ui~="size:lg"] {
          @apply w-14 h-14;

        }

        &[data-ui~="size:xl"] {
          @apply w-18 h-18;

        }

        &[data-ui~="size:2xl"] {
          @apply w-22 h-22;

        }
      }
    }
  }
</style>
