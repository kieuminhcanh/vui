<template>
  <nav class="flex">
    <ol
      class="breadcrumbs"
      aria-label="breadcrumbs"
    >
      <slot>
        <template
          v-for="(item, index) in items"
          :key="`breadcrumb-${id}-${index}-item`"
        >
          <slot name="item">
            <KBreadcrumbsItem
              v-bind="item"
              :disabled="index === items.length - 1"
            />
          </slot>
          <slot name="icon">
            <KIcon
              v-if="index < items.length - 1"
              :icon
            />
          </slot>
        </template>
      </slot>
    </ol>
  </nav>
</template>

<script lang="ts" setup>
import { useId } from 'vue'
import type { BaseProps, BreadcrumbsItemData } from '#vui/types'

export interface BreadcrumbsProps extends BaseProps {
  items?: BreadcrumbsItemData[]
  icon?: string
}

const { items = [], icon = '$next' } = defineProps<BreadcrumbsProps>()

// const items = useComponentChildren(useSlots())
const id = useId()
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .breadcrumbs {
      @apply inline-flex items-center space-x-1 md:space-x-2 *:last:opacity-70;
    }
  }
</style>
