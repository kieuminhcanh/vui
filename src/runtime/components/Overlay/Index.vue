<template>
  <Teleport to="body">
    <Transition
      :duration="duration"
      appear
      leave-active-class="animate-fade-out"
      mode="out-in"
      :style="{
        '--tw-duration': `${duration}ms`,
        'animation-duration': `${duration}ms`,
      }"
    >
      <div
        v-if="modelValue"
        class="overlay"
        :style="{
          zIndex: zIndex,
        }"
        @click="modelValue = false"
      >
        <Transition
          :duration="duration"
          appear
          enter-active-class="animate-slide-in-left"
          :style="{
            '--tw-duration': `${duration}ms`,
            'animation-duration': `${duration}ms`,
          }"
        >
          <div v-show="modelValue" class="h-full w-40 bg-amber-300">
            <div class="h-50 bg-blue-200" />
            <slot />
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script lang="ts" setup>
export type Animation = 'fade-in' | 'fade-out' | 'slide-left' | 'slide-right'

export interface OverlayProps {
  zIndex?: number
  animation?: Animation
  duration?: number
}

withDefaults(defineProps<OverlayProps>(), {
  zIndex: 50,
  animation: 'fade-in',
  duration: 300,
})

const modelValue = defineModel<boolean>({ default: true, type: Boolean })

// const animate = useCssVar(`--animate-${props.animation}`)
// const duration = useCssVar('--tw-duration', null, { initialValue: `${props.duration}ms` })
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .overlay {
      @apply fixed inset-0 bg-black/50 backdrop-blur-xs animate-fade-in;
    }
  }
</style>
