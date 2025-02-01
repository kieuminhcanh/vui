<template>
  <div
    class="accordion-item"
    :class="$attrs.class"
    :data-expanded="isExpand"
  >
    <KButton
      v-if="$slots.header || title || subtitle"
      type="button"
      block
      class="justify-between"
      rounded="none"
      shadow="none"
      :variant="variant"
      effect="none"
      :size="size"
      :color="isExpand ? activeColor ?? color : color"
      :start-icon="!isExpand ? 'i-material-symbols-light:add' : 'i-material-symbols-light:remove'"
      :active="isExpand"
      @click="toggle(index)"
    >
      <slot name="header">
        <div class="grow justify-items-start">
          <h2 class="title">
            {{ title }}
          </h2>
          <span class="subtitle">
            {{ subtitle }}
          </span>
        </div>
      </slot>
    </KButton>

    <KTransitionCollapse>
      <KSheet
        v-if="isExpand"
        rounded="none"
        :size="size"
      >
        <slot>
          {{ content }}
        </slot>
      </KSheet>
    </KTransitionCollapse>
  </div>
</template>

<script lang="ts" setup>
import type { Ref } from 'vue'
import { computed, inject } from 'vue'
import type { BaseColor, SheetProps } from '#vui/types'

export interface ButtonProps extends Partial<Pick<SheetProps, 'color' | 'size' | 'width' | 'height' | 'variant' | 'rounded'>> {
  title?: string
  subtitle?: string
  content?: string
  opened?: boolean
  activeColor?: BaseColor
}

const { opened = false, size = 'md', variant = 'text' } = defineProps<ButtonProps>()

defineOptions({
  inheritAttrs: false,
})

const items = inject('items') as Ref<boolean[]>
const add = inject('add') as (value: boolean) => number
const toggle = inject('toggle') as (index: number) => void
const index = add(opened)

const isExpand = computed(() => Boolean(items.value[index]))
</script>

<style>
  @reference "../../styles/main.css";

  @layer base {
    .accordion {
      .accordion-item {

        &:first-child {
          :first-child {
            @apply rounded-t-xl;
          }
        }

        &:last-child {
          &[data-expanded='true'] {
            :last-child {
              @apply rounded-b-xl;
            }
          }

          &:not([data-expanded='true']) {
            :first-child {
              @apply rounded-b-xl;
            }
          }
        }

      }
    }
  }
</style>
