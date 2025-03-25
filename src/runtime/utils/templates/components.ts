/* eslint-disable */
// @ts-nocheck - This is a generated file. Do not modify this file manually.

import { useVuiConfig } from "#vui/composables"

import type { InferDefaults, /** TYPE-IMPORTS */ } from '#vui/types'

import props from "#vui/ui/props.json";


export type VuiComponentName = keyof VuiComponents

interface BaseComponent{
  Base: BaseProps
}
export interface VuiComponents extends BaseComponent { /** COMPONENTS-PROPS */ }

export const COMPONENTS_KEYS: Record<LiteralUnion<keyof VuiComponents>, string[]> = props

export const useVuiDefaults = <T extends keyof VuiComponents>(name: T): InferDefaults<VuiComponents[T]> => {
  const { options } = useVuiConfig()

  const componentDefaults = Object.assign({}, options.Base as any || {}, options[name] || {})

  return Object.entries(componentDefaults).reduce((acc, [key, value]) => {
    if (COMPONENTS_KEYS[name].includes(key)) {
      acc[key] = value
    }
    return acc
  }, {} as InferDefaults<VuiComponents[T]>)
}
