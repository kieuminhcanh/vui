<template>
  <div class="v-list-item">
    <VBaseItem
      class="v-base-size"
      v-bind="
        useDataFilter(props, {
          propsIf: [
            [
              items?.length,
              {
                endButton: { icon: !state.open ? '$dropdown' : '$collapse' },
                onClick: () => (state.open = !state.open),
              },
            ],
          ],
          ...$attrs,
        })
      "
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
    <VBaseTransitionCollapse>
      <VBaseList v-if="state.open" class="v-list-sub-items" v-bind="{ items }">
        <slot name="items" />
      </VBaseList>
    </VBaseTransitionCollapse>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from "vue";
import type { BaseItemProps, BaseIcon } from "#vui/types";
import { useDataFilter } from "#vui/composables";

export type ListItem =
  | {
      title?: string;
      subtitle?: string;
      text?: string;
      icon?: BaseIcon;
      endIcon?: BaseIcon;
      avatar?: string;
      endAvatar?: string;
      items?: Array<ListItem>;
    }
  | string;

export interface ListItemProps extends BaseItemProps {
  expandIcon?: string;
  collapseIcon?: string;
  items?: Array<ListItem>;
}

defineOptions({ name: "ListItem" });

const props = defineProps<ListItemProps>();

const state = reactive({
  open: false,
});
</script>

<style>
@reference "../../../styles/theme.css";

@layer components {
  .v-list-item {
    @apply flex flex-col;
  }
}
</style>
