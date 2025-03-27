import type { VuiComponentList } from '#vui/types'
import type { VuiIcons, VuiIconsAliases } from '#vui/composables/useVui'

export * from './vue'

export { VuiIcons }

export interface VuiState {
  header: boolean
  sidebar: boolean
  footer: boolean
}

export interface VuiOptions {
  options: Partial<VuiComponentList>
  icons: VuiIconsOptions
}

export interface VuiIconsOptions {
  provider: LiteralUnion<'mdi' | 'fa'>
  items: VuiIconsAliases
}

export type ComponentProps<T> =
  T extends new () => { $props: infer P } ? NonNullable<P> :
    T extends (props: infer P, ...args: any) => any ? P : {}
