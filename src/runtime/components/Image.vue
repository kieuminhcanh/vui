<template>
  <div class="image">
    <img
      :ref="onChange"
      :src="src"
      :alt="alt"
      :class="{ 'opacity-0 transition-opacity duration-300': !state.complete }"
      @load="state.complete = true"
      @error="state.error = true"
    >
    <VAvatar
      v-if="!state.complete"
      v-bind="useVuiBindObject(iconLoadingProps)"
      loading
    />
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { AvatarProps } from '#vui/types'
import { useVuiBindObject, useVuiComponentDefaults } from '#vui/composables'

export interface ImageProps {
  src?: string
  alt?: string
  iconLoadingProps?: AvatarProps
}

withDefaults(defineProps<ImageProps>(), useVuiComponentDefaults('Image'))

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
  @reference '../styles/index.css';

  @layer base {
    .image {
      @apply grid relative;

      >img {
        @apply w-full h-auto;
      }

      >.avatar {
        @apply absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center;
      }

      >* {
        grid-area: 1/-1;
      }
    }
  }
</style>
