<template>
  <div
    class="v-avatar v-icon-size"
    :data-ui="useDataUi(props, { pick: ['size', 'rounded', 'variant', 'color'] })"
  >
    <VTransitionFade>
      <VIcon v-if="props.loading" :defaults="{ loading: props.loading, iconLoading: props.iconLoading }" />
      <img v-else-if="props.src" :src="props.src" :alt="props.alt">
      <VIcon v-else-if="props.icon" :defaults="{ icon: props.icon, size: props.size }" />
      <span v-else>{{ props.text }}</span>
    </VTransitionFade>
  </div>
</template>

<script lang="ts" setup>
import type { BaseIcon, IconProps, BaseProps } from '#vui/types'
import { useDataUi, useVuiDefaults } from '#vui/composables'

export interface AvatarProps extends BaseProps {
  src?: string
  icon?: BaseIcon
  alt?: string
  text?: string
  loading?: boolean
  iconLoading?: BaseIcon
  iconProps?: IconProps
  defaults?: AvatarProps
}

const defaultsProps = withDefaults(defineProps<AvatarProps>(), useVuiDefaults('Avatar'))
const props = defaultsProps.defaults || defaultsProps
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
