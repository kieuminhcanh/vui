/* eslint-disable */
// @ts-nocheck - This is a generated file. Do not modify this file manually.

import { useVuiConfig } from "#vui/composables"

import type { InferDefaults, AccordionsProps, AccordionsItemProps, AlertProps, AppFooterProps, AppHeaderProps, AppIndecopyProps, AppProps, AppMainProps, AvatarGroupProps, AvatarProps, BackdropProps, BadgeProps, BaseContentProps, BaseSlotProps, BaseWrapProps, BreadcrumbsProps, BreadcrumbsItemProps, ButtonGroupProps, ButtonProps, CardProps, CarouselProps, CarouselItemProps, ChipProps, ColProps, ContainerProps, DockProps, DrawerProps, FormProps, IconProps, ImageProps, LayoutProps, LinkProps, ListProps, ListItemProps, MainProps, NavbarProps, OverlayProps, RowProps, SelectProps, SheetProps, SidebarProps, TableProps, TransitionCollapseProps, TransitionFadeProps, TransitionSlideProps } from '#vui/types'

export type VuiComponentName = keyof VuiComponents

interface BaseComponent{
  Base: BaseProps
}
export interface VuiComponents extends BaseComponent {
  Accordions: AccordionsProps
  AccordionsItem: AccordionsItemProps
  Alert: AlertProps
  AppFooter: AppFooterProps
  AppHeader: AppHeaderProps
  AppIndecopy: AppIndecopyProps
  App: AppProps
  AppMain: AppMainProps
  AvatarGroup: AvatarGroupProps
  Avatar: AvatarProps
  Backdrop: BackdropProps
  Badge: BadgeProps
  BaseContent: BaseContentProps
  BaseSlot: BaseSlotProps
  BaseWrap: BaseWrapProps
  Breadcrumbs: BreadcrumbsProps
  BreadcrumbsItem: BreadcrumbsItemProps
  ButtonGroup: ButtonGroupProps
  Button: ButtonProps
  Card: CardProps
  Carousel: CarouselProps
  CarouselItem: CarouselItemProps
  Chip: ChipProps
  Col: ColProps
  Container: ContainerProps
  Dock: DockProps
  Drawer: DrawerProps
  Form: FormProps
  Icon: IconProps
  Image: ImageProps
  Layout: LayoutProps
  Link: LinkProps
  List: ListProps
  ListItem: ListItemProps
  Main: MainProps
  Navbar: NavbarProps
  Overlay: OverlayProps
  Row: RowProps
  Select: SelectProps
  Sheet: SheetProps
  Sidebar: SidebarProps
  Table: TableProps
  TransitionCollapse: TransitionCollapseProps
  TransitionFade: TransitionFadeProps
  TransitionSlide: TransitionSlideProps
}

