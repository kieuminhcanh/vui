<template>
  <div class="v-image">
    <img
      :ref="onChange"
      :class="{ 'opacity-0 transition-opacity duration-300': !state.complete }"
      class="object-cover"
      v-bind="mergeProps(props, $attrs)"

      @load="state.complete = true"
      @error="state.error = true"
    >
    <VBaseAvatar
      v-if="!state.complete"
      v-bind="useVuiBindObject(iconLoadingProps)"
      loading
    />
  </div>
</template>

<script lang="ts" setup>
import { reactive, mergeProps } from 'vue'
import type { AvatarProps } from '#vui/types'
import { useVuiBindObject } from '#vui/composables'

export interface ImageProps {
  src?: string
  alt?: string
  iconLoadingProps?: AvatarProps
  size?: AvatarProps['size']
}

defineOptions({
  inheritAttrs: false,
})

const { iconLoadingProps, ...props } = defineProps<ImageProps>()

const state = reactive({
  complete: false,
  error: false,
})

function onChange(el: any) {
  state.complete = (el as HTMLImageElement)?.complete
  state.error = false
}
</script>

<style>
  @reference "../../../styles/theme.css";

  @layer base {
    .v-image {
      @apply grid relative;

      >img {
        @apply w-full object-contain;
      }

      >.v-avatar {
        @apply absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center;
      }

      >* {
        grid-area: 1/-1;
      }
    }
  }
</style>
