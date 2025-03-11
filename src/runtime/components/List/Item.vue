<template>
  <div class="v-list-item" :data-ui="useDataUi({ size })">
    <VBaseButton
      v-bind="useDataFilter($props, {
        omit: ['size'],
        ...$attrs,
      })"
    >
      <template v-for="(_, slot) in $slots" :key="slot">
        <slot :name="slot" />
      </template>
    </VBaseButton>
    <VTransitionCollapse>
      <VList
        v-if="$slots.items && state.open"
        class="v-list-sub-items"
        :style="{ paddingLeft: `calc(var(--text-${size}) + var(--spacing) * ${icon ? 6 : 2} )` }"
      >
        <slot name="items" />
      </VList>
    </VTransitionCollapse>
  </div>
</template>

<script
  lang="ts"
  setup
>
import { reactive } from 'vue'
import type { BaseButtonProps } from '#vui/types'
import { useDataFilter, useDataUi, useVuiDefaults } from '#vui/composables'

export interface ListItemProps extends BaseButtonProps {
  expandIcon?: string
  collapseIcon?: string
}

defineOptions({
  inheritAttrs: false,
})

withDefaults(defineProps<ListItemProps>(), useVuiDefaults('ListItem'))

const state = reactive({
  open: false,
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer components {
    .v-list-item {
      @apply grid;

      .v-button {
        @apply gap-4 text-start;
      }

      .v-list-item-content {
        @apply grow select-text;
      }

      &[data-ui~='size:xs'] {
        @apply text-xs;
      }

      &[data-ui~='size:sm'] {
        @apply text-sm;
      }

      &[data-ui~='size:md'] {
        @apply text-md;
      }

      &[data-ui~='size:lg'] {
        @apply text-lg;
      }

      &[data-ui~='size:xl'] {
        @apply text-xl;
      }

      &[data-ui~='size:2xl'] {
        @apply text-2xl;
      }
    }
  }
</style>
