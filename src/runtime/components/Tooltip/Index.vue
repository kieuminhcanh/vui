<script lang="ts">
import { defineComponent, withDirectives } from 'vue'
import type { VNode, PropType } from 'vue'
import { vTooltip } from '#vui/directives'

export interface TooltipOptions {
  position?: 'top' | 'bottom' | 'left' | 'right'
}

export interface TooltipProps {
  text?: string
  options?: TooltipOptions
}

export default defineComponent<TooltipProps>({
  inheritAttrs: false,
  props: {
    text: String,
    options: {
      type: Object as PropType<TooltipOptions>,
      default: () => ({
        position: 'top',
      }),
    },
  },
  setup(props, { slots }) {
    return () => slots.default?.().map((vnode: VNode) =>
      withDirectives(vnode, [
        [vTooltip, props],
      ]),
    )
  },
})
</script>

<style>
  @import './style.css'
</style>
