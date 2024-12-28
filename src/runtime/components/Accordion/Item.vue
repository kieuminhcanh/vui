<template>
  <KCard class="rounded-none shadow-none">
    <template #header>
      <button class="flex items-center w-full" @click="toggle(index)">
        <div class="grow justify-items-start space-y-2">
          <h2 class="text-lg font-semibold">
            {{ title }}
          </h2>
          <span class="text-sm text-gray-500">
            {{ subtitle }}
          </span>
        </div>
        <Icon :name="!isExpand ? 'i-material-symbols-light:add' : 'i-material-symbols-light:remove'" />
      </button>
    </template>

    <template v-if="isExpand" #default>
      <slot>
        {{ content }}
      </slot>
    </template>
  </KCard>
</template>

<script lang="ts" setup>
import type { Ref } from 'vue'
import { computed, inject } from 'vue'

const { opened = false } = defineProps<{
  title?: string
  subtitle?: string
  content?: string
  opened?: boolean
}>()

console.log(opened)

const items = inject('items') as Ref<boolean[]>
const add = inject('add') as (value: boolean) => number
const toggle = inject('toggle') as (index: number) => void
const index = add(opened)

const isExpand = computed(() => Boolean(items.value[index]))
</script>

<style lang="scss"></style>
