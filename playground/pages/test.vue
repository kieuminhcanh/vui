<template>
  <div class="container w-screen h-screen flex justify-center items-center">
    <div class="w-1/2 h-1/2 flex  gap-4">
      <VIcon :icon="icon" />
      <VButton variant="solid" color="primary" @click="onChange">
        Button
      </VButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const items = ref(['Item 1', 'Item 2', 'Item 3', 'Item 4'])

const state = reactive({
  variant: 'solid', color: 'primary',
})

const itemProps = reactive({
  variant: 'outlined',
})
const icon = ref('$calendar')

function onChange() {
  items.value.push('Item ' + (items.value.length + 1))
  state.color = 'success'
  itemProps.color = 'primary'
  console.log('Button clicked', state)
  icon.value = '$close'
}
</script>
