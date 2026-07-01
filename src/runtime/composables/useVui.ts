import type { VNode } from "vue";
import { computed, getCurrentInstance, toRefs, useSlots } from "vue";
import { useEmitAsProps } from "#vui/composables";
import type { BaseProps } from "#vui/types";

export const VUI_UI_KEYS: LiteralUnion<keyof BaseProps>[] = [
  "padless",
  "rounded",
  "shadow",
  "size",
  "variant",
  "color",
  "width",
  "height",
  "hover",
  "aspect",
  "divider",
  "colorContent",
  "layout",
  "position",
  "direction",
  "active",
];
export const VUI_UI_IGNORE_KEYS = ["iconLoading"];

export function useVuiSlotChildren(name = "default") {
  const slots = useSlots();
  return slots[name] ? slots[name]() : [];
}

interface VuiBindOptions<T> {
  defaultProps?: T | Record<string, any>;
  ifProps?: Array<[boolean | any, Partial<T | Record<string, any>>]>;
  omit?: Array<keyof T>;
  pick?: Array<keyof T>;
  emit?: any;
  inheritPropName?: string;
}

export function useVuiPropsFilter<T extends Record<string, any>>(
  props: T,
  { defaultKeys = [], omit = [], pick = [] }: { [key: string]: Array<keyof T> },
) {
  // const { type } = getCurrentInstance() || {}

  const items = Object.entries(props)
    .filter(([, value]) => value) // Filter empty values
    .filter(([key]) => defaultKeys.includes(key) || !omit.includes(key)) // Filter omit keys
    // .filter(([key]) => !key.match(/(Props|Loading|Icon|items|opened)$/)) // Filter props keys
    .filter(([key]) => defaultKeys.includes(key) || !pick.length || pick.includes(key)); // Filter pick keys

  return items;
}

function getParentProps<T>(inheritPropName?: string) {
  try {
    const vm = getCurrentInstance();
    return (vm?.parent?.props && inheritPropName ? vm.parent.props[inheritPropName] : {}) as T;
  } catch (error) {
    throw new Error(`[VUI] Error in getParentProps: ${error}`);
  }
}

export function useVuiPrepareProps<T>(props?: T, options?: VuiBindOptions<T>) {
  const {
    defaultProps = {},
    omit = [],
    pick = [],
    ifProps = [],
    inheritPropName,
    emit,
  } = options ?? {};

  const extraProps: any = ifProps.reduce(
    (items, [status, trueProps]) => (status ? { ...items, ...trueProps } : items),
    defaultProps,
  ) as T;

  const emitProps = emit ? useEmitAsProps(emit) : {};
  const parentProps = getParentProps<T>(inheritPropName);

  return useVuiPropsFilter(
    { ...parentProps, ...props, ...emitProps, ...extraProps },
    { defaultKeys: Object.keys(extraProps), omit, pick },
  );
}
export function useVuiBind<T extends Record<string, any>>(
  propsInput?: T,
  options?: VuiBindOptions<T>,
): any {
  const { ui, ...props } = useVuiPrepareProps(propsInput, options).reduce((items, [key, value]) => {
    if (VUI_UI_KEYS.includes(key)) {
      return { ...items, ui: [...(items["ui"] ?? []), `${key}:${value}`] };
    }
    return { ...items, [key]: value };
  }, {} as T);

  return { ...props, "data-ui": ui?.join(" ") };
}

function useNullishFilter<T extends Record<string, any>>(
  propsSource?: T,
  options: DataUiOptions<T> = {},
) {
  const { propsIf = [], omit = [], pick, ...rest } = options;

  const props = propsIf.reduce(
    (items, [status, trueProps, falseProps]) =>
      status ? { ...items, ...trueProps } : { ...items, ...falseProps },
    propsSource || {},
  );

  return Object.entries({ ...props, ...rest })
    .filter(([, value]) => value)
    .filter(([key]) => !omit.includes(key))
    .filter(([key]) => !pick || pick.includes(key));
}

interface DataUiOptions<T> {
  propsIf?: [boolean | any, Partial<T | Record<string, any>>?, Partial<T | Record<string, any>>?][];
  omit?: Array<LiteralUnion<keyof T>>;
  pick?: Array<LiteralUnion<keyof T>>;
}
export function useDataUi<T extends Record<string, any>>(
  propsSource: T,
  options: DataUiOptions<T> = {},
) {
  return (
    useNullishFilter(propsSource, options)
      .map(([key, value]) => `${key}:${value}`)
      .join(" ") || undefined
  );
}

export function useDataFilter<T extends Record<string, any>>(
  propsSource?: T,
  options: DataUiOptions<T> = {},
) {
  return useNullishFilter(propsSource, options).reduce(
    (items, [key, value]) => ({ ...items, [key]: value }),
    {},
  );
}

export function useVuiBindObject<T>(
  propsSource?: T,
  options?: Omit<VuiBindOptions<T>, "returnType">,
): any {
  return useVuiPrepareProps(propsSource, options).reduce(
    (items, [key, value]) => ({ ...items, [key]: value }),
    {} as T,
  );
}

export function useToRefsProps<T>(props: T) {
  return toRefs(computed(() => props));
}

export function useCompareVNodeName(vnode: VNode, name: string) {
  return typeof vnode.type === "object" && "name" in vnode.type ? vnode.type.name === name : false;
}
