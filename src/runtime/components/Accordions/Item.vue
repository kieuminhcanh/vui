<template>
  <VBase class="v-accordion-item group" v-bind="useDataFilter({}, { propsIf: [[variant ==='outlined', { variant, color }]] })">
    <VBaseButton
      class="v-accordion-item-header"
      v-bind="useDataFilter({
        ...headerProps,
        endIcon: !expanded ? expandIcon : collapseIcon,
        size,

        active: expanded,
        ...$attrs,
      }, {
        propsIf: [
          [variant !== 'outlined', { variant, color }],
        ],
      })"
      @click="toggle(index)"
    >
      <slot name="header">
        <VBaseContent class="grow text-start" v-bind="{ title, subtitle }" />
      </slot>
    </VBaseButton>

    <VTransitionCollapse>
      <div v-if="expanded" class="v-accordion-item-content">
        <VBase
          v-bind="useDataFilter({ color, size, contentProps }, {
            propsIf: [
              [variant !== 'outlined', { variant }],
            ],
          })"
        >
          <slot>
            {{ text }}
          </slot>
        </VBase>
      </div>
    </VTransitionCollapse>
  </VBase>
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

const propsWithDefaults = withDefaults(defineProps<AccordionsItemProps>(), useVuiDefaults('AccordionsItem'))
const { ...props } = propsWithDefaults

const items = inject('items') as Ref<boolean[]>
const add = inject('add') as (value: boolean) => number
const toggle = inject('toggle') as (index: number) => void
const index = add(props.opened)

const expanded = computed(() => Boolean(items.value[index]))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-accordion {
      .v-accordion-item {
        @apply grid;

        &:first-child{
          @apply border-b-0;
        }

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

        /* .v-accordion-item-header {
          @apply rounded-none group-first:rounded-t-(--accordion-rounded)! group-last:rounded-b-(--accordion-rounded)!;
        }

        &[expanded='true'] {
          & .v-accordion-item-header {
            @apply rounded-b-none!;
          }
        } */
      }
    }
  }
</style>
