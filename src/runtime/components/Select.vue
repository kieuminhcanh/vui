<template>
  <div :id="id" v-on-click-outside="() => state.isOpen = false" class="relative inline-block">
    <KButton block @click="state.isOpen = !state.isOpen">
      <template v-if="!selected">
        Open Menu
      </template>
      <template v-else>
        {{ itemTitle ? selected[itemTitle] : selected }}
      </template>
    </KButton>
    <input
      v-model="selected"
      class="hidden"
      v-bind="{ ...$attrs }"
      @focus="state.isOpen=true"
      @focusout="state.isOpen=false"
    >
    <Transition
      enter-from-class="-translate-y-3 opacity-0"
      enter-active-class="transition duration-100"
    >
      <div
        v-if="state.isOpen"
        class="absolute mt-1 bg-white text-gray-800 border border-gray-300 rounded-lg shadow-lg z-50 w-full max-h-[400px] overflow-y-auto overflow-x-hidden"
      >
        <template v-for="(item, index) in items" :key="`${id}-${index}`">
          <KListItem
            :avatar="item.avatar"
            :icon="item.icon"
            :title="item.name"
            :subtitle="item.email"
            class="px-3 py-1.5 hover:backdrop-brightness-95 cursor-pointer"
            @click="selected = item"
          />
        </template>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { vOnClickOutside } from '@vueuse/components'
import KListItem from './ListItem.vue'

const { items = [], itemValue, itemTitle } = defineProps<Partial<{
  // eslint-disable-next-line
  items: Array<any>
  itemValue: string
  itemText: string
  itemTitle: string
}>>()

const id = useId()
const state = reactive({
  isOpen: true,
})

const selected = defineModel({
  type: [String, Number, Object, Boolean],

  get(v) {
    return typeof v === 'object' ? v : items.find(item => itemValue && item[itemValue] === v)
  },
  set(v) {
    return itemValue ? v[itemValue] : v
  },
})

function onOpen() {
  console.log('onOpen')
}
</script>

<style lang="scss">
  .k-select {
    @apply cursor-pointer text-gray-800 bg-white border border-gray-300 rounded-lg shadow-sm px-3 py-1.5 focus:outline-none focus:ring focus:ring-blue-500;
  }
</style>
