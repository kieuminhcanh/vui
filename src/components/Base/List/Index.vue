<template>
  <VBase class="v-list v-base-size" v-bind="useDataFilter(props, { omit: ['items', 'itemProps'] })">
    <template v-if="!$slots.default">
      <template v-for="item in items">
        <slot name="item" v-bind="typeof item === 'object' ? item : { text: item }">
          <VBaseListItem
            v-bind="
              useDataFilter(itemProps, {
                propsIf: [[typeof item === 'object', { ...(item as any) }, { text: item }]],
              })
            "
          />
        </slot>
      </template>
    </template>
    <template v-for="vnode in $slots.default?.()" v-else :key="vnode.key ?? undefined">
      <component
        :is="vnode"
        v-bind="
          useCompareVNodeName(vnode, 'ListItem') ? { ...vnode.props, ...itemProps } : undefined
        "
      />
    </template>
  </VBase>
</template>

<script lang="ts" setup>
import type { BaseDivider, BaseProps, ListItem, ListItemProps } from "#vui/types";
import { useDataFilter, useCompareVNodeName } from "#vui/composables";

export interface ListProps extends BaseProps {
  itemProps?: ListItemProps;
  divider?: BaseDivider;
  items?: Array<ListItem>;
}

defineOptions({ name: "List" });
const props = defineProps<ListProps>();
</script>

<style>
@reference "../../../styles/theme.css";

@layer base {
  .v-list {
    @apply flex flex-col capitalize;
  }
}
</style>
