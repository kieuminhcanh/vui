/* eslint-disable */
// @ts-nocheck - This is a generated file. Do not modify this file manually.

import { useVuiConfig } from "#vui/composables"

import type { /** TYPE-IMPORTS */ } from '#vui/types'

export type VuiComponentName = keyof VuiComponents

export interface VuiComponents { /** COMPONENTS-PROPS */ }

export const COMPONENTS_KEYS: Record<LiteralUnion<VuiComponentName>, string[]> = { /** COMPONENTS-KEYS */ }

export const useVuiDefaults = <T extends keyof VuiComponents>(name: T): InferDefaults<LooseRequired<VuiComponents[T]>> => {
  const { options } = useVuiConfig()

  const componentDefaults = Object.assign({}, options.Base as any || {}, options[name] || {})

  return Object.entries(componentDefaults).reduce((acc, [key, value]) => {
    if (COMPONENTS_KEYS[name].includes(key)) {
      acc[key] = value
    }
    return acc
  }, {} as InferDefaults<LooseRequired<VuiComponents[T]>>)
}
