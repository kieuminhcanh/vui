/* eslint-disable */
// @ts-nocheck - This is a generated file. Do not modify this file manually.

import { useVuiConfig } from "#vui/composables"

import type { InferDefaults, AccordionsProps, AccordionsItemProps, AlertProps, AppFooterProps, AppHeaderProps, AppIndecopyProps, AppProps, AppMainProps, AvatarGroupProps, AvatarProps, BackdropProps, BadgeProps, BaseAvatarProps, BaseButtonProps, BaseContentProps, BaseIconProps, BaseProps, BaseInputProps, BaseInputEventProps, BaseInputItemProps, BaseSelectProps, BaseSelectEventProps, BaseSlotProps, BaseWrapProps, BreadcrumbsProps, BreadcrumbsItemProps, ButtonGroupProps, ButtonProps, CardProps, CarouselProps, CarouselItemProps, ChipProps, ColProps, ContainerProps, DockProps, DrawerProps, FormGroupProps, FormProps, HoverProps, IconProps, ImageProps, InputProps, LayoutProps, LinkProps, ListProps, ListItemProps, MainProps, ModalProps, NavbarProps, OverlayProps, ProgressProps, RowProps, SelectProps, SheetProps, SidebarProps, TableProps, TextareaProps, TooltipProps, TransitionCollapseProps, TransitionFadeProps, TransitionSlideProps } from '#vui/types'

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
  BaseAvatar: BaseAvatarProps
  BaseButton: BaseButtonProps
  BaseContent: BaseContentProps
  BaseIcon: BaseIconProps
  Base: BaseProps
  BaseInput: BaseInputProps
  BaseInputEvent: BaseInputEventProps
  BaseInputItem: BaseInputItemProps
  BaseSelect: BaseSelectProps
  BaseSelectEvent: BaseSelectEventProps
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
  FormGroup: FormGroupProps
  Form: FormProps
  Hover: HoverProps
  Icon: IconProps
  Image: ImageProps
  Input: InputProps
  Layout: LayoutProps
  Link: LinkProps
  List: ListProps
  ListItem: ListItemProps
  Main: MainProps
  Modal: ModalProps
  Navbar: NavbarProps
  Overlay: OverlayProps
  Progress: ProgressProps
  Row: RowProps
  Select: SelectProps
  Sheet: SheetProps
  Sidebar: SidebarProps
  Table: TableProps
  Textarea: TextareaProps
  Tooltip: TooltipProps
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
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "AccordionsItem": [
    "opened",
    "expandIcon",
    "collapseIcon",
    "headerProps",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "loading",
    "onClick",
    "event",
    "event",
    "userSelect",
    "icon",
    "avatar",
    "button",
    "endIcon",
    "endAvatar",
    "endButton",
    "avatarProps",
    "contentProps",
    "tag",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "disabled",
    "active",
    "exact",
    "title",
    "subtitle",
    "text",
    "textAlign"
  ],
  "Alert": [
    "iconClose",
    "closeable",
    "avatarProps",
    "closeProps",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "loading",
    "onClick",
    "event",
    "event",
    "userSelect",
    "icon",
    "avatar",
    "button",
    "endIcon",
    "endAvatar",
    "endButton",
    "avatarProps",
    "contentProps",
    "tag",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "disabled",
    "active",
    "exact",
    "title",
    "subtitle",
    "text",
    "textAlign"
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
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "Avatar": [
    "src",
    "icon",
    "alt",
    "text",
    "loading",
    "iconLoading",
    "iconProps",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "Backdrop": [],
  "Badge": [
    "closeable",
    "iconClose",
    "closeButtonProps",
    "text",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "BaseAvatar": [
    "src",
    "icon",
    "alt",
    "text",
    "loading",
    "iconLoading",
    "iconProps",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "BaseButton": [
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "loading",
    "onClick",
    "event",
    "event",
    "userSelect",
    "icon",
    "avatar",
    "button",
    "endIcon",
    "endAvatar",
    "endButton",
    "avatarProps",
    "contentProps",
    "tag",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "disabled",
    "active",
    "exact",
    "title",
    "subtitle",
    "text",
    "textAlign"
  ],
  "BaseContent": [
    "title",
    "subtitle",
    "text",
    "textAlign"
  ],
  "BaseIcon": [
    "icon",
    "loading",
    "iconLoading",
    "size"
  ],
  "Base": [
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "BaseInput": [
    "name",
    "label",
    "placeholder",
    "required",
    "readOnly",
    "autoFocus",
    "clearable",
    "loading",
    "contenteditable",
    "type",
    "startOuterButton",
    "startOuterIcon",
    "startOuterAvatar",
    "endOuterButton",
    "endOuterIcon",
    "endOuterAvatar",
    "icon",
    "avatar",
    "endIcon",
    "endAvatar",
    "startButton",
    "endButton",
    "buttonProps",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "BaseInputEvent": [
    "clearable",
    "opened",
    "loading",
    "size"
  ],
  "BaseInputItem": [
    "name",
    "label",
    "placeholder",
    "required",
    "readOnly",
    "autoFocus",
    "clearable",
    "loading",
    "type",
    "buttonProps",
    "startButton",
    "endButton",
    "clearable",
    "opened",
    "loading",
    "size",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "BaseSelect": [
    "items",
    "multiple",
    "chip",
    "itemValue",
    "itemText",
    "returnObject",
    "name",
    "label",
    "placeholder",
    "required",
    "readOnly",
    "autoFocus",
    "clearable",
    "loading",
    "contenteditable",
    "type",
    "startOuterButton",
    "startOuterIcon",
    "startOuterAvatar",
    "endOuterButton",
    "endOuterIcon",
    "endOuterAvatar",
    "icon",
    "avatar",
    "endIcon",
    "endAvatar",
    "startButton",
    "endButton",
    "buttonProps",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "BaseSelectEvent": [],
  "BaseSlot": [],
  "BaseWrap": [],
  "Breadcrumbs": [
    "icon",
    "items",
    "itemProps",
    "iconProps",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "BreadcrumbsItem": [
    "disabled",
    "active",
    "exact"
  ],
  "ButtonGroup": [
    "direction",
    "divider",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "loading",
    "onClick",
    "event",
    "event",
    "userSelect",
    "icon",
    "avatar",
    "button",
    "endIcon",
    "endAvatar",
    "endButton",
    "avatarProps",
    "contentProps",
    "tag",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "disabled",
    "active",
    "exact",
    "title",
    "subtitle",
    "text",
    "textAlign"
  ],
  "Button": [
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "loading",
    "onClick",
    "event",
    "event",
    "userSelect",
    "icon",
    "avatar",
    "button",
    "endIcon",
    "endAvatar",
    "endButton",
    "avatarProps",
    "contentProps",
    "tag",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "disabled",
    "active",
    "exact",
    "title",
    "subtitle",
    "text",
    "textAlign"
  ],
  "Card": [
    "selectorActiveColor",
    "divider",
    "mediaProps",
    "headerProps",
    "bodyProps",
    "footerProps",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "title",
    "subtitle",
    "text",
    "textAlign",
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
  "Chip": [
    "text",
    "closable",
    "buttonProps",
    "startIcon",
    "endIcon",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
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
  "FormGroup": [
    "label",
    "description",
    "hint",
    "help",
    "error",
    "required"
  ],
  "Form": [
    "direction",
    "onSubmit",
    "event"
  ],
  "Hover": [
    "options"
  ],
  "Icon": [
    "icon",
    "loading",
    "iconLoading",
    "size"
  ],
  "Image": [
    "src",
    "alt",
    "iconLoadingProps"
  ],
  "Input": [
    "name",
    "label",
    "placeholder",
    "required",
    "readOnly",
    "autoFocus",
    "clearable",
    "loading",
    "contenteditable",
    "type",
    "startOuterButton",
    "startOuterIcon",
    "startOuterAvatar",
    "endOuterButton",
    "endOuterIcon",
    "endOuterAvatar",
    "icon",
    "avatar",
    "endIcon",
    "endAvatar",
    "startButton",
    "endButton",
    "buttonProps",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "Layout": [],
  "Link": [
    "disabled",
    "active",
    "exact"
  ],
  "List": [
    "itemProps",
    "divider",
    "items",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "ListItem": [
    "expandIcon",
    "collapseIcon",
    "items",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "loading",
    "onClick",
    "event",
    "event",
    "userSelect",
    "icon",
    "avatar",
    "button",
    "endIcon",
    "endAvatar",
    "endButton",
    "avatarProps",
    "contentProps",
    "tag",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "disabled",
    "active",
    "exact",
    "title",
    "subtitle",
    "text",
    "textAlign"
  ],
  "Main": [],
  "Modal": [
    "modalValue",
    "activator",
    "position"
  ],
  "Navbar": [
    "position",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "Overlay": [
    "target",
    "zIndex",
    "duration",
    "hideBackdrop",
    "enterAnimate",
    "leaveAnimate"
  ],
  "Progress": [
    "value",
    "color",
    "indeterminate"
  ],
  "Row": [
    "dense",
    "direction",
    "wrap",
    "align",
    "justify",
    "layout"
  ],
  "Select": [
    "items",
    "multiple",
    "chip",
    "itemValue",
    "itemText",
    "returnObject",
    "items",
    "multiple",
    "chip",
    "itemValue",
    "itemText",
    "returnObject",
    "name",
    "label",
    "placeholder",
    "required",
    "readOnly",
    "autoFocus",
    "clearable",
    "loading",
    "contenteditable",
    "type",
    "startOuterButton",
    "startOuterIcon",
    "startOuterAvatar",
    "endOuterButton",
    "endOuterIcon",
    "endOuterAvatar",
    "icon",
    "avatar",
    "endIcon",
    "endAvatar",
    "startButton",
    "endButton",
    "buttonProps",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "Sheet": [
    "divider",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "Sidebar": [
    "position",
    "duration",
    "order",
    "drawer",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "Table": [],
  "Textarea": [
    "autoGrow",
    "rows",
    "maxHeight",
    "minHeight",
    "name",
    "label",
    "placeholder",
    "required",
    "readOnly",
    "autoFocus",
    "clearable",
    "loading",
    "contenteditable",
    "type",
    "startOuterButton",
    "startOuterIcon",
    "startOuterAvatar",
    "endOuterButton",
    "endOuterIcon",
    "endOuterAvatar",
    "icon",
    "avatar",
    "endIcon",
    "endAvatar",
    "startButton",
    "endButton",
    "buttonProps",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert"
  ],
  "Tooltip": [
    "text",
    "options"
  ],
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