export const COMPONENTS_KEYS: Record<LiteralUnion<VuiComponentName>, string[]> = {
  "Accordions": [
    "multiple",
    "activeColor",
    "divider",
    "itemProps",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless"
  ],
  "AccordionsItem": [
    "opened",
    "expandIcon",
    "collapseIcon",
    "headerProps",
    "contentProps",
    "icon",
    "startIcon",
    "avatar",
    "startAvatar",
    "endIcon",
    "endAvatar",
    "block",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "iconProps",
    "onClick",
    "event",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless",
    "to",
    "href",
    "type",
    "disabled",
    "active",
    "exact",
    "exactQuery",
    "exactHash",
    "inactiveClass",
    "custom",
    "title",
    "subtitle",
    "text",
    "title",
    "subtitle",
    "text"
  ],
  "Alert": [
    "icon",
    "iconProps",
    "iconClose",
    "closeProps",
    "closeable",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless",
    "title",
    "subtitle",
    "text"
  ],
  "AppFooter": [],
  "AppHeader": [],
  "AppIndecopy": [],
  "App": [
    "height"
  ],
  "AppMain": [],
  "AvatarGroup": [
    "max",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless"
  ],
  "Avatar": [
    "src",
    "icon",
    "alt",
    "text",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless"
  ],
  "Backdrop": [],
  "Badge": [
    "closeable",
    "iconClose",
    "closeButtonProps",
    "text",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless"
  ],
  "BaseContent": [
    "title",
    "subtitle",
    "text"
  ],
  "BaseSlot": [],
  "BaseWrap": [],
  "Breadcrumbs": [
    "icon",
    "items",
    "itemProps",
    "iconProps",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless"
  ],
  "BreadcrumbsItem": [
    "icon",
    "startIcon",
    "avatar",
    "startAvatar",
    "endIcon",
    "endAvatar",
    "block",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "iconProps",
    "onClick",
    "event",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless",
    "to",
    "href",
    "type",
    "disabled",
    "active",
    "exact",
    "exactQuery",
    "exactHash",
    "inactiveClass",
    "custom",
    "title",
    "subtitle",
    "text"
  ],
  "ButtonGroup": [
    "direction",
    "divider",
    "icon",
    "startIcon",
    "avatar",
    "startAvatar",
    "endIcon",
    "endAvatar",
    "block",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "iconProps",
    "onClick",
    "event",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless",
    "to",
    "href",
    "type",
    "disabled",
    "active",
    "exact",
    "exactQuery",
    "exactHash",
    "inactiveClass",
    "custom",
    "title",
    "subtitle",
    "text"
  ],
  "Button": [
    "icon",
    "startIcon",
    "avatar",
    "startAvatar",
    "endIcon",
    "endAvatar",
    "block",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "iconProps",
    "onClick",
    "event",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless",
    "to",
    "href",
    "type",
    "disabled",
    "active",
    "exact",
    "exactQuery",
    "exactHash",
    "inactiveClass",
    "custom",
    "title",
    "subtitle",
    "text"
  ],
  "Card": [
    "selectorActiveColor",
    "divider",
    "mediaProps",
    "headerProps",
    "bodyProps",
    "footerProps",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless",
    "title",
    "subtitle",
    "text",
    "src",
    "alt",
    "iconLoadingProps"
  ],
  "Carousel": [
    "items",
    "src"
  ],
  "CarouselItem": [
    "src",
    "alt"
  ],
  "Chip": [],
  "Col": [
    "span",
    "offset",
    "order"
  ],
  "Container": [
    "width",
    "height",
    "variant",
    "color"
  ],
  "Dock": [
    "position",
    "order",
    "drawer",
    "disabled"
  ],
  "Drawer": [
    "position"
  ],
  "Form": [],
  "Icon": [
    "icon",
    "loading",
    "iconLoading",
    "mode",
    "color",
    "flip",
    "rotate",
    "inline",
    "height",
    "width"
  ],
  "Image": [
    "src",
    "alt",
    "iconLoadingProps"
  ],
  "Layout": [],
  "Link": [
    "to",
    "href",
    "type",
    "disabled",
    "active",
    "exact",
    "exactQuery",
    "exactHash",
    "inactiveClass",
    "custom"
  ],
  "List": [
    "itemProps",
    "divider",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless"
  ],
  "ListItem": [
    "expandIcon",
    "collapseIcon",
    "icon",
    "startIcon",
    "avatar",
    "startAvatar",
    "endIcon",
    "endAvatar",
    "block",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "iconProps",
    "onClick",
    "event",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless",
    "to",
    "href",
    "type",
    "disabled",
    "active",
    "exact",
    "exactQuery",
    "exactHash",
    "inactiveClass",
    "custom",
    "title",
    "subtitle",
    "text",
    "title",
    "subtitle",
    "text"
  ],
  "Main": [],
  "Navbar": [
    "position",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless"
  ],
  "Overlay": [
    "zIndex",
    "duration",
    "hideBackdrop",
    "position",
    "enterAnimate",
    "leaveAnimate"
  ],
  "Row": [
    "dense",
    "direction",
    "wrap",
    "align",
    "justify",
    "layout"
  ],
  "Select": [],
  "Sheet": [
    "divider",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless"
  ],
  "Sidebar": [
    "position",
    "duration",
    "order",
    "drawer",
    "rounded",
    "shadow",
    "size",
    "variant",
    "color",
    "width",
    "height",
    "aspect",
    "hover",
    "inert",
    "disabled",
    "colorContent",
    "padless"
  ],
  "Table": [],
  "TransitionCollapse": [
    "duration",
    "direction"
  ],
  "TransitionFade": [
    "duration",
    "mode",
    "leaveAbsolute",
    "group",
    "tag",
    "enterToClass",
    "leaveFromClass"
  ],
  "TransitionSlide": [
    "location",
    "duration"
  ]
}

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
