import type { InjectionKey } from 'vue'
import { inject } from 'vue'
import type { VuiConfig, VuiState } from '#vui/types'
import { useAppConfig } from '#app'

export const VUI_APP: InjectionKey<VuiState> = Symbol('vui:app')
export const VUI_CONFIG: InjectionKey<VuiConfig> = Symbol('vui:config')

export const VUI_DATA_ATTRS = ['rounded', 'shadow', 'size', 'variant', 'color', 'width', 'height', 'hover']
export const useVui = () => {
  return inject(VUI_APP)
}

export const useVuiConfig = () => {
  return (typeof useAppConfig === 'function' ? useAppConfig().vui : inject(VUI_CONFIG)) as VuiConfig
}

export function useVuiData(props: Record<string, any>, extraProps: Record<string, any> = {}) {
  return Object.entries({ ...props, ...extraProps })
    .filter(([, value]) => Boolean(value))
    .filter(([key]) => VUI_DATA_ATTRS.includes(key) || Object.hasOwn(extraProps, key))
    .map(([key, value]) => `${key}-${value}`)
    .join(' ')
}

export function useVuiDataIf(props: Record<string, any>, extraProps: Record<string, any> = {}, ...conditionProps: [boolean, Record<string, any>][]) {
  const _conditionProps = conditionProps.reduce((items, item) => {
    const [condition, _props] = item
    if (item.length < 2 || !condition) return items
    return { ...items, ..._props }
  }, {} as Record<string, any>)
  return useVuiData(props, { ...extraProps, ..._conditionProps })
}

export function useVuiDataFilter(props: Record<string, any>) {
  return Object.entries(props)
    .filter(([, value]) => Boolean(value) && value !== false)
    .reduce((items, [key, value]) => {
      return { ...items, [key]: value }
    }, {})
}
