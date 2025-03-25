/* eslint-disable */
// @ts-nocheck - This is a generated file. Do not modify this file manually.

import { useVuiConfig } from "#vui/composables"

import type { InferDefaults, AccordionsProps, AccordionsItemProps, AlertProps, AppFooterProps, AppHeaderProps, AppProps, AppMainProps, AvatarGroupProps, AvatarProps, BackdropProps, BadgeProps, BaseContentProps, BaseProps, BaseInputProps, BaseItemProps, BasePropsProps, BaseWrapProps, BreadcrumbsProps, BreadcrumbsItemProps, ButtonGroupProps, ButtonProps, CardProps, CarouselProps, CarouselItemProps, CheckboxProps, ChipProps, ColProps, ContainerProps, DockProps, DockIndexcopyProps, DrawerProps, FormGroupProps, FormProps, HoverProps, IconProps, ImageProps, InputProps, LayoutProps, LayoutIndexcopyProps, LinkProps, ListProps, ListItemProps, MainProps, MenuProps, ModalProps, NavbarProps, OverlayProps, PopoverProps, ProgressProps, RowProps, SelectProps, SheetProps, SidebarProps, TableProps, TabsProps, TextareaProps, TooltipProps, TransitionCollapseProps, TransitionFadeProps, TransitionSlideProps } from '#vui/types'

import props from "#vui/ui/props.json";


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
  Checkbox: CheckboxProps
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

export const COMPONENTS_KEYS: Record<LiteralUnion<keyof VuiComponents>, string[]> = props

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
