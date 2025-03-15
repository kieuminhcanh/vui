<template>
  <div class="v-list-item">
    <VBaseButton
      v-bind="useDataFilter(props, {
        propsIf: [
          [items.length > 0, { endButton: { icon: !state.open ? '$dropdown' : '$collapse' }, onClick: () => state.open = !state.open }],
        ],
        ...$attrs,
      })"
    >
      <template #start>
        <slot name="start" />
      </template>
      <div v-if="$slots.default" class="grow">
        <slot />
      </div>
      <template #end>
        <slot name="end" />
      </template>
    </VBaseButton>
    <VTransitionCollapse>
      <VList
        v-if="state.open"
        class="v-list-sub-items"
        v-bind="{ items }"
      >
        <slot name="items" />
      </VList>
    </VTransitionCollapse>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { BaseButtonProps, BaseIcon } from '#vui/types'
import { useDataFilter, useVuiDefaults } from '#vui/composables'

export type ListItem = {
  title?: string
  subtitle?: string
  text?: string
  icon?: BaseIcon
  endIcon?: BaseIcon
  avatar?: string
  endAvatar?: string
  items?: Array<ListItem>
} | string

export interface ListItemProps extends BaseButtonProps {
  expandIcon?: string
  collapseIcon?: string
  items?: Array<ListItem>
}

const defaultProps = withDefaults(defineProps<ListItemProps>(), useVuiDefaults('ListItem'))
const { items = [], size, ...props } = defaultProps

const state = reactive({
  open: false,
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer components {
    .v-list-item {
      @apply flex flex-col;
    }
  }
</style>
