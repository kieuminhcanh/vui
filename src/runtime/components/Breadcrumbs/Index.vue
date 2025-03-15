<template>
  <VBase
    class="v-breadcrumbs v-base-size"
    aria-label="breadcrumbs"
    v-bind="{ variant, size, color }"
  >
    <slot>
      <template v-for="(item, index) in items" :key="index">
        <slot name="item">
          <VBreadcrumbsItem
            v-bind="{ ...itemProps, ...item, disabled: index === items.length - 1 }"
          />
        </slot>
        <slot name="icon">
          <VBaseButton
            v-if="index < items.length - 1"
            v-bind="{ ...iconProps, icon }"
          />
        </slot>
      </template>
    </slot>
  </VBase>
</template>

<script lang="ts" setup>
import type { BaseProps, BaseIcon, BreadcrumbsItemProps, IconProps } from '#vui/types'
import { useVuiDefaults } from '#vui/composables'

export interface BreadcrumbsProps extends BaseProps {
  icon?: BaseIcon
  items?: Array<Record<string, any>>
  itemProps?: BreadcrumbsItemProps
  iconProps?: IconProps
}

withDefaults(defineProps<BreadcrumbsProps>(), useVuiDefaults('Breadcrumbs'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-breadcrumbs {
      @apply inline-flex items-center space-x-1;
    }
  }
</style>
