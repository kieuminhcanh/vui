import type { SetupContext, VNode } from "vue";

export function useComponentChildren(
  slots: SetupContext["slots"],
  name: string = "default",
): VNode[] {
  const slot = slots[name];
  return slot ? slot() : [];
}
