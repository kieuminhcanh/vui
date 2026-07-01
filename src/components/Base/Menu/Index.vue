<template>
  <slot v-bind="{ id }" name="activator" />
  <div
    v-if="open && activeId === id"
    v-mouse-in-element="[
      ({ isOutside }) => (state.isOutside = isOutside),
      { eventFilter: motionControl.eventFilter },
    ]"
    class="v-menu"
    :data-ui="useDataUi({ position })"
    :style
    v-bind="$attrs"
  >
    <slot>
      <VBaseList :items="items" />
    </slot>
  </div>
</template>

<script lang="ts" setup>
import {
  useParentElement,
  useEventListener,
  type Fn,
  pausableFilter,
  useElementBounding,
} from "@vueuse/core";
import { onMounted, useId, useSlots, reactive } from "vue";
import { vMouseInElement } from "@vueuse/components";
import type { CSSProperties } from "vue";
import type { ListItem } from "#vui/types";
import { useDataUi, useContextMenuState } from "#vui/composables";

export interface PopoverProps {
  activator?: string;
  zIndex?: number;
  position?:
    | "top"
    | "bottom"
    | "left"
    | "right"
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "left-top"
    | "left-bottom"
    | "right-top"
    | "right-bottom";
  openOnHover?: boolean;
  delayOpen?: number;
  delayClose?: number;
  items: Array<ListItem | string>;
  width?: number | string;
  height?: number | string;
}

const { activator, position = "bottom", zIndex = 50, width } = defineProps<PopoverProps>();

const { open, activeId } = useContextMenuState();
const target = defineModel<HTMLElement | SVGElement | null>("target");
const style = reactive<CSSProperties>({ zIndex: zIndex });
const id = useId();
const slots = useSlots();
const state = reactive({
  isOutside: false,
});
const parent = useParentElement();
const motionControl = pausableFilter();

let removeDocumentListener: Fn | undefined;
defineOptions({ inheritAttrs: false });

function onOpen(e?: MouseEvent, id?: string) {
  open.value = true;
  activeId.value = id;
  const targetBounding = useElementBounding(target);

  if (activator === "body") {
    style.top = `${e?.clientY}px`;
    style.left = `${e?.clientX}px`;
    style.width = width ? `${width}px` : undefined;
  } else if (targetBounding) {
    style.top = `${targetBounding.y.value + targetBounding.height.value}px`;
    style.left = `${targetBounding.x.value}px`;
    style.width = `${width || targetBounding.width.value}px`;
  }

  removeDocumentListener = useEventListener(document, ["keydown", "click", "scroll"], (e) => {
    if (e.type === "keydown" && (e as KeyboardEvent).key === "Escape") {
      onClose();
      removeDocumentListener?.();
    } else if (state.isOutside) {
      removeDocumentListener?.();
      onClose();
      e.preventDefault();
    }
  });

  motionControl.resume();
}

function onClose() {
  if (activeId.value === id) {
    open.value = false;
    state.isOutside = false;
    motionControl.pause();
    activeId.value = undefined;
  }
}

onMounted(() => {
  target.value =
    activator === "parent"
      ? parent.value
      : (document.querySelector(slots.activator ? `#${id}` : activator!) as HTMLElement);
  if (!target.value) {
    console.error("No activator element found");
    return;
  }

  useEventListener(target.value, "contextmenu", (e: MouseEvent) => {
    e.preventDefault();
    onOpen(e, id);
    // setOpen(e, open.value)
  });
});
</script>

<style>
@reference "../../../styles/theme.css";

@layer base {
  .v-menu {
    @apply fixed bg-default rounded-lg shadow-md opacity-100!;
  }
}
</style>
