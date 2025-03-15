<template>
  <VList
    :items="[
      {
        text: 'Item 1',
        icon: '$calendar',
        endIcon: '$next',
        items: [
          { text: 'Item 1.1', icon: '$calendar', endIcon: '$next' },
          { text: 'Item 1.2',
            icon: '$calendar',
            endIcon: '$next',
            items: [
              { text: 'Item 1.1', icon: '$calendar', endIcon: '$next' },
              { text: 'Item 1.2', icon: '$calendar', endIcon: '$next' },
            ] },
        ],
      },
      { text: 'Item 2', icon: '$calendar', endIcon: '$next' },
      { text: 'Item 3', icon: '$calendar', endIcon: '$next' },
      'Item 4',
      { text: 'Item 5', icon: '$calendar', endIcon: '$next' },
    ]"
  />
</template>

<script
  lang="ts"
  setup
>
// function onClick() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(true)
//     }, 1000)
//   })
// }
</script>

<style lang="scss"></style>
