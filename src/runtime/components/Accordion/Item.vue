<template>
  <div
    class="accordion-item group"
    :class="$attrs.class"
    v-bind="{ expanded: isExpand }"
  >
    <KButton
      v-if="$slots.header || title || subtitle"
      block
      class="accordion-item-header transition-all"
      effect="none"
      :variant="variant"
      :color="isExpand ? activeColor ?? color : color"
      :size="size"
      :icon="!isExpand ? 'i-material-symbols-light:add' : 'i-material-symbols-light:remove'"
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
      <div
        v-if="isExpand"
        rounded="none"
        :data-ui="`size-${size}`"
      >
        <slot>
          {{ text }}
        </slot>
      </div>
    </KTransitionCollapse>
  </div>
</template>

<script lang="ts" setup>
import type { Ref } from 'vue'
import { computed, inject } from 'vue'
import type { BaseColor, ButtonProps } from '#vui/types'

export interface AccordionItemProps extends ButtonProps {
  title?: string
  subtitle?: string
  text?: string
  opened?: boolean
  activeColor?: BaseColor
}

const { opened = false, size = 'md', variant = 'text' } = defineProps<AccordionItemProps>()

const items = inject('items') as Ref<boolean[]>
const add = inject('add') as (value: boolean) => number
const toggle = inject('toggle') as (index: number) => void
const index = add(opened)

const isExpand = computed(() => Boolean(items.value[index]))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .accordion {
      .accordion-item {
        & .accordion-item-header {
          @apply rounded-none group-first:rounded-t-(--accordion-item-rounded)! group-last:rounded-b-(--accordion-item-rounded);
        }

        &[expanded='true']  {
          & .accordion-item-header {
            @apply rounded-b-none!;
          }
        }
      }
    }
  }
</style>
