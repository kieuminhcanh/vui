<template>
  <Sheet tag="li" class="list-item">
    <KButton
      v-bind="{ ...props, variant, shadow, hover, block }"
      :end-icon="!$slots.items ? undefined : state.open ? collapseIcon : expandIcon"
      @click="state.open = !state.open"
    >
      <h3 class="list-item-title" v-text="title" />
      <span class="list-item-subtitle" v-text="subtitle" />
    </KButton>
    <KTransitionCollapse>
      <Index v-if="$slots.items && state.open" color="primary" :style="{ paddingLeft: `calc(var(--text-${size}) + var(--spacing) * 2)` }">
        <slot name="items" />
      </Index>
    </KTransitionCollapse>
  </Sheet>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { ButtonProps } from '../Button.vue'
import Sheet from '../Sheet.vue'
import Index from './Index.vue'

export interface GroupItemProps extends ButtonProps {
  title?: string
  subtitle?: string
  expandIcon?: string
  collapseIcon?: string
}

const {
  variant = 'text',
  shadow = 'none',
  hover = true,
  block = true,
  size = 'sm',
  expandIcon = 'i-material-symbols-light:expand-more',
  collapseIcon = 'i-material-symbols-light:expand-less',
  ...props } = defineProps<GroupItemProps>()

const state = reactive({
  open: false,
})
</script>

<style>
  @reference "../../styles/main.css";

  @layer components {
    .list-item {

      .list-item-title {
        @apply font-semibold
      }

      .list-item-subtitle {
        @apply text-sm opacity-75
      }

      >button {

        & div {
          @apply flex-auto text-start
        }
      }

    }
  }
</style>
