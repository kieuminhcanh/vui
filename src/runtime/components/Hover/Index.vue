<script lang="ts">
import { ref, defineComponent, withDirectives } from 'vue'
import type { UseElementHoverOptions } from '@vueuse/core'
import type { VNode } from 'vue'
import { vHover } from '#vui/directives'

export interface HoverProps {
  options?: UseElementHoverOptions
}

export default defineComponent<HoverProps>({
  setup({ options }, { slots }) {
    const isHovering = ref(false)
    return () => slots.default?.({ isHovering }).map((vnode: VNode) =>
      withDirectives(vnode, [
        [vHover, [(value: boolean) => isHovering.value = value, options]],
      ]),
    )
  },
})
</script>
