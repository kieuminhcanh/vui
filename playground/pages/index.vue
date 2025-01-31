<template>
  <KContainer>
    <KRow>
      <KButton @click="state.header = !state?.header ">
        Header
      </KButton>
      <KButton @click="state.sidebar = !state?.sidebar ">
        Sidebar
      </KButton>
      <KButton @click="state.footer = !state?.footer ">
        Footer
      </KButton>
    </KRow>
  </KContainer>
  <KContainer>
    <KRow
      layout="grid"
      class="grid-cols-3"
    >
      <KButton @click="state.header = !state?.header ">
        Header
      </KButton>
      <KButton @click="state.sidebar = !state?.sidebar ">
        Sidebar
      </KButton>
      <KButton @click="state.footer = !state?.footer ">
        Footer
      </KButton>
    </KRow>
  </KContainer>
</template>

<script lang="ts" setup>
import { inject } from 'vue'

import type { AppState } from 'vui/types'

const state = inject<AppState>('app')
</script>

<style lang="scss">

</style>
