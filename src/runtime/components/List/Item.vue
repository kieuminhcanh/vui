<template>
  <div class="v-list-item">
    <VBaseItem
      v-bind="useDataFilter(props, {
        propsIf: [
          [items?.length, { endButton: { icon: !state.open ? '$dropdown' : '$collapse' }, onClick: () => state.open = !state.open }],
        ],
        ...$attrs,
      })"
    >
      <template v-if="$slots.start" #start>
        <slot name="start" />
      </template>
      <div v-if="$slots.default" class="grow">
        <slot />
      </div>
      <template v-if="$slots.end" #end>
        <slot name="end" />
      </template>
    </VBaseItem>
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
import { reactive, watch } from 'vue'
import type { BaseItemProps, BaseIcon } from '#vui/types'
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

export interface ListItemProps extends BaseItemProps {
  expandIcon?: string
  collapseIcon?: string
  items?: Array<ListItem>
  defaults?: ListItemProps
}

defineOptions({ name: 'ListItem' })

const defaultsProps = withDefaults(defineProps<ListItemProps>(), useVuiDefaults('ListItem'))
const props = defaultsProps.defaults || defaultsProps
watch(() => props, (value) => {
  console.log('Props changed:', value)
})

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
