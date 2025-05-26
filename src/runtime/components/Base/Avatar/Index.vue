<template>
  <VBase class="v-avatar" v-bind="props">
    <VBaseTransitionFade>
      <VBaseIcon v-if="loading" v-bind="{ loading, iconLoading, size }" />
      <img v-else-if="src" v-bind="{ src, alt }">
      <VBaseIcon v-else-if="icon" v-bind="{ icon, size }" />
      <span v-else>{{ text }}</span>
    </VBaseTransitionFade>
  </VBase>
</template>

<script lang="ts" setup>
import type { BaseIcon, IconProps, BaseProps } from '#vui/types'

export interface AvatarProps extends BaseProps {
  src?: string
  icon?: BaseIcon
  alt?: string
  text?: string
  loading?: boolean
  iconLoading?: BaseIcon
  iconProps?: IconProps
}

const props = withDefaults(defineProps<AvatarProps>(), {
  rounded: 'full',
})
</script>

<style>
  @reference "../../../styles/theme.css";

  @layer base {
    .v-avatar, v-button-icon {
      @apply inline-flex items-center justify-center overflow-hidden;

      img {
        @apply object-center object-cover w-full h-full aspect-square;
      }
    }
  }
</style>
