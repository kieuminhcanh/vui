<template>
  <div v-bind="useVuiBind(props)" class="app" :style="gridStyle">
    <VMain>
      <slot />
    </VMain>
  </div>
</template>


<script lang="ts" setup>
import { computed} from 'vue'
import { useAppLayout, useVuiBind, useVuiDefaults, VUI_APP_LAYOUT_ITEMS } from '#vui/composables'
import type { AppLayoutItem } from '#vui/composables'

import type { BaseHeight } from '#vui/types'
import { onUnmounted } from 'vue'

export interface AppProps {
  layout?: 'row' | 'column' | 'custom'
  height?: BaseHeight
}

const props = withDefaults(defineProps<AppProps>(), useVuiDefaults('App'))

const { items, clearLayoutItems } = useAppLayout()

interface LayoutItem {
  top: AppLayoutItem[]
  right: AppLayoutItem[]
  bottom: AppLayoutItem[]
  left: AppLayoutItem[]
  rows: number
  cols: number
}

const layout = computed<LayoutItem>(() => {
  const top = getPositionItem('top')
  const left = getPositionItem('left')
  const right = getPositionItem('right')
  const bottom = getPositionItem('bottom')

  const rows = [top, bottom].map(item => item.length).reduce((a, b) => a + b, 0)
  const cols = [left, right].map(item => item.length).reduce((a, b) => a + b, 0)
  return { rows, cols, top, right, bottom, left }
})

interface GridTemplate {
  gridRows: string[][]
  gridCols: string[]
  gridRowsTemplate: string[]
  gridColsTemplate: string[]
}
const gridTemplate = computed<GridTemplate>(() => {
  const { rows, cols, top, left, right, bottom } = layout.value
  const gridRows = getGridRows(layout.value)
  const gridCols = getGridCols(cols, left)

  const gridRowsTemplate = gridRows.map((_, row) => top.length > row || bottom.length > (rows - row) ? 'auto' : '1fr')
  const gridColsTemplate = gridCols.map((_, col) => col === left.length ? '1fr' : 'auto')
  return { gridRows, gridCols, gridRowsTemplate, gridColsTemplate }
})

const gridStyle = computed(() => {
  return {
    grid: convertToGridStyle(gridTemplate.value)
  }
})

function convertToGridStyle({ gridRows, gridRowsTemplate, gridColsTemplate }: GridTemplate) {
  return gridRows.map((row, index) => JSON.stringify(row.join(' ')).concat(' ').concat(gridRowsTemplate[index]))
    .join(' ').concat(' / ').concat(gridColsTemplate.join(' '))
}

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
123
function getPositionItem(position: string) {
  return items.value.filter(item => item.position === position).sort((a, b) => a.order - b.order)
}

onUnmounted(() => clearLayoutItems())
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .app {
      @apply grid;
    }

  }
</style>
