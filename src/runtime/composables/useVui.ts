import type { InjectionKey, VNode } from 'vue'
import { computed, getCurrentInstance, inject, toRefs, useSlots } from 'vue'
import { defaults, type VuiDefaultsOptions } from '../ui/defaults'
import type { VuiOptions, VuiState, BaseKeys, ComponentName, VuiComponentList, InferDefaults } from '#vui/types'
import { useAppConfig } from '#app'
import { useEmitAsProps } from '#vui/composables'
import componentPropKeys from '#vui/ui/props'

export const VUI_APP: InjectionKey<VuiState> = Symbol('vui:app')
export const VUI_CONFIG: InjectionKey<VuiOptions> = Symbol('vui:config')
export const VUI_UI_KEYS: BaseKeys = ['padless', 'rounded', 'shadow', 'size', 'variant', 'color', 'width', 'height', 'hover', 'aspect', 'divider', 'colorContent', 'layout', 'position', 'direction', 'active']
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
  if (!name) return ''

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

interface VuiBindOptions<T> {
  defaultProps?: T | Record<string, any>
  ifProps?: Array<[boolean | any, Partial<T | Record<string, any>>]>
  omit?: Array<keyof T>
  pick?: Array<keyof T>
  emit?: any
  inheritPropName?: string
}

export function useVuiPropsFilter<T extends Record<string, any>>(props: T, { defaultKeys = [], omit = [], pick = [] }: { [key: string]: Array<keyof T> }) {
  // const { type } = getCurrentInstance() || {}

  const items = Object.entries(props)
    .filter(([, value]) => value) // Filter empty values
    .filter(([key]) => defaultKeys.includes(key) || !omit.includes(key)) // Filter omit keys
    // .filter(([key]) => !key.match(/(Props|Loading|Icon|items|opened)$/)) // Filter props keys
    .filter(([key]) => defaultKeys.includes(key) || !pick.length || pick.includes(key)) // Filter pick keys

  return items
}

function getParentProps<T>(inheritPropName?: string) {
  try {
    const vm = getCurrentInstance()
    return (vm?.parent?.props && inheritPropName ? vm.parent.props[inheritPropName] : {}) as T
  }
  catch (error) {
    throw new Error(`[VUI] Error in getParentProps: ${error}`)
  }
}

export function useVuiPrepareProps<T>(props?: T, options?: VuiBindOptions<T>) {
  const { defaultProps = {}, omit = [], pick = [], ifProps = [], inheritPropName, emit } = options ?? {}

  const extraProps: any = ifProps.reduce((items, [status, trueProps]) => status ? { ...items, ...trueProps } : items, defaultProps) as T

  const emitProps = emit ? useEmitAsProps(emit) : {}
  const parentProps = getParentProps<T>(inheritPropName)

  return useVuiPropsFilter({ ...parentProps, ...props, ...emitProps, ...extraProps }, { defaultKeys: Object.keys(extraProps), omit, pick })
}
export function useVuiBind<T extends Record<string, any>>(propsInput?: T, options?: VuiBindOptions<T>): any {
  const { ui, ...props } = useVuiPrepareProps(propsInput, options)
    .reduce((items, [key, value]) => {
      if (VUI_UI_KEYS.includes(key)) {
        return { ...items, ui: [...(items['ui'] ?? []), `${key}:${value}`] }
      }
      return { ...items, [key]: value }
    }, {} as T)

  return { ...props, 'data-ui': ui?.join(' ') }
}

function useNullishFilter<T extends Record<string, any>>(propsSource: T, options: DataUiOptions<T> = {}) {
  const { propsIf = [], omit = [], pick, ...rest } = options

  const props = propsIf.reduce((items, [status, trueProps, falseProps]) => status ? { ...items, ...trueProps } : { ...items, ...falseProps }, propsSource.defaults || propsSource)

  return Object.entries({ ...props, ...rest }).filter(([, value]) => value).filter(([key]) => !omit.includes(key)).filter(([key]) => !pick || pick.includes(key))
}

interface DataUiOptions<T> {
  propsIf?: [boolean | any, Partial<T | Record<string, any>>?, Partial<T | Record<string, any>>?][]
  omit?: Array<LiteralUnion<keyof T>>
  pick?: Array<LiteralUnion<keyof T>>
}
export function useDataUi<T extends Record<string, any>>(propsSource: T, options: DataUiOptions<T> = {}) {
  return useNullishFilter(propsSource, options).map(([key, value]) => `${key}:${value}`).join(' ') || undefined
}

export function useDataFilter<T extends Record<string, any>>(propsSource: T, options: DataUiOptions<T> = {}) {
  return useNullishFilter(propsSource, options).reduce((items, [key, value]) => ({ ...items, ...{ [key]: value } }), {})
}

export function useVuiBindObject<T>(propsSource?: T, options?: Omit<VuiBindOptions<T>, 'returnType'>): any {
  return useVuiPrepareProps(propsSource, options).reduce((items, [key, value]) => ({ ...items, [key]: value }), {} as T)
}

export function useToRefsProps<T>(props: T) {
  return toRefs(computed(() => props))
}

export const useDataWithoutDefaults = (name: ComponentName, inputProps: any) => {
  return componentPropKeys[name].reduce((items, key) => ({ ...items, [key]: inputProps[key] || false }), {})
}
export function useCompareVNodeName(vnode: VNode, name: string) {
  console.log(vnode)

  return typeof vnode.type === 'object' && 'name' in vnode.type ? vnode.type.name === name : false
}

export const useDefaults = <T extends ComponentName>(name: T): InferDefaults<VuiComponentList[T]> => {
  const { options } = useVuiConfig()

  if (!options[name]) return {}

  const componentDefaults = Object.assign({}, options.Base as any || {}, options[name] || {})

  return Object.entries(componentDefaults).reduce((acc, [key, value]) => componentPropKeys[name]?.includes(key) ? { ...acc, [key]: value } : acc, {})
}
export const useWithoutDefaults = <T extends ComponentName>(name: T, props: VuiComponentList[T] = {}, options: DataUiOptions<T> = {}): VuiComponentList[T] => {
  const { options: config } = useVuiConfig()

  if (!config[name]) return {} as VuiComponentList[T]

  const componentDefaults = Object.assign({}, config.Base as any || {}, config[name] || {}, props || {})

  return useNullishFilter(componentDefaults, options).reduce((acc, [key, value]) => componentPropKeys[name]?.includes(key) ? { ...acc, [key]: props[key] as any || (typeof value === 'string' ? '' : value === true ? false : undefined) as any } : acc, {})
}
