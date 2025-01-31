export * from '@/src/runtime/components/Accordion/List.vue'
export * from '@/src/runtime/components/Accordion/Item.vue'
export * from '@/src/runtime/components/App.vue'
export * from '@/src/runtime/components/Avatar.vue'
export * from '@/src/runtime/components/Badge.vue'
export * from '@/src/runtime/components/Button.vue'
export * from '@/src/runtime/components/Card.vue'
export * from '@/src/runtime/components/Checkbox.vue'
export * from '@/src/runtime/components/Chip.vue'
export * from '@/src/runtime/components/Col.vue'
export * from '@/src/runtime/components/Container.vue'
export * from '@/src/runtime/components/Content.vue'
export * from '@/src/runtime/components/Form.vue'
export * from '@/src/runtime/components/Link.vue'
export * from '@/src/runtime/components/List/Index.vue'
export * from '@/src/runtime/components/List/Item.vue'
export * from '@/src/runtime/components/Main.vue'
export * from '@/src/runtime/components/Navbar.vue'
export * from '@/src/runtime/components/Row.vue'
export * from '@/src/runtime/components/Select.vue'
export * from '@/src/runtime/components/Sheet.vue'
export * from '@/src/runtime/components/Sidebar.vue'
export * from '@/src/runtime/components/Transition/Collapse.vue'
export * from '@/src/runtime/components/Transition/Slide.vue'

export type BaseVariant = 'text' | 'outlined' | 'solid' | 'tonal'
export type BaseColor = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
export type BaseDivider = 'x' | 'y' | 'both'
export type BaseWidth = 'auto' | 'full' | 'screen' | number | string
export type BaseHeight = 'auto' | 'full' | 'screen' | number | string
export type BaseSize = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type BaseShadow = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'inner' | 'outline'
export type BaseRounded = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
export type BaseTag = 'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav'

export interface BaseProps {
  rounded?: BaseRounded
  shadow?: BaseShadow
  size?: BaseSize
  variant?: BaseVariant
  color?: BaseColor
  divider?: BaseDivider
  width?: BaseWidth
  height?: BaseHeight
}

export type StrictOmit<T, K extends keyof T> = Omit<T, K>
