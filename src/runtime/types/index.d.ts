import type { VuiOptions } from './vui'

export * from './vui'

declare global {
  type LiteralUnion<T extends string> = T | (string & {})
}

declare module 'nuxt/schema' {
  interface AppConfigInput {
    vui: VuiOptions
  }

  interface AppConfig {
    vui: VuiOptions
  }
}

// #region Export all base types
export * from './base'
export * from './components'
// #endregion

// #region Export all base types

// #endregion

// #region Export all group components

export * from '../components/App/Index.vue'
export * from '../components/App/Header.vue'
export * from '../components/App/Main.vue'
export * from '../components/App/Footer.vue'

export * from '../components/Accordions/Index.vue'
export * from '../components/Accordions/Item.vue'
export * from '../components/Avatar/Index.vue'
export * from '../components/Avatar/Group.vue'
export * from '../components/Base/Content.vue'
export * from '../components/Breadcrumbs/Index.vue'
export * from '../components/Breadcrumbs/Item.vue'
export * from '../components/List/Index.vue'
export * from '../components/List/Item.vue'
export * from '../components/Transition/Collapse.vue'
export * from '../components/Transition/Slide.vue'
// #endregion

// #region Export all single components
export * from '../components/Alert.vue'
export * from '../components/Badge.vue'
export * from '../components/Button/Index.vue'
export * from '../components/Button/Group.vue'
export * from '../components/Card.vue'
export * from '../components/Chip.vue'
export * from '../components/Col.vue'
export * from '../components/Container.vue'
export * from '../components/Content.vue'
export * from '../components/Form.vue'
export * from '../components/Icon.vue'
export * from '../components/Image.vue'
export * from '../components/Link.vue'
export * from '../components/Main.vue'
export * from '../components/Navbar.vue'
export * from '../components/Row.vue'
export * from '../components/Select.vue'
export * from '../components/Sheet.vue'
export * from '../components/Sidebar.vue'
// #endregion
