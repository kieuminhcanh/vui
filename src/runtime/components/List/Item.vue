<template>
  <div
    class="v-list-item-container"
  >
    <VButton
      v-bind="useVuiBindObject(props, {
        defaultProps: {
          endIcon: !$slots.items ? undefined : state.open ? collapseIcon : expandIcon,
          inert: !to && !href && !onClick && !$slots.items,
          ...$attrs,
        },
      })"
      class="justify-between"

      @click="state.open = !state.open"
    />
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

<script lang="ts" setup>
import { reactive } from 'vue'
import type { ButtonProps, BaseContentProps } from '#vui/types'
import { useVuiBindObject, useVuiDefaults } from '#vui/composables'

export interface ListItemProps extends ButtonProps, BaseContentProps {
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
    .list-item-container {
      @apply flex flex-col ;

      .content{
        @apply grow text-start;
      }

    }
  }
</style>
