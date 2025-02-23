<template>
  <div
    :id="id"
    class="v-carousel"
    @mouseenter="pause"
    @mouseleave="resume"
  >
    <div class="v-carousel-items">
      <template v-for="(item, index) in carouselItems" :key="`${id}-${index}`">
        <VCarouselItem
          v-bind="item"
          :class="{ hidden: modelValue !== index }"
        />
      </template>
    </div>
    <VButton
      v-if="!hideArrows"
      class="v-carousel-control prev text-white"
      icon="$prev"
      @click="!modelValue ? modelValue = carouselItems.length - 1 : modelValue--"
    />
    <VButton
      v-if="!hideArrows"
      class="v-carousel-control next text-white"
      icon="$next"
      @click="modelValue < carouselItems.length - 1 ? modelValue++ : modelValue = 0"
    />

    <ol v-if="!hideDots" class="carousel-dots space-x-2">
      <template v-for="(_, index) in carouselItems" :key="index">
        <VButton
          size="xs"
          aspect="square"
          variant="outlined"
          rounded="full"
          class="bg-gray-100 opacity-70"
          :class="{ 'bg-gray-900': modelValue === index }"
          @click="modelValue = index"
        />
      </template>
    </ol>
  </div>
</template>

<script lang="ts" setup>
import { useIntervalFn } from '@vueuse/core'
import { useId, computed } from 'vue'
import { useVuiDefaults, useVuiSlotChildren } from '#vui/composables'

export interface CarouselProps {
  items?: Array<{ src: string }>
  duration?: number
  hideDots?: boolean
  hideArrows?: boolean
}
const props = withDefaults(defineProps<CarouselProps>(), useVuiDefaults('Carousel'))

const modelValue = defineModel({ default: 0, type: Number })

const children = useVuiSlotChildren()
const id = useId()

const carouselItems = computed(() => props.items || children.map(child => child.props))

const { pause, resume } = useIntervalFn(() => {
  if (modelValue.value < carouselItems.value.length - 1) {
    modelValue.value++
  }
  else {
    modelValue.value = 0
  }
}, 3000)
</script>

<style>
  @reference "../../styles/index.css";

  .v-carousel {
    @apply grid place-items-center place-content-center overflow-hidden;

    grid-template: "carousel" 1fr;

    >* {
      grid-area: carousel;
    }

    .carousel-control.v-prev {
      @apply ml-4;
      place-self: center left;
    }

    .carousel-control.v-next {
      @apply mr-4;
      place-self: center right;
    }

    .v-carousel-dots {
      @apply mb-4;

      place-self: end center;
    }

  }
</style>
