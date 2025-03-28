import type { ComponentName } from '../types'
import type { VuiDefaultsOptions } from './defaults'
import type { VuiIconsOptions } from './icons'
import * as props from './props'

const componentPropKeys = props as Record<ComponentName, string[]>

export { componentPropKeys }
export interface VuiOptions {
  options: VuiDefaultsOptions
  icons: VuiIconsOptions
}

export type { VuiDefaultsOptions, VuiIconsOptions }
