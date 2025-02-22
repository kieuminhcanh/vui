<template>
  <Suspense>
    <div
      v-bind="useVuiBind(props, { defaultProps: $attrs })"
      class="v-layout"
      :style="[gridStyle, gridTemplateColumns, gridTemplateRows]"
    >
      <slot />
    </div>
  </Suspense>
</template>

<script lang="ts" setup>
import { computed, provide, ref } from 'vue'

import { useVuiBind, useVuiDefaults, VUI_APP_LAYOUT } from '#vui/composables'

import type { BaseHeight } from '#vui/types'

import type { AppLayoutItem } from '#vui/composables'

export interface AppProps {
  height?: BaseHeight
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AppProps>(), useVuiDefaults('App'))

const items = ref<AppLayoutItem[]>([])

const addLayoutItem = (item: AppLayoutItem) => {
  items.value.push(item)
}

const updateLayoutItem = (id: string, item: Partial<AppLayoutItem>) => {
  const index = items.value.findIndex(item => item.id === id)
  if (index !== -1) {
    items.value[index] = { ...items.value[index], ...item }
  }
}

const removeLayoutItem = (id: string) => {
  const index = items.value.findIndex(item => item.id === id)
  if (index !== -1) {
    items.value.splice(index, 1)
  }
}

const clearLayoutItems = () => items.value = []

provide('app:AppLayout', {
  items,
  addLayoutItem,
  updateLayoutItem,
  removeLayoutItem,
  clearLayoutItems,
})
if (import.meta.hot) {
  items.value = []
}

interface LayoutItem {
  top: AppLayoutItem[]
  right: AppLayoutItem[]
  bottom: AppLayoutItem[]
  left: AppLayoutItem[]
  rows: number
  cols: number
}

interface LayoutGridItem extends LayoutItem {
  gridRows: string[][]
  gridCols: string[]
}

const layoutComputed = computed<LayoutGridItem>(() => {
  const top = getPositionItem('top')
  const left = getPositionItem('left')
  const right = getPositionItem('right')
  const bottom = getPositionItem('bottom')

  const rows = [top, bottom].map(item => item.length).reduce((a, b) => a + b, 0)
  const cols = [left, right].map(item => item.length).reduce((a, b) => a + b, 0)

  const gridRows = getGridRows({ rows, cols, top, left, right, bottom })
  const gridCols = getGridCols(cols, left)

  return { rows, cols, top, right, bottom, left, gridRows, gridCols }
})

const gridTemplateColumns = computed(() => {
  const { gridCols, left } = layoutComputed.value
  const gridTemplateColumns = gridCols.map((_, col) => col === left.length ? '1fr' : 'auto').join(' ')
  return { gridTemplateColumns }
})

const gridTemplateRows = computed(() => {
  const { gridRows, top, bottom, rows } = layoutComputed.value
  const gridTemplateRows = gridRows.map((_, row) => top.length > row || bottom.length > (rows - row) ? 'auto' : '1fr').join(' ')
  return { gridTemplateRows }
})

const gridStyle = computed(() => {
  const { gridRows } = layoutComputed.value
  return {
    grid: gridRows.map(row => JSON.stringify(row.join(' '))).join(' '),
  }
})

function getGridRows({ rows, cols, top, left, right, bottom }: LayoutItem) {
  return Array.from({ length: rows + 1 })
    .map((_, row: number) => {
      return Array.from({ length: cols + 1 })
        .map((_, col: number) => {
          if (top[row]) {
            if (left[col] && top.length + left[col].order <= row) {
              return left[col].id
            }
            else if (right[cols - col] && row - right[cols - col].order >= top.length) {
              return right[cols - col].id
            }
            return top[row].id
          }
          else if (top.length === row) {
            if (left[col]) {
              return left[col].id
            }
            else if (left.length === col) {
              return 'main'
            }
            return right[cols - col].id
          }
          else {
            if (left[col]) {
              if (bottom[rows - row] && col - bottom[rows - row].order >= left.length) {
                return bottom[rows - row].id
              }
              return left[col].id
            }
            else if (right[cols - col]) {
              if (col + (bottom[rows - row].order) <= right.length) {
                return bottom[rows - row].id
              }
              return right[cols - col].id
            }
            return bottom[rows - row].id
          }
        })
    })
}

function getGridCols(cols: number, left: AppLayoutItem[]) {
  return Array.from({ length: cols + 1 }).map((_, col: number) => {
    if (col === left.length) {
      return '1fr'
    }
    return 'auto'
  })
}

function getPositionItem(position: string) {
  return items.value.filter(item => item.position === position).sort((a, b) => a.order - b.order)
}
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-layout {
      @apply grid;
    }

  }
</style>
