<template>
  <div class="v-list-item" :data-ui="useDataUi({ size })">
    <VBaseButton
      v-bind="useDataFilter({
        rounded,
        variant,
        color,
        to,
        href,
        onClick,
        ...$attrs,
      })"
      :style="{ alignItems }"
    >
      <slot name="start">
        <VBaseAvatar v-if="avatar || icon" v-bind="{ ...avatarProps, ...avatar, icon }" />
      </slot>

      <VBaseContent v-bind="{ title, subtitle, text }" align="start">
        <slot />
      </VBaseContent>

      <slot name="end">
        <VBaseAvatar v-if="endIcon || endAvatar" v-bind="{ ...avatarProps, ...endAvatar, icon: endIcon }" />
      </slot>
    </VBaseButton>
    <VTransitionCollapse>
      <VList
        v-if="$slots.items && state.open"
        class="v-list-sub-items"
        :style="{ paddingLeft: `calc(var(--text-${size}) + var(--spacing) * ${icon ? 6 : 2} )` }"
      >
        <slot name="items" />
      </VList>
    </VTransitionCollapse>
  </div>
</template>

<script
  lang="ts"
  setup
>
import { reactive } from 'vue'
import type { CSSProperties } from 'vue'
import type { BaseAvatarProps, BaseButtonProps, BaseIcon } from '#vui/types'
import { useDataFilter, useDataUi, useVuiDefaults } from '#vui/composables'

export interface ListItemProps extends BaseButtonProps {
  expandIcon?: string
  collapseIcon?: string
  avatar?: BaseAvatarProps
  endAvatar?: BaseAvatarProps
  icon?: BaseIcon
  endIcon?: BaseIcon
  avatarProps?: BaseAvatarProps
  alignItems?: CSSProperties['alignItems']
}

defineOptions({
  inheritAttrs: false,
})

withDefaults(defineProps<ListItemProps>(), useVuiDefaults('ListItem'))

const state = reactive({
  open: false,
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer components {
    .v-list-item {
      @apply grid;

      .v-button {
        @apply gap-4;
      }

      .v-list-item-content {
        @apply grow select-text;
      }

      &[data-ui~='size:none'] {
        @apply text-inherit;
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
    }
  }
</style>
