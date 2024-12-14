<template>
  <div class="flex items-center justify-center h-screen w-screen">
    <KForm v-slot="{ loading }" class="flex flex-col gap-2 w-52" @submit="onFetch">
      <KButton type="submit" :loading="loading">
        Submit
      </KButton>
      <KSelect
        v-model="selected"
        :items="items"
        item-value="name"
        item-title="name"
      />
      <KButton @click="onFetch">
        Fetch loading
      </KButton>
      <KButton @click="onGet">
        Function
      </KButton>
    </KForm>
    <KAvatar alt="John Doe" />
    <KListItem avatar="https://avatars.githubusercontent.com/u/1" title="Ken Kieu" subtitle="minhcanhdn0704@gmail.com" />
  </div>
</template>

<script setup lang="ts">
const items = [
  { name: 'John Doe', avatar: 'https://avatars.githubusercontent.com/u/1', email: 'abc@abc.com' },
  { name: 'Jane Doe', email: 'abc@abc.com' },
  { name: 'John Smith', email: 'abc@abc.com', icon: 'i-mdi-account' },
  { name: 'John Doe', avatar: 'https://avatars.githubusercontent.com/u/1', email: 'abc@abc.com' },
  { name: 'Jane Doe', email: 'abc@abc.com' },
  { name: 'John Smith', email: 'abc@abc.com', icon: 'i-mdi-account' },
  { name: 'John Doe', avatar: 'https://avatars.githubusercontent.com/u/1', email: 'abc@abc.com' },
  { name: 'Jane Doe', email: 'abc@abc.com' },
  { name: 'John Smith', email: 'abc@abc.com', icon: 'i-mdi-account' },
  { name: 'John Doe', avatar: 'https://avatars.githubusercontent.com/u/1', email: 'abc@abc.com' },
  { name: 'Jane Doe', email: 'abc@abc.com' },
  { name: 'John Smith', email: 'abc@abc.com', icon: 'i-mdi-account' },
  { name: 'John Doe', avatar: 'https://avatars.githubusercontent.com/u/1', email: 'abc@abc.com' },
  { name: 'Jane Doe', email: 'abc@abc.com' },
  { name: 'John Smith', email: 'abc@abc.com', icon: 'i-mdi-account' },
  { name: 'John Doe', avatar: 'https://avatars.githubusercontent.com/u/1', email: 'abc@abc.com' },
  { name: 'Jane Doe', email: 'abc@abc.com' },
  { name: 'John Smith', email: 'abc@abc.com', icon: 'i-mdi-account' },
  { name: 'John Doe', avatar: 'https://avatars.githubusercontent.com/u/1', email: 'abc@abc.com' },
  { name: 'Jane Doe', email: 'abc@abc.com' },
  { name: 'John Smith', email: 'abc@abc.com', icon: 'i-mdi-account' },
]

const selected = ref('')

watchEffect(() => {
  console.log(selected.value)
})

function onFetch() {
  console.log('onFetch')

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(1)
    }, 2000)
  })
}

function onGet() {
}
</script>
