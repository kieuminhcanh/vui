import { ref } from "vue";

const open = ref(false);
const activeId = ref<string>();

export function useContextMenuState() {
  return { open, activeId };
}
