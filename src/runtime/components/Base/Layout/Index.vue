<script lang="ts">
import { ref, h, defineComponent, reactive } from 'vue'

import type { VNode, SlotsType } from 'vue'

import type { BaseHeight } from '#vui/types'

import type { AppLayoutItem } from '#vui/composables'

export interface AppProps {
  height?: BaseHeight
}
interface LayoutItem {
  top: AppLayoutItem[]
  right: AppLayoutItem[]
  bottom: AppLayoutItem[]
  left: AppLayoutItem[]
  rows: number
  cols: number
}

export default defineComponent({
  slots: Object as SlotsType<{
    default: any
  }>,
  setup(props, { slots }) {
    const items = ref<AppLayoutItem[]>([])
    const state = reactive({
      'grid-template-columns': '',
      'grid-template-rows': '',
      'grid-template-areas': '',
    })

    const addLayoutItem = (item: AppLayoutItem) => {
      items.value.push(item)
    }

    const clearLayoutItems = () => items.value = []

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

    function refresh() {
      const top = getPositionItem('top')
      const left = getPositionItem('left')
      const right = getPositionItem('right')
      const bottom = getPositionItem('bottom')

      const rows = [top, bottom].map(item => item.length).reduce((a, b) => a + b, 0)
      const cols = [left, right].map(item => item.length).reduce((a, b) => a + b, 0)

      const gridRows = getGridRows({ rows, cols, top, left, right, bottom })
      const gridCols = getGridCols(cols, left)

      state['grid-template-areas'] = gridRows.map(row => JSON.stringify(row.join(' '))).join(' ')
      state['grid-template-columns'] = gridCols.map((_, col) => col === left.length ? '1fr' : 'auto').join(' ')
      state['grid-template-rows'] = gridRows.map((_, row) => top.length > row || bottom.length > (rows - row) ? 'auto' : '1fr').join(' ')
    }

    function reset() {
      state['grid-template-areas'] = ''
      state['grid-template-columns'] = ''
      state['grid-template-rows'] = ''
      clearLayoutItems()
    }

    return () => h('div', { class: 'v-layout', style: state }, slots.default?.()?.shift()?.children?.map((vnode: VNode, index: number, array: VNode[]) => {
      if (index === 0) {
        reset()
      }

      const position = vnode.props?.position || (vnode.type as VNode)?.props?.position?.default
      const areaName = position ? `${position}-${index}` : undefined
      if (position && areaName) {
        const order = vnode.props?.order || 0
        addLayoutItem({ id: areaName, position, order })
      }

      if (index === array.length - 1) {
        refresh()
      }
      return h(vnode, { areaName })
    }))
  },
})
</script>

<style>
  @reference "../../../styles/index.css";

  @layer base {
    .v-layout {
      @apply grid;
    }

  }
</style>
