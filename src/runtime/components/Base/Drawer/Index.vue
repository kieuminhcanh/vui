<template>
  <slot name="activator" v-bind="{ open: onOpen, close: onClose, toggle: onToggle }" />
  <VBaseOverlay
    v-model="modelValue"
    :style="style"
    v-bind="{ duration, hideBackdrop, zIndex, target }"
  >
    <Transition
      appear
      :enter-active-class="drawerAnimate"
      :style="{ 'animation-duration': `${duration}ms` }"
    >
      <VBase class="v-drawer" v-bind="useDataFilter({ rounded, shadow, size, ...$attrs })">
        <slot v-bind="{ open: onOpen, close: onClose, toggle: onToggle }" />
      </VBase>
    </Transition>
  </VBaseOverlay>
</template>

<script lang="ts" setup>
import { computed, onMounted } from "vue";
import { useEventListener, useParentElement, type Fn } from "@vueuse/core";
import type { CSSProperties } from "vue";
import type { BaseAnimate, BaseProps, OverlayProps } from "#vui/types";
import { useDataFilter } from "#vui/composables";

export interface DrawerProps
  extends BaseProps, Pick<OverlayProps, "duration" | "hideBackdrop" | "zIndex"> {
  activator?: string;
  position?: LiteralUnion<"top" | "bottom" | "left" | "right" | "center">;
  animate?: BaseAnimate;
}

const { activator, position = "center", animate, duration = 150 } = defineProps<DrawerProps>();
const modelValue = defineModel({ type: Boolean });
const parent = useParentElement();
defineOptions({
  inheritAttrs: false,
});

const target = computed(() => (activator === "parent" ? undefined : activator));
const drawerAnimate = computed<BaseAnimate>(() => {
  if (animate) return animate;
  switch (position) {
    case "left":
      return "animate-slide-in-left";
    case "right":
      return "animate-slide-in-right";
    case "top":
      return "animate-slide-in-top";
    case "bottom":
      return "animate-slide-in-bottom";
    default:
      return "animate-fade-in";
  }
});

const style = computed<CSSProperties>(() => {
  switch (position) {
    case "left":
    case "start":
      return {
        display: "flex",
        flexDirection: "row",
        justifyContent: "stretch",
      };
    case "right":
    case "end":
      return {
        display: "flex",
        flexDirection: "row-reverse",
        justifyContent: "stretch",
      };
    case "top":
      return {
        display: "flex",
        flexDirection: "column",
        justifyContent: "stretch",
      };
    case "bottom":
      return {
        display: "flex",
        flexDirection: "column-reverse",
        justifyContent: "stretch",
      };
    default:
      return {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      };
  }
});

let removeKeydownListener: Fn | undefined;

function onOpen() {
  modelValue.value = true;
  removeKeydownListener = useEventListener(document, "keydown", (e) => {
    if (e.key === "Escape") {
      onClose();
    }
  });
}

function onClose() {
  modelValue.value = false;
  removeKeydownListener?.();
}

function onToggle() {
  if (modelValue.value) onClose();
  else onOpen();
}

onMounted(() => {
  if (activator === "parent") {
    parent.value?.addEventListener("click", onToggle);
    parent.value?.style.setProperty("cursor", "pointer");
  }
});
</script>

<style>
@reference "../../../styles/theme.css";

@layer base {
  .v-drawer {
    @apply bg-default;
  }
}
</style>
