<template>
  <div class="v-avatar-group">
    <VBaseAvatar
      v-for="item in items"
      :key="item.id"
      v-bind="item.props"
    />
  </div>
</template>

<script lang="ts" setup>
import { useSlots } from 'vue'
import type { BaseProps } from '#vui/types'

export interface AvatarGroupProps extends BaseProps {
  max?: number
}
const { max = 5, shadow = 'sm', ...props } = defineProps<AvatarGroupProps>()
const slots: any = useSlots()

const items = slots.default?.({}).reduce((items: any[], item: any, index: number) => {
  if (index > max) return items

  const _props = index === max ? { text: `+${slots.default({}).length - max}` } : item.props
  // console.log(_props)

  return [...items, { ...item, props: { ..._props, ...props, shadow } }]
}, []) || []
</script>

<style>
  @reference "../../../styles/index.css";

  @layer base {

    .v-avatar-group {
      @apply flex -space-x-3;

      .v-avatar {
        @apply border-2 border-default bg-default!;
      }
    }
  }
</style>
