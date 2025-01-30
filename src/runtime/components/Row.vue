<template>
  <div class="row" v-bind="getBindData(props)">
    <slot />
  </div>
</template>

<script lang="ts" setup>
  import { getBindData } from '../utils'

  export interface RowProps {
    direction: 'row' | 'row-reverse' | 'column' | 'column-reverse'
  }

  const props = defineProps<RowProps>()
</script>

<style>
  @reference '../styles/main.scss'

  @layer base{
    @apply flex flex-row;

    &[data-direction='row-reverse'] {
      @apply flex-row-reverse;
    }

    &[data-direction='column'] {
      @apply flex-col;
    }

    &[data-direction='column-reverse'] {
      @apply flex-col-reverse;
    }

  }
</style>
