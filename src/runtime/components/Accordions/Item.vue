<template>
  <div class="v-accordion-item group" :expanded="isExpand" :data-ui="useDataUi({ size })">
    <VBaseButton
      v-bind="useDataFilter($props, {
        omit: ['size'],
        ...$attrs,
      })"
      :end-icon="!isExpand ? expandIcon : collapseIcon"
      :active="isExpand"
      :style="{ '--icon-size': `calc(var(--text-${size}) * 1.5)` }"
      @click="toggle(index)"
    >
      <slot name="header">
        <VBaseContent class="grow text-start" v-bind="{ title, subtitle }" />
      </slot>
    </VBaseButton>

    <VTransitionCollapse>
      <VSheet
        v-if="isExpand"
        v-bind="useVuiBindObject(contentProps, {
          defaultProps: { color, size },
          ifProps: [
            [variant !== 'outlined', { variant }],
          ],
        })"
        class="border-t-0"
      >
        <slot>
          {{ text }}
        </slot>
      </VSheet>
    </VTransitionCollapse>
  </div>
</template>

<script
  lang="ts"
  setup
>
import type { Ref } from 'vue'
import { computed, inject } from 'vue'
import type { ButtonProps, BaseIcon } from '#vui/types'
import { useVuiDefaults } from '#vui/composables'

export interface AccordionsItemProps extends ButtonProps {
  opened?: boolean
  expandIcon?: BaseIcon
  collapseIcon?: BaseIcon
  headerProps?: ButtonProps
}

defineOptions({
  inheritAttrs: false,
})
const props = withDefaults(defineProps<AccordionsItemProps>(), useVuiDefaults('AccordionsItem'))

const items = inject('items') as Ref<boolean[]>
const add = inject('add') as (value: boolean) => number
const toggle = inject('toggle') as (index: number) => void
const index = add(props.opened)

const isExpand = computed(() => Boolean(items.value[index]))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-accordion {
      .v-accordion-item {
        @apply grid px-3;

        &[data-ui~='size:xs'] {
          @apply text-xs;
        }

        &[data-ui~='size:sm'] {
          @apply text-sm;
        }

        &[data-ui~='size:md'] {
          @apply text-md;
        }

        &[data-ui~='size:lg'] {
          @apply text-lg;
        }

        &[data-ui~='size:xl'] {
          @apply text-xl;
        }

        &[data-ui~='size:2xl'] {
          @apply text-2xl;
        }

        .v-accordion-item-header {
          @apply rounded-none group-first:rounded-t-(--accordion-rounded)! group-last:rounded-b-(--accordion-rounded)!;
        }

        &[expanded='true'] {
          & .v-accordion-item-header {
            @apply rounded-b-none!;
          }
        }
      }
    }
  }
</style>
