/* eslint-disable */
// @ts-nocheck - This is a generated file. Do not modify this file manually.

import { useVuiConfig } from "#vui/composables"

import type { InferDefaults, AccordionsProps, AccordionsItemProps, AlertProps, AppFooterProps, AppHeaderProps, AppProps, AppMainProps, AvatarGroupProps, AvatarProps, BackdropProps, BadgeProps, BaseContentProps, BaseProps, BaseInputProps, BaseItemProps, BasePropsProps, BaseWrapProps, BreadcrumbsProps, BreadcrumbsItemProps, ButtonGroupProps, ButtonProps, CardProps, CarouselProps, CarouselItemProps, ChipProps, ColProps, ContainerProps, DockProps, DockIndexcopyProps, DrawerProps, FormGroupProps, FormProps, HoverProps, IconProps, ImageProps, InputProps, LayoutProps, LayoutIndexcopyProps, LinkProps, ListProps, ListItemProps, MainProps, MenuProps, ModalProps, NavbarProps, OverlayProps, PopoverProps, ProgressProps, RowProps, SelectProps, SheetProps, SidebarProps, TableProps, TabsProps, TextareaProps, TooltipProps, TransitionCollapseProps, TransitionFadeProps, TransitionSlideProps } from '#vui/types'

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
  App: AppProps
  AppMain: AppMainProps
  AvatarGroup: AvatarGroupProps
  Avatar: AvatarProps
  Backdrop: BackdropProps
  Badge: BadgeProps
  BaseContent: BaseContentProps
  Base: BaseProps
  BaseInput: BaseInputProps
  BaseItem: BaseItemProps
  BaseProps: BasePropsProps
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
  DockIndexcopy: DockIndexcopyProps
  Drawer: DrawerProps
  FormGroup: FormGroupProps
  Form: FormProps
  Hover: HoverProps
  Icon: IconProps
  Image: ImageProps
  Input: InputProps
  Layout: LayoutProps
  LayoutIndexcopy: LayoutIndexcopyProps
  Link: LinkProps
  List: ListProps
  ListItem: ListItemProps
  Main: MainProps
  Menu: MenuProps
  Modal: ModalProps
  Navbar: NavbarProps
  Overlay: OverlayProps
  Popover: PopoverProps
  Progress: ProgressProps
  Row: RowProps
  Select: SelectProps
  Sheet: SheetProps
  Sidebar: SidebarProps
  Table: TableProps
  Tabs: TabsProps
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
    "inert",
    "modelValue",
    "modelModifiers"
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
    "exact",
    "to",
    "href",
    "external",
    "target",
    "rel",
    "noRel",
    "prefetchedClass",
    "prefetch",
    "prefetchOn",
    "noPrefetch",
    "custom",
    "activeClass",
    "exactActiveClass",
    "ariaCurrentValue",
    "viewTransition",
    "replace",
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
    "userSelect",
    "icon",
    "avatar",
    "button",
    "endIcon",
    "endAvatar",
    "endButton",
    "contentProps",
    "tag",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "disabled",
    "exact",
    "to",
    "href",
    "external",
    "target",
    "rel",
    "noRel",
    "prefetchedClass",
    "prefetch",
    "prefetchOn",
    "noPrefetch",
    "custom",
    "activeClass",
    "exactActiveClass",
    "ariaCurrentValue",
    "viewTransition",
    "replace",
    "title",
    "subtitle",
    "text",
    "textAlign",
    "modelValue",
    "modelModifiers"
  ],
  "AppFooter": [],
  "AppHeader": [],
  "App": [],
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
    "defaults",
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
    "inert",
    "modelValue",
    "modelModifiers"
  ],
  "BaseContent": [
    "title",
    "subtitle",
    "text",
    "textAlign"
  ],
  "Base": [
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "tag"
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
  "BaseItem": [
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "loading",
    "onClick",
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
    "exact",
    "to",
    "href",
    "external",
    "target",
    "rel",
    "noRel",
    "prefetchedClass",
    "prefetch",
    "prefetchOn",
    "noPrefetch",
    "custom",
    "activeClass",
    "exactActiveClass",
    "ariaCurrentValue",
    "viewTransition",
    "replace",
    "title",
    "subtitle",
    "text",
    "textAlign"
  ],
  "BaseProps": [
    "props"
  ],
  "BaseWrap": [
    "wrapIf"
  ],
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
    "exact",
    "to",
    "href",
    "external",
    "target",
    "rel",
    "noRel",
    "prefetchedClass",
    "prefetch",
    "prefetchOn",
    "noPrefetch",
    "custom",
    "activeClass",
    "exactActiveClass",
    "ariaCurrentValue",
    "viewTransition",
    "replace"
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
    "exact",
    "to",
    "href",
    "external",
    "target",
    "rel",
    "noRel",
    "prefetchedClass",
    "prefetch",
    "prefetchOn",
    "noPrefetch",
    "custom",
    "activeClass",
    "exactActiveClass",
    "ariaCurrentValue",
    "viewTransition",
    "replace",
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
    "exact",
    "to",
    "href",
    "external",
    "target",
    "rel",
    "noRel",
    "prefetchedClass",
    "prefetch",
    "prefetchOn",
    "noPrefetch",
    "custom",
    "activeClass",
    "exactActiveClass",
    "ariaCurrentValue",
    "viewTransition",
    "replace",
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
    "duration",
    "hideDots",
    "hideArrows",
    "modelValue",
    "modelModifiers"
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
    "inert",
    "modelValue",
    "modelModifiers"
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
    "areaName",
    "duration",
    "modelValue",
    "modelModifiers"
  ],
  "DockIndexcopy": [
    "position",
    "order",
    "modelValue",
    "modelModifiers"
  ],
  "Drawer": [
    "activator",
    "position",
    "animate",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "duration",
    "hideBackdrop",
    "zIndex",
    "modelValue",
    "modelModifiers"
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
    "onSubmit"
  ],
  "Hover": [
    "options"
  ],
  "Icon": [
    "icon",
    "loading",
    "iconLoading",
    "size",
    "defaults",
    "ssr",
    "onLoad",
    "customise",
    "id",
    "style",
    "mode",
    "color",
    "flip",
    "rotate",
    "hFlip",
    "vFlip",
    "width",
    "height",
    "inline"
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
    "inert",
    "modelValue",
    "modelModifiers"
  ],
  "Layout": [],
  "LayoutIndexcopy": [
    "height"
  ],
  "Link": [
    "disabled",
    "active",
    "exact",
    "to",
    "href",
    "external",
    "target",
    "rel",
    "noRel",
    "prefetchedClass",
    "prefetch",
    "prefetchOn",
    "noPrefetch",
    "custom",
    "activeClass",
    "exactActiveClass",
    "ariaCurrentValue",
    "viewTransition",
    "replace"
  ],
  "List": [
    "itemProps",
    "divider",
    "items",
    "defaults",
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
    "defaults",
    "effect",
    "active",
    "iconLoading",
    "activeColor",
    "loading",
    "onClick",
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
    "exact",
    "to",
    "href",
    "external",
    "target",
    "rel",
    "noRel",
    "prefetchedClass",
    "prefetch",
    "prefetchOn",
    "noPrefetch",
    "custom",
    "activeClass",
    "exactActiveClass",
    "ariaCurrentValue",
    "viewTransition",
    "replace",
    "title",
    "subtitle",
    "text",
    "textAlign"
  ],
  "Main": [
    "width",
    "height"
  ],
  "Menu": [
    "activator",
    "zIndex",
    "position",
    "openOnHover",
    "delayOpen",
    "delayClose",
    "items",
    "target",
    "targetModifiers"
  ],
  "Modal": [
    "activator",
    "position",
    "animate",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "duration",
    "hideBackdrop",
    "zIndex",
    "modelValue",
    "modelModifiers"
  ],
  "Navbar": [
    "position",
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "order",
    "areaName",
    "duration"
  ],
  "Overlay": [
    "target",
    "zIndex",
    "duration",
    "hideBackdrop",
    "enterAnimate",
    "leaveAnimate",
    "modelValue",
    "modelModifiers"
  ],
  "Popover": [
    "activator",
    "zIndex",
    "position",
    "openOnHover",
    "delayOpen",
    "delayClose",
    "modelValue",
    "modelModifiers"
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
    "name",
    "label",
    "placeholder",
    "required",
    "readOnly",
    "autoFocus",
    "clearable",
    "loading",
    "contenteditable",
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
    "inert",
    "modelValue",
    "modelModifiers"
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
    "variant",
    "rounded",
    "size",
    "color",
    "shadow",
    "inert",
    "order",
    "areaName",
    "duration",
    "modelValue",
    "modelModifiers",
    "drawer",
    "drawerModifiers"
  ],
  "Table": [],
  "Tabs": [],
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
    "inert",
    "modelValue",
    "modelModifiers"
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
