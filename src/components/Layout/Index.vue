<template>
  <VBase
    class="v-layout"
    v-bind="{ height, layout }"
    :style="{
      gridTemplateAreas: areas?.map((area) => `'${area}'`)?.join(' '),
      gridTemplateColumns: columns?.join(' '),
      gridTemplateRows: rows?.join(' '),
    }"
  >
    <template
      v-for="vnode in $slots.default?.().at(0)?.children as VNode[] | undefined"
      :key="vnode.key"
    >
      <component v-bind="vnode.props" :is="vnode" is-layout-item />
    </template>
  </VBase>
</template>

<script lang="ts" setup>
import type { VNode } from "vue";
import type { BaseHeight } from "#vui/types";

export interface LayoutProps {
  layout?: "basic" | "custom";
  areas?: string[];
  columns?: string[];
  rows?: string[];
  height?: BaseHeight;
}

const { layout = "basic" } = defineProps<LayoutProps>();
</script>

<style>
@reference "../../styles/theme.css";

@layer base {
  .v-layout {
    @apply grid;

    &[layout="basic"] {
      grid-template:
        "layout-top layout-top layout-top" auto
        "layout-left main layout-right" 1fr
        "layout-bottom layout-bottom layout-bottom" auto
        / auto 1fr auto;
    }

    &[layout="custom"] {
      @apply grid;
    }
  }
}
</style>
