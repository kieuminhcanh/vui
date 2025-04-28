<template>
  <div class="v-avatar v-icon-size" :data-ui="useDataUi(props, { pick: ['size', 'rounded', 'variant', 'color'] })">
    <VBaseTransitionFade>
      <VBaseIcon v-if="loading" v-bind="{ loading, iconLoading, size }" />
      <img v-else-if="src" v-bind="{ src, alt }">
      <VBaseIcon v-else-if="icon" v-bind="{ icon, size }" />
      <span v-else>{{ text }}</span>
    </VBaseTransitionFade>
  </div>
</template>

<script lang="ts" setup>
import type { BaseIcon, IconProps, BaseProps } from '#vui/types'
import { useDataUi } from '#vui/composables'

export interface AvatarProps extends BaseProps {
  src?: string
  icon?: false | BaseIcon
  alt?: string
  text?: false | string
  loading?: boolean
  iconLoading?: false | BaseIcon
  iconProps?: false | IconProps
}

const props = defineProps<AvatarProps>()
</script>

<style>
  @reference "../../../styles/index.css";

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
