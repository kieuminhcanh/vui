<template>
  <div class="h-screen w-screen flex justify-center items-center">
    <div class="h-100 w-100 space-y-10">
      <VButton variant="outlined" color="primary" @click="modelValue=!modelValue">
        {{ modelValue }}
      </VButton>
      <VBaseWrap :wrap-if="modelValue">
        <template #wrapper>
          <VBase variant="solid" color="error" class="w-100 h-100">
            Hello
            <VBase variant="solid" color="success" class="w-50 h-50">
              <slot />
            </VBase>
          </VBase>
        </template>
        <h1>Hello world</h1>
      </VBaseWrap>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const modelValue = defineModel({ type: Boolean })
</script>
