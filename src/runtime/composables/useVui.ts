import type { InjectionKey } from 'vue'
import { inject, useSlots } from 'vue'
import { defaults, type VuiDefaultsOptions } from '../ui/defaults'
import type { VuiOptions, VuiState, BaseKeys, VuiComponentName, VuiComponents, VuiComponentDefaults } from '#vui/types'
import { useAppConfig } from '#app'

export const VUI_APP: InjectionKey<VuiState> = Symbol('vui:app')
export const VUI_CONFIG: InjectionKey<VuiOptions> = Symbol('vui:config')
export const VUI_UI_KEYS: BaseKeys = ['rounded', 'shadow', 'size', 'variant', 'color', 'width', 'height', 'hover', 'aspect', 'divider', 'colorContent', 'layout', 'position']

export interface AppLayoutItem {
  position: string
  order: number
  id: string
}

interface AppLayoutEvents {
  addLayoutItem: (item: AppLayoutItem) => void
  updateLayoutItem: (id: string, item: AppLayoutItem) => void
}
export const VUI_APP_LAYOUT_ITEMS: InjectionKey<AppLayoutEvents> = Symbol('app:AppLayoutItems')
export const VUI_UI_IGNORE_KEYS = ['iconLoading']
export const useVui = () => inject(VUI_APP)
export const useAppLayoutEvents = () => inject(VUI_APP_LAYOUT_ITEMS, {} as AppLayoutEvents)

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

export async function useVuiComponentDefaults<T extends VuiComponentName>(name: T): VuiComponentDefaults<VuiComponents[T]> {
  // console.log(props)
  const { options } = useVuiConfig()

  const data: VuiComponentDefaults<VuiComponents[T]> = Object.assign({}, options.Base as any || {}, options[name] || {})

  const components = import.meta.glob('../**/*.vue', { import: 'default' })
  const defaults = Object.keys(components).reduce(path => path, {})
  console.log(defaults)

  return data
}

export function useVuiSlotChildren(name = 'default') {
  const slots = useSlots()
  return slots[name] ? slots[name]() : []
}

export function useVuiSlotsChildren(...slotNames: Array<LiteralUnion<'default'>>) {
  return slotNames.map((name: string) => useVuiSlotChildren(name))
}

interface VuiBindOptions<T extends Record<string, any>> {
  defaultProps?: Partial<T>
  ifProps?: Array<[boolean | undefined, Partial<T>]>
  omit?: Array<keyof T | string>
  pick?: Array<keyof T | string>
  returnType?: 'ui' | 'object'

  onlyVuiKeys?: boolean
}

function useVuiBindItem(items: any, [key, value]: [string, any], returnType: 'ui' | 'object') {
  if (returnType === 'ui' && VUI_UI_KEYS.includes(key)) {
    return { ...items, [`ui-${key}`]: value }
  }
  return { ...items, [key]: value }
}
export function useVuiBind<T extends Record<string, any>>(props?: T, options?: VuiBindOptions<T>): T {
  const { defaultProps = {}, omit = [], pick = [], ifProps = [], returnType = 'ui' } = options ?? {}
  const extraProps = ifProps.reduce((items, [status, trueProps]) => status ? { ...items, ...trueProps } : items, defaultProps)

  return Object.entries({ ...props, ...extraProps })
    .filter(([, value]) => value) // Filter empty values
    .filter(([key]) => !omit.includes(key)) // Filter omit keys
    // .filter(([key]) => !VUI_UI_IGNORE_KEYS.includes(key)) // Filter ignore keys
    .filter(([key]) => !key.match(/(Props|Loading|Icon|items|opened)$/)) // Filter props keys
    .filter(([key]) => !pick.length || pick.includes(key) || Object.keys(extraProps).includes(key)) // Filter pick keys
    .reduce((items, [key, value]) => {
      return useVuiBindItem(items, [key, value], returnType)
    }, {} as T)
}

export function useVuiBindObject<T extends Record<string, any>>(props?: T, options?: Omit<VuiBindOptions<T>, 'returnType'>): any {
  return useVuiBind(props, { ...options, returnType: 'object', onlyVuiKeys: false })
}
