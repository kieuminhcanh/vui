<template>
  <VBaseFormInput
    :contenteditable="contenteditable"
    v-bind="{ ...props, clearable: isClearable, endIcon: !state.opened ? '$expand' : '$collapse' }"
    class="cursor-pointer *:cursor-pointer"
    @clear="onClear"
    @click.stop="onClick"
    @keydown.up="onSelectIndex(false)"
    @keydown.down="onSelectIndex(true)"
    @keydown.esc="onBlur"
  >
    <div class="text-start" :class="{ placeholder: placeholder && isEmpty }">
      <template v-if="isEmpty">
        {{ placeholder }}
      </template>
      <template v-else-if="!Array.isArray(selected)">
        {{ selectedItems }}
      </template>
      <template v-else-if="!chip">
        {{ selectedItems.join(", ") }}
      </template>
      <template v-else>
        <template v-for="item in selected" :key="item">
          <VBaseChip
            :text="items[item].text || items[item]"
            closable
            size="xs"
            @close.stop="onSelect(item)"
          />
        </template>
      </template>
    </div>
    <input v-model="selected" hidden type="text" class="hidden" />
    <template #popup="{ el }">
      <VBaseList v-if="state.opened" v-on-click-outside="[() => onBlur(), { ignore: [el] }]">
        <template v-for="(item, index) in items" :key="index">
          <VBaseListItem
            v-bind="{ size, color: 'default', ...(isObjectItems ? item : undefined) }"
            :active="
              index === state.index ||
              (Array.isArray(selected) ? selected.includes(index) : selected === index)
            "
            :subtitle="item.email"
            :text="item.text || item"
            :size="size"
            @click.stop="onSelect(index)"
          />
        </template>
      </VBaseList>
    </template>
  </VBaseFormInput>
</template>

<script setup lang="ts">
import { reactive, computed } from "vue";
import { vOnClickOutside } from "@vueuse/components";

import type { BaseInputProps } from "#vui/types";

export interface SelectItem {
  value: string | number;
  label: string;
}

export interface SelectProps extends Omit<BaseInputProps, "type"> {
  items?: Array<any>;
  multiple?: boolean;
  chip?: boolean;
  itemValue?: string;
  itemText?: string;
  returnObject?: boolean;
}

const emit = defineEmits(["open", "close"]);

const {
  contenteditable = true,
  items = [],
  multiple,
  clearable,
  itemValue,
  itemText,
  returnObject,
  ...props
} = defineProps<SelectProps>();

const state = reactive({
  opened: false,
  itemValue: "",
  index: -1,
  keep: false,
});

const modelValue = defineModel<string | number | object | Array<string | number | object>>();

const selected = computed({
  get: () => {
    if (!modelValue.value) {
      return multiple ? [] : undefined;
    }

    const findIndex = (item: any) => {
      if (isObjectItems.value) {
        return items.findIndex((i) => i[itemValue!] === (returnObject ? item[itemValue!] : item));
      }
      return items.findIndex((i) => i === item);
    };

    if (Array.isArray(modelValue.value)) {
      return modelValue.value.map(findIndex);
    }
    return findIndex(modelValue.value);
  },
  set: (value) => {
    const mapValue = (v?: number) => {
      if (v === undefined) {
        return undefined;
      }
      const item = items[v];
      if (isObjectItems.value) {
        return returnObject ? item : item[itemText!];
      }
      return item;
    };

    if (Array.isArray(value)) {
      modelValue.value = value.map(mapValue);
    } else {
      modelValue.value = mapValue(value);
    }
  },
});

const isEmpty = computed(
  () =>
    selected.value === undefined || (Array.isArray(selected.value) && selected.value.length === 0),
);
const isClearable = computed(() => clearable && !isEmpty.value);
const isObjectItems = computed(() => items.every((item) => typeof item === "object"));

const selectedItems = computed(() => {
  if (selected.value === undefined) {
    return undefined;
  }

  const getItem = (index: number) => items[index];
  const getText = (item: any) => (isObjectItems.value ? item[itemText!] : item);

  if (Array.isArray(selected.value)) {
    return selected.value.map(getItem).map(getText);
  }

  return getText(getItem(selected.value));
});

function onBlur() {
  onOpen(false);
}

function onClick() {
  if (state.index > -1) {
    return onSelect(items[state.index]);
  }

  onOpen(!state.opened);
}

function onOpen(opened = true) {
  state.opened = opened;
  if (opened) {
    emit("open");
  } else {
    emit("close");
  }
}

function onSelect(index: number) {
  if (multiple) {
    if (Array.isArray(selected.value)) {
      if (selected.value.includes(index)) {
        selected.value = selected.value.filter((v) => v !== index);
      } else {
        selected.value = [...selected.value, index];
      }
    } else {
      selected.value = [index];
    }
  } else {
    selected.value = index;
  }
  state.index = -1;
  if (!multiple) {
    onOpen(false);
  }
}

function onSelectIndex(next: boolean) {
  if (next) {
    state.index = Math.min(state.index + 1, items.length - 1);
  } else {
    state.index = Math.max(state.index - 1, 0);
  }
}

function onClear() {
  if (Array.isArray(selected.value)) {
    selected.value = [];
  } else {
    selected.value = undefined;
  }
}
</script>

<style>
@reference '../../../styles/theme.css';

@layer base {
  /* .v-input-items {
      @apply ;
    } */
}
</style>
