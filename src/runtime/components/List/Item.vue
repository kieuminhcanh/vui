<template>
  <KBaseElement
    tag="li"
    class="list-item"
  >
    <KButton
      v-bind="{ ...props, variant, shadow, hover, block }"
      :end-icon="!$slots.items ? undefined : state.open ? collapseIcon : expandIcon"
      @click="state.open = !state.open"
    >
      <h4
        v-if="title"
        class="list-item-title"
        v-text="title"
      />
      <span
        v-if="subtitle"
        class="list-item-subtitle"
        v-text="subtitle"
      />
    </KButton>
    <KTransitionCollapse>
      <KList
        v-if="$slots.items && state.open"
        class="list-sub-items"
        :style="{ paddingLeft: `calc(var(--text-${size}) + var(--spacing) * 2)` }"
      >
        <slot name="items" />
      </KList>
    </KTransitionCollapse>
  </KBaseElement>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { ButtonProps } from '../Button.vue'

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
        @apply font-semibold;
      }

      .list-item-subtitle {
        @apply text-sm opacity-75;
      }

      >button {
        @apply px-1.5 py-2;

        & div {
          @apply flex-auto text-start;
        }
      }

      .list-sub-items{
        /* @apply bg-default-surface/1; */
      }

    }
  }
</style>
