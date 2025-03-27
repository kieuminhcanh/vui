<template>
  <div class="container ">
    <div class=" h-500 bg-amber-100 space-x-5 p-5">
      <VCheckbox text="Click me" indeterminate />
      <VButtonIcon icon="$upload" size="md" @click="onClick" />
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

// console.log(componentPropKeys)

// const components = Object.keys(componentPropKeys).reduce((items, name) => ({...items, [name]: `${name}Props`}),{} )
// console.log(`export interface VuiComponentList ${JSON.stringify(components, null, 2).replaceAll('"', '')}`);

// const componentTypes = Object.keys(componentPropKeys).map(name => `${name}Props`)
// console.log(`import type { ${componentTypes.join(', ')} } from '#vui/types'`);
function onClick() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 2000)
  })
}
</script>
