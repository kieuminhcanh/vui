<template>
  <div
    class="v-avatar v-icon-size"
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

    }
  }
</style>
