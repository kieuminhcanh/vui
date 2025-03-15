<template>
  <VBase class="v-list v-base-size" v-bind="props">
    <slot>
      <VListItem
        v-for="(item, index) in items"
        :key="index"
        v-bind="useDataFilter({}, {
          propsIf: [
            [typeof item === 'string', { text: item }],
            [typeof item === 'object', item],
          ],
        })"
      />
    </slot>
  </VBase>
</template>

<script lang="ts" setup>
import type { BaseDivider, BaseProps, ListItem, ListItemProps } from '#vui/types'
import { useVuiDefaults } from '#vui/composables'

export interface ListProps extends BaseProps {
  itemProps?: ListItemProps
  divider?: BaseDivider
  items?: Array<ListItem>
}

const propsWithDefaults = withDefaults(defineProps<ListProps>(), useVuiDefaults('List'))
const { items = [], ...props } = propsWithDefaults
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-list {
      @apply flex flex-col;
    }
  }
</style>
