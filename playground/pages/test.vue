<template>
  <div class="container ">
    <div class=" h-500 bg-amber-100 space-x-5 p-5">
      <VButton :avatar="src">
        Change Items
      </VButton>
      <!-- <VMenu :items="['Item 1', 'Item 2', 'Item 3']">
        <template #activator="{ id }">
          <VButton :id="id" text="Click Me" variant="outlined" color="primary" />
        </template>
      </VMenu>

      <VButton variant="outlined" color="primary">
        Xin chào các bạn
        <VMenu activator="parent" :items="['Item 1', 'Item 2', 'Item 3']" />
      </VButton>

      <VMenu
        activator="body"
        :items="items"
      />

      <VButton @click="onChange">
        Change Items
      </VButton> -->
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
