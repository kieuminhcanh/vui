import type { VNode } from "vue";
import { useSlots } from "vue";

export function useVuiSlotChildren(name = "default") {
  const slots = useSlots();
  return slots[name] ? slots[name]() : [];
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

export function useCompareVNodeName(vnode: VNode, name: string) {
  return typeof vnode.type === "object" && "name" in vnode.type ? vnode.type.name === name : false;
}
