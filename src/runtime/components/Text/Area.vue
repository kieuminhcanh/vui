<template>
  <textarea />
</template>

<script lang="ts" setup>
export interface TextAreaProps {
  text?: string
}

const props = withDefaults(defineProps<TextAreaProps>(), useVuiDefaults('TextArea'))
</script>

<style lang="scss">

</style>
