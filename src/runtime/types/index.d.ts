import type { AliasIcons } from '#vui/utils/icons'

declare module 'nuxt/schema' {
  interface AppConfigInput {
    vui: VuiConfig
  }

  interface AppConfig {
    vui: VuiConfig
  }
}

/**
 * Export relative types
 */
export * from './link'

/**
 * Export all group components
*/
export * from '../components/Accordion/List.vue'
export * from '../components/Accordion/Item.vue'
export * from '../components/Avatar/Index.vue'
export * from '../components/Avatar/Group.vue'
export * from '../components/Base/Element.vue'
export * from '../components/Base/Content.vue'
export * from '../components/Breadcrumbs/Index.vue'
export * from '../components/Breadcrumbs/Item.vue'
export * from '../components/List/Index.vue'
export * from '../components/List/Item.vue'
export * from '../components/Transition/Collapse.vue'
export * from '../components/Transition/Slide.vue'

/**
 * Export all single components
*/
export * from '../components/App.vue'
export * from '../components/Badge.vue'
export * from '../components/Button.vue'
export * from '../components/Card.vue'
export * from '../components/Chip.vue'
export * from '../components/Col.vue'
export * from '../components/Container.vue'
export * from '../components/Content.vue'
export * from '../components/Form.vue'
export * from '../components/Icon.vue'
export * from '../components/Link.vue'
export * from '../components/Main.vue'
export * from '../components/Navbar.vue'
export * from '../components/Row.vue'
export * from '../components/Select.vue'
export * from '../components/Sheet.vue'
export * from '../components/Sidebar.vue'

export type BaseVariant = 'text' | 'outlined' | 'solid' | 'tonal'
export type BaseColor = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
export type BaseDivider = 'x' | 'y' | 'both'
export type BaseWidth = 'auto' | 'full' | 'screen'
export type BaseHeight = 'auto' | 'full' | 'screen'
export type BaseSize = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type BaseShadow = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'inner' | 'outline'
export type BaseRounded = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
export type BaseTag = 'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav'

export interface VuiState {
  header: boolean
  sidebar: boolean
  footer: boolean
}

export interface VuiConfig {
  icons: AliasIcons
}
export type StrictOmit<T, K extends keyof T> = Omit<T, K>
