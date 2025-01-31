<template>
  <div
    class="app"
    :data-layout="layout"
  >
    <template v-if="layout === 'basic'">
      <slot
        v-if="state.header"
        name="header"
      />
      <KMain
        :class="ui?.main"
        class="flex"
      >
        <slot
          v-if="state.sidebar"
          name="sidebar"
        />
        <KMain
          v-if="$slots.default"
          :class="ui?.main"
          class="flex-auto"
        >
          <slot />
        </KMain>
      </KMain>
      <slot
        v-if="state.footer"
        :class="ui?.footer"
        name="footer"
      />
    </template>
    <template v-else-if="layout === 'advanced'">
      <slot name="sidebar" />
      <KMain :class="ui?.main">
        <slot
          :class="ui?.header"
          name="header"
        />
        <KMain
          v-if="$slots.default"
          :class="ui?.main"
        >
          <slot />
        </KMain>
        <slot
          :class="ui?.footer"
          name="footer"
        />
      </KMain>
    </template>
    <template v-else-if="layout === 'custom'">
      <slot
        :class="ui?.header"
        name="header"
      />
      <slot name="sidebar" />
      <slot />
      <slot
        :class="ui?.footer"
        name="footer"
      />
    </template>
  </div>
</template>

<script lang="ts" setup>
import { provide, reactive } from 'vue'

export interface AppState {
  header: boolean
  sidebar: boolean
  footer: boolean
}

export interface AppUiClasses {
  app?: string
  header?: string
  main?: string
  footer?: string
}

export interface AppProps {
  layout?: 'basic' | 'advanced' | 'custom'
  ui?: AppUiClasses
}

const { layout = 'basic' } = defineProps<AppProps>()

const state = reactive<AppState>({
  header: true,
  sidebar: true,
  footer: false,
})

provide('app', state)
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
    .app {
      @apply flex;

      &[data-layout="basic"] {
        @apply flex-col;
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

      &[data-layout="custom"] {}
    }

  }
</style>
