<template>
  <div class="h-screen w-screen flex justify-center items-center">
    <div class="h-100 w-100 ">
      <VSelect
        :items="['one', 'two', 'three']"
        placeholder="Select"
        loading
        start-outer-icon="$calendar"
        end-outer-icon="$complete"
        icon="$plus"
        end-icon="$edit"
        clearable
        size="2xl"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const { src } = useVuiTest()

function onClick() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 1000)
  })
}
</script>

<style></style>
