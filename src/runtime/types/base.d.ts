export type BaseVariant = LiteralUnion<'text' | 'outlined' | 'solid' | 'tonal'>
export type BaseColor = LiteralUnion<'none' | 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'>
export type BaseDivider = LiteralUnion<'x' | 'y' | 'both'>
export type BaseWidth = LiteralUnion<'auto' | 'full' | 'screen' | number>
export type BaseHeight = LiteralUnion<'auto' | 'full' | 'screen' | number>
export type BaseSize = LiteralUnion<'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'>
export type BaseShadow = LiteralUnion<'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'inner' | 'outline'>
export type BaseRounded = LiteralUnion<'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'>
export type BaseBoolean = boolean | 'true' | 'false'

export type BaseEffect = LiteralUnion<'ripple' | 'click' | 'none'>

export type BaseAspect = LiteralUnion<'auto' | 'square' | 'video'>

export { VuiIcons as BaseIcon } from '#vui/utils/icons'

export type BaseKey = keyof BaseProps
export type BaseKeys = LiteralUnion<BaseKey>[]

export interface BaseProps {
  rounded?: BaseRounded
  shadow?: BaseShadow
  size?: BaseSize
  variant?: BaseVariant
  color?: BaseColor
  width?: BaseWidth
  height?: BaseHeight
  aspect?: BaseAspect
  hover?: BaseBoolean
  inert?: BaseBoolean
  disabled?: BaseBoolean
  colorContent?: BaseBoolean
  padless?: BaseBoolean
}
