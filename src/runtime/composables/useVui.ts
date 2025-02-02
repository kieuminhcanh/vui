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
  return Object.entries(props)
    .filter(([key, value]) => value && VUI_DATA_ATTRS.includes(key))
    .concat(Object.entries(extraProps))
    .map(([key, value]) => `${key}-${value}`)
    .join(' ')
}
