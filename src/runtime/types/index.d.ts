import type { VuiOptions } from './vui'

export * from './vui'

declare global {
  type LiteralUnion<T extends string | number | symbol> = T | (string & {})
}

declare module 'nuxt/schema' {
  interface AppConfigInput {
    vui: VuiOptions
  }

  interface AppConfig {
    vui: VuiOptions
  }
}

declare module 'vue' {
  interface ComponentOptionsBase {
    name?: string
  }
  interface CSSProperties {
    [key: `--${string}`]: string
  }
}

// #region Export all base types
export * from './base'
// #endregion

// #region Export all components

export * from '../components/Accordions/Index.vue'
export * from '../components/Accordions/Item.vue'
export * from '../components/Alert/Index.vue'
export * from '../components/App/Index.vue'
export * from '../components/App/Header.vue'
export * from '../components/App/Main.vue'
export * from '../components/App/Footer.vue'
export * from '../components/Avatar/Index.vue'
export * from '../components/Avatar/Group.vue'
export * from '../components/Backdrop/Index.vue'
export * from '../components/Badge/Index.vue'
export * from '../components/Base/Index.vue'
export * from '../components/Base/Content.vue'
export * from '../components/Base/Item.vue'
export * from '../components/Base/Input.vue'
export * from '../components/Base/Wrap.vue'
export * from '../components/Breadcrumbs/Index.vue'
export * from '../components/Breadcrumbs/Item.vue'
export * from '../components/Button/Index.vue'
export * from '../components/Button/Group.vue'
export * from '../components/Card/Index.vue'
export * from '../components/Carousel/Index.vue'
export * from '../components/Chip/Index.vue'
export * from '../components/Checkbox/Index.vue'
export * from '../components/Col/Index.vue'
export * from '../components/Container/Index.vue'
export * from '../components/Dock/Index.vue'
export * from '../components/Drawer/Index.vue'
export * from '../components/Form/Index.vue'
export * from '../components/Form/Group.vue'
export * from '../components/Icon/Index.vue'
export * from '../components/Image/Index.vue'
export * from '../components/Input/Index.vue'
export * from '../components/Link/Index.vue'
export * from '../components/List/Index.vue'
export * from '../components/List/Item.vue'
export * from '../components/Main/Index.vue'
export * from '../components/Menu/Index.vue'
export * from '../components/Modal/Index.vue'
export * from '../components/Navbar/Index.vue'
export * from '../components/Overlay/Index.vue'
export * from '../components/Progress/Index.vue'
export * from '../components/Popover/Index.vue'
export * from '../components/Row/Index.vue'
export * from '../components/Select/Index.vue'
export * from '../components/Sheet/Index.vue'
export * from '../components/Sidebar/Index.vue'
export * from '../components/Table/Index.vue'
export * from '../components/Textarea/Index.vue'
export * from '../components/Tooltip/Index.vue'
export * from '../components/Transition/Collapse.vue'
export * from '../components/Transition/Slide.vue'
export * from '../components/Transition/Fade.vue'
// #endregion
