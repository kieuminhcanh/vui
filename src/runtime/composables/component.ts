import { defineComponent, h } from 'vue'

export type ExtractComponentProps<TComponent> =
  TComponent extends new () => {
    $props: infer P
  }
    ? P
    : never

interface BaseProps<TValue> {
  value: TValue
}
export function useGenericComponent<TValue = unknown>() {
  const wrapper = defineComponent((props) => {
    // Returning functions in `setup` means this is the render function
    return () => h(BaseGenericComponent, props)
  })
  return wrapper
}
