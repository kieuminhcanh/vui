<template>
  <div
    v-bind="useVuiBind(props)"
    class="app"
    :style="{ grid: gridTemplate }"
  >
    <VMain class="transition-all duration-300 ease-in-out bg-amber-300">
      <slot />
    </VMain>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, provide } from 'vue'
import { useVuiBind, useVuiDefaults, VUI_APP_LAYOUT_ITEMS } from '#vui/composables'
import type { AppLayoutItem } from '#vui/composables'

import type { BaseHeight } from '#vui/types'

export interface AppProps {
  layout?: 'row' | 'column' | 'custom'
  height?: BaseHeight
}

const key = ref(0)

const props = withDefaults(defineProps<AppProps>(), useVuiDefaults('App'))

const items = ref<AppLayoutItem[]>([])

function addLayoutItem(item: AppLayoutItem) {
  key.value++
  items.value.push(item)
}

function updateLayoutItem(id: string, item: AppLayoutItem) {
  const index = items.value.findIndex(item => item.id === id)
  if (index !== -1) {
    items.value[index] = item
    key.value++
  }
}

provide(VUI_APP_LAYOUT_ITEMS, { addLayoutItem, updateLayoutItem })

const gridTemplate = computed(() => {
  if (!items.value.length) return undefined
  const top = getPositionItem('top')
  const left = getPositionItem('left')
  const right = getPositionItem('right')
  const bottom = getPositionItem('bottom')

  const rows = [top, bottom].map(item => item.length).reduce((a, b) => a + b, 0)
  const cols = [left, right].map(item => item.length).reduce((a, b) => a + b, 0)

  const gridRows = getGridRows(rows, cols, top, left, right, bottom)

  const gridCols = getGridCols(cols, left)

  const gridRowsTemplate = gridRows.map((_, row) => top.length > row || bottom.length > (rows - row) ? 'auto' : '1fr')
  const gridColsTemplate = gridCols.map((_, col) => col === left.length ? '1fr' : 'auto')

  return convertToGridStyle(gridRows, gridRowsTemplate, gridColsTemplate)
})

function convertToGridStyle(gridRows: string[][], gridRowsTemplate: string[], gridColsTemplate: string[]) {
  return gridRows.map((row, index) => JSON.stringify(row.join(' ')).concat(' ').concat(gridRowsTemplate[index]))
    .join(' ').concat(' / ').concat(gridColsTemplate.join(' '))
}

function getGridRows(rows: number, cols: number, top: AppLayoutItem[], left: AppLayoutItem[], right: AppLayoutItem[], bottom: AppLayoutItem[]) {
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
            if (left[col] && Number(left[col].order) < 0) {
              return left[col].id
            }
            else if (right[cols - col] && Number(right[cols - col].order) < 0) {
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
    .app {
      @apply grid;

      grid: "main" 1fr / 1fr;
      transition: all 0.3s ease-in-out;
    }

  }
</style>
