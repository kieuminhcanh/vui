<template>
  <div
    class="breadcrumbs"
    aria-label="breadcrumbs"
    v-bind="useVuiBind(props)"
  >
    <slot>
      <template v-for="(item, index) in items" :key="`breadcrumb-${id}-${index}-item`">
        <slot name="item">
          <VBreadcrumbsItem
            v-bind="useVuiBindObject(itemProps, {
              defaultProps: item,
            })"
            :disabled="index === items.length - 1"
          />
        </slot>
        <slot name="icon">
          <VIcon
            v-if="index < items.length - 1"
            v-bind="useVuiBindObject(iconProps, { defaultProps: { icon } })"
            inert
            height="auto"
          />
        </slot>
      </template>
    </slot>
  </div>
</template>

<script lang="ts" setup>
import { useId } from 'vue'
import type { BaseProps, BaseIcon, BreadcrumbsItemProps, IconProps } from '#vui/types'
import { useVuiComponentDefaults, useVuiBindObject } from '#vui/composables'

export interface BreadcrumbsProps extends BaseProps {
  icon?: BaseIcon
  items?: Array<Record<string, any>>
  itemProps?: BreadcrumbsItemProps
  iconProps?: IconProps
}

const props = withDefaults(defineProps<BreadcrumbsProps>(), useVuiComponentDefaults('Breadcrumbs'))
console.log('breadcrums', props)
// const items = defineModel<Array<Record<string, any> | string>>('items', {
//   default: () => [],
// })

// const items = useComponentChildren(useSlots())
const id = useId()
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .breadcrumbs {
      @apply inline-flex items-center space-x-1;
    }
  }
</style>
