<template>
  <div
    class="v-accordion-item group"
    v-bind="useVuiBind(props, {
      omit: ['size'],
    })"
    :expanded="isExpand"
  >
    <VButton
      v-if="$slots.header || title || subtitle"
      width="full"
      class="v-accordion-item-header transition-all border-b-0"
      v-bind="useVuiBindObject(headerProps, {
        defaultProps: { size, color },
        ifProps: [
          [variant!== 'outlined', { variant }],
        ],
      })"
      :end-icon="!isExpand ? expandIcon : collapseIcon"
      :active="isExpand"
      :style="{ '--icon-size': `calc(var(--text-${size}) * 1.5)` }"

      @click="toggle(index)"
    >
      <slot name="header">
        <VBaseContent class="grow text-start" v-bind="{ title, subtitle }" />
      </slot>
    </VButton>

    <VTransitionCollapse>
      <VSheet
        v-if="isExpand"
        v-bind="useVuiBindObject(contentProps, {
          defaultProps: { color, size },
          ifProps: [
            [variant!== 'outlined', { variant }],
          ] })"
        class="border-t-0"
      >
        <slot>
          {{ text }}
        </slot>
      </VSheet>
    </VTransitionCollapse>
  </div>
</template>

<script lang="ts" setup>
import type { Ref } from 'vue'
import { computed, inject } from 'vue'
import type { ButtonProps, BaseContentProps, BaseIcon, SheetProps } from '#vui/types'
import { useVuiDefaults, useVuiBind } from '#vui/composables'

export interface AccordionsItemProps extends ButtonProps, BaseContentProps {
  opened?: boolean
  expandIcon?: BaseIcon
  collapseIcon?: BaseIcon
  headerProps?: ButtonProps
  contentProps?: SheetProps
}

const props = withDefaults(defineProps<AccordionsItemProps>(), useVuiDefaults('AccordionsItem'))

const items = inject('items') as Ref<boolean[]>
const add = inject('add') as (value: boolean) => number
const toggle = inject('toggle') as (index: number) => void
const index = add(props.opened)

const isExpand = computed(() => Boolean(items.value[index]))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-accordion {
      .v-accordion-item {
        @apply flex flex-col;

        .v-accordion-item-header {
          @apply rounded-none group-first:rounded-t-(--accordion-rounded)! group-last:rounded-b-(--accordion-rounded)!;
        }

        &[expanded='true'] {
          & .v-accordion-item-header {
            @apply rounded-b-none!;
          }
        }
      }
    }
  }
</style>
