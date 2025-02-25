import type { InjectionKey } from 'vue'
import { inject, useSlots } from 'vue'
import { defaults, type VuiDefaultsOptions } from '../ui/defaults'
import type { VuiOptions, VuiState, BaseKeys } from '#vui/types'
import { useAppConfig } from '#app'

export const VUI_APP: InjectionKey<VuiState> = Symbol('vui:app')
export const VUI_CONFIG: InjectionKey<VuiOptions> = Symbol('vui:config')
export const VUI_UI_KEYS: BaseKeys = ['padless', 'rounded', 'shadow', 'size', 'variant', 'color', 'width', 'height', 'hover', 'aspect', 'divider', 'colorContent', 'layout', 'position', 'direction']
export const VUI_UI_IGNORE_KEYS = ['iconLoading']

export const useVui = () => inject(VUI_APP)

export const useVuiConfig = () => {
  // Use in dev mode
  const options: VuiDefaultsOptions = defaults
  return { options }

  // Use in production mode
  // return (typeof useAppConfig === 'function' ? useAppConfig().vui : inject(VUI_CONFIG)) as VuiOptions
}

export function useVuiIcon(name?: string) {
  if (!name) return '$empty'
  if (!name?.startsWith('$')) return name

  const icon = useAppConfig().vui.icons.items[name]
  const provider = useAppConfig().vui.icons.provider
  return `${provider}-${icon}`
}

export function useVuiSlotChildren(name = 'default') {
  const slots = useSlots()
  return slots[name] ? slots[name]() : []
}

export function useVuiSlotsChildren(...slotNames: Array<LiteralUnion<'default'>>) {
  return slotNames.map((name: string) => useVuiSlotChildren(name))
}

interface VuiBindOptions<T extends Record<string, any>, K extends Partial<T>> {
  defaultProps?: K
  ifProps?: Array<[boolean | undefined, Partial<T>]>
  omit?: Array<keyof T | keyof K>
  pick?: Array<keyof T | keyof K>
  returnType?: 'ui' | 'object'

  onlyVuiKeys?: boolean
}

export function useVuiPropsFilter<T extends Record<string, any>>(props: T, { defaultKeys = [], omit = [], pick = [] }: { [key: string]: Array<keyof T> }) {
  // const { type } = getCurrentInstance() || {}

  const items = Object.entries(props)
    .filter(([, value]) => value) // Filter empty values
    .filter(([key]) => defaultKeys.includes(key) || !omit.includes(key)) // Filter omit keys
    .filter(([key]) => !key.match(/(Props|Loading|Icon|items|opened)$/)) // Filter props keys
    .filter(([key]) => !pick.length || pick.includes(key)) // Filter pick keys

  return items
}

export function useVuiPrepareProps<T extends Record<string, any>, K extends Partial<T>>(props?: T, options?: VuiBindOptions<T, K>) {
  const { defaultProps = {}, omit = [], pick = [], ifProps = [] } = options ?? {}
  const extraProps = ifProps.reduce((items, [status, trueProps]) => status ? { ...items, ...trueProps } : items, defaultProps) as K

  return useVuiPropsFilter({ ...props, ...extraProps }, { defaultKeys: Object.keys(defaultProps), omit, pick })
}
export function useVuiBind<T extends Record<string, any>, K extends Partial<T>>(propsInput?: T, options?: VuiBindOptions<T, K>) {
  const { ui, ...props } = useVuiPrepareProps(propsInput, options)
    .reduce((items, [key, value]) => {
      if (VUI_UI_KEYS.includes(key)) {
        return { ...items, ui: [...(items['ui'] ?? []), `${key}:${value}`] }
      }
      return { ...items, [key]: value }
    }, {} as T)

  return { ...props, 'data-ui': ui?.join(' ') }
}

export function useVuiBindObject<T extends Record<string, any>, K extends Partial<T>>(props?: T, options?: Omit<VuiBindOptions<T, K>, 'returnType'>): any {
  return useVuiPrepareProps(props, options).reduce((items, [key, value]) => ({ ...items, [key]: value }), {} as T)
}
