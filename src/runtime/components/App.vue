<template>
  <div class="app" :data-layout="layout">
    <template v-if="layout === 'basic'">
      <slot :class="ui?.header" name="header" />
      <KMain :class="ui?.main">
        <slot name="sidebar" />
        <KMain v-if="$slots.default" :class="ui?.main">
          <slot />
        </KMain>
      </KMain>
      <slot :class="ui?.footer" name="footer" />
    </template>
    <template v-else-if="layout === 'advanced'">
      <slot name="sidebar" />
      <KMain :class="ui?.main">
        <slot :class="ui?.header" name="header" />
        <KMain v-if="$slots.default" :class="ui?.main">
          <slot />
        </KMain>
        <slot :class="ui?.footer" name="footer" />
      </KMain>
    </template>
    <template v-else-if="layout === 'custom'">
      <slot :class="ui?.header" name="header" />
      <slot name="sidebar" />
      <slot />
      <slot :class="ui?.footer" name="footer" />
    </template>
  </div>
</template>

<script lang="ts" setup>
const { layout = 'basic' } = defineProps<{
  layout?: 'basic' | 'advanced' | 'custom'
  ui?: {
    app: string
    header: string
    main: string
    footer: string
  }
}>()
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
    .app {
      @apply h-screen w-screen flex overflow-hidden;

      &[data-layout="basic"] {
        @apply flex-col;

        >main {
          @apply grow flex flex-row justify-between;

          >main {
            @apply flex-auto;
          }
        }
      }

      &[data-layout="advanced"] {
        @apply flex-row;

        >main {
          @apply grow flex flex-col;

          >main {
            @apply flex-auto;
          }
        }
      }

      &[data-layout="custom"] {

      }
    }

  }
</style>
