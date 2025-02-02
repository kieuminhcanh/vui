<template>
  <KBaseElement class="avatar-group">
    <KAvatar
      v-for="item in items"
      :key="item.id"
      v-bind="item.props"
    />
  </KBaseElement>
</template>

<script lang="ts" setup>
export interface AvatarGroupProps {
  max?: number
}
const { max = 5 } = defineProps<AvatarGroupProps>()
const slots: any = useSlots()

const items = slots.default
  ? slots.default({}).reduce((items: any[], item: any, index: number) => {
      if (index > max) return items

      if (index === max) {
        return [...items, {
          props: {
            text: `+${slots.default({}).length - max}`,
          },
        }]
      }
      return [...items, item]
    }, [])
  : []
console.log(items)
</script>

<style>
  @reference "../../styles/main.css";

  .avatar-group {
    @apply flex -space-x-3 rtl:space-x-reverse;

    .avatar {

      &:last-child{
        @apply bg-default;
      }
      @apply shadow-sm border-2 border-default;
    }
  }
</style>
