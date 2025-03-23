<template>
  <VBase class="v-list v-base-size" v-bind="useDataFilter(props, { omit: ['items', 'itemProps'] })">
    <template v-if="!$slots.default">
      <template v-for="item in items">
        <slot name="item" v-bind="(typeof item === 'object' ? item : { text: item }) ">
          <VListItem
            :defaults="useDataFilter(itemProps, { propsIf: [
              [typeof item === 'object', item, { text: item }],
            ] })"
          />
        </slot>
      </template>
    </template>
    <template v-for="(vnode, index) in $slots.default?.()" v-else :key="index">
      <component :is="vnode" v-bind="useCompareVNodeName(vnode, 'ListItem') ? { ...vnode.props, ...itemProps } : undefined" />
    </template>
  </VBase>
</template>

<script lang="ts" setup>
import type { BaseDivider, BaseProps, ListItem, ListItemProps } from '#vui/types'
import { useDataFilter, useCompareVNodeName, useVuiDefaults } from '#vui/composables'

export interface ListProps extends BaseProps {
  itemProps?: ListItemProps
  divider?: BaseDivider
  items?: Array<ListItem>
  defaults?: ListProps
}

defineOptions({ name: 'List' })
const props = withDefaults(defineProps<ListProps>(), useVuiDefaults('List'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-list {
      @apply flex flex-col;
    }
  }
</style>
