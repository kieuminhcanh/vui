<template>
  <VBaseAvatar v-bind="props" />
</template>

<script
  lang="ts"
  setup
>
import type { BaseAvatarProps } from '#vui/types'
import { useVuiDefaults } from '#vui/composables'

export interface AvatarProps extends BaseAvatarProps {

}

const props = withDefaults(defineProps<AvatarProps>(), useVuiDefaults('Avatar'))
console.log(props)
</script>

<style></style>
