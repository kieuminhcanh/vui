<template>
  <div class="container ">
    <div class=" h-500 bg-amber-100 space-x-5 p-5">
      <VCheckbox text="Click me" />
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const items = ref([
  {
    text: 'Item 1',
    icon: '$calendar',
  },
  {
    text: 'Item 2',
    icon: '$checkboxOn',
  },
  {
    text: 'Item 3',
    icon: '$eyeDropper',
  },
])

const { src } = useVuiTest()
function onChange() {
  items.value = [
    {
      text: 'Item 1',
      icon: '$eyeDropper',
    },
  ]
}

function useTest() {
  const vm = getCurrentInstance()
  console.log(vm)
}
</script>
