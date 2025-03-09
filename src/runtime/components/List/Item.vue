<template>
  <div class="v-list-item" v-bind="useVuiBind(props, { pick: ['size'] })">
    <VBaseButton
      v-bind="useVuiBindObject(props, {
        ifProps: [
          [$slots.items, {
            endIcon: !state.open ? props.expandIcon : props.collapseIcon,
            onClick: () => state.open = !state.open,
          }],
        ],
        omit: ['size'],
      })"
      class="justify-between"
    />
    <!-- inert: !to && !href && !onClick && !$slots.items, -->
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
import type { ButtonProps } from '#vui/types'
import { useVuiDefaults, useVuiBindObject, useVuiBind } from '#vui/composables'

export interface ListItemProps extends ButtonProps {
  expandIcon?: string
  collapseIcon?: string
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ListItemProps>(), useVuiDefaults('ListItem'))
console.log(props)

const state = reactive({
  open: false,
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer components {
    .v-list-item {
      @apply grid;
    }
  }
</style>
