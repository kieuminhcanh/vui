<script lang="ts">
import { defineComponent, h } from 'vue'
import type { VNode, PropType } from 'vue'
import { useDataUi } from '#vui/composables'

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
    options: Object as PropType<TooltipOptions>,
  },
  setup({ text, options = {} }, { slots }) {
    return () => slots.default?.().map((vnode: VNode) => h(vnode, {
      'class': 'v-tooltip v-base-size',
      'data-tooltip': text,
      'data-tooltip-options': useDataUi(options),
    }),
    )
  },
})
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-tooltip {
      @apply relative;

      &[data-tooltip-options~="position:top"]{
        &::before {
          @apply -top-4 left-1/2 -translate-y-full -translate-x-1/2;
        }
        &::after {
          @apply -top-0 left-1/2 -translate-x-1/2 -translate-y-full border-t-default-surface;
        }
      }
      &[data-tooltip-options~="position:bottom"]{
        &::before {
          @apply -bottom-4 left-1/2 translate-y-full -translate-x-1/2;
        }
        &::after {
          @apply -bottom-0 left-1/2 -translate-x-1/2 translate-y-full border-b-default-surface;
        }
      }
      &[data-tooltip-options~="position:left"]{
        &::before {
          @apply  -left-4 -translate-x-full top-1/2 -translate-y-1/2;
        }
        &::after {
          @apply left-0 -translate-x-full top-1/2 -translate-y-1/2 border-l-default-surface;
        }
      }

      &[data-tooltip-options~="position:right"]{
        &::before {
          @apply -right-4 translate-x-full top-1/2 -translate-y-1/2;
        }
        &::after {
          @apply right-0 translate-x-full top-1/2 -translate-y-1/2 border-r-default-surface;
        }
      }

      &::before {
        @apply absolute  text-nowrap  bg-default-surface text-default rounded-md px-2 py-1 hidden;
        content: attr(data-tooltip);
      }

      /* Arrow bottom */
      &::after {
        @apply absolute border-8 border-transparent hidden;
        content: '';
      }

      &:hover::before,
      &:hover::after {
        @apply block z-50;
      }
    }
  }
</style>
