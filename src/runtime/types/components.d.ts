import type { AccordionsProps, HoverProps, TooltipProps, BreadcrumbsItemProps, BasePropsProps, CarouselProps, CarouselItemProps, BaseProps, DockProps, ModalProps, CheckboxProps, CardProps, FormProps, FormGroupProps, LinkProps, RowProps, TransitionSlideProps, ImageProps, NavbarProps, DockcopyProps, DrawerProps, ContainerProps, BaseWrapProps, ProgressProps, ButtonGroupProps, BaseInputProps, ChipProps, TextareaProps, MainProps, SheetProps, OverlayProps, ButtonProps, TransitionFadeProps, LayoutcopyProps, IconProps, BaseItemProps, BaseContentProps, SidebarProps, AvatarGroupProps, MenuProps, ColProps, TransitionCollapseProps, ListItemProps, InputProps, AccordionsItemProps, BadgeProps, AlertProps, AvatarProps, ListProps, SelectProps, BreadcrumbsProps, PopoverProps, ButtonIconProps } from '#vui/types'

export interface VuiComponentList {
  Accordions: AccordionsProps
  Hover: HoverProps
  Tooltip: TooltipProps
  BreadcrumbsItem: BreadcrumbsItemProps
  BaseProps: BasePropsProps
  Carousel: CarouselProps
  CarouselItem: CarouselItemProps
  Base: BaseProps
  Dock: DockProps
  Modal: ModalProps
  Checkbox: CheckboxProps
  Card: CardProps
  Form: FormProps
  FormGroup: FormGroupProps
  Link: LinkProps
  Row: RowProps
  TransitionSlide: TransitionSlideProps
  Image: ImageProps
  Navbar: NavbarProps
  Dockcopy: DockcopyProps
  Drawer: DrawerProps
  Container: ContainerProps
  BaseWrap: BaseWrapProps
  Progress: ProgressProps
  ButtonGroup: ButtonGroupProps
  BaseInput: BaseInputProps
  Chip: ChipProps
  Textarea: TextareaProps
  Main: MainProps
  Sheet: SheetProps
  Overlay: OverlayProps
  Button: ButtonProps
  ButtonIcon: ButtonIconProps
  TransitionFade: TransitionFadeProps
  Layoutcopy: LayoutcopyProps
  Icon: IconProps
  BaseItem: BaseItemProps
  BaseContent: BaseContentProps
  Sidebar: SidebarProps
  AvatarGroup: AvatarGroupProps
  Menu: MenuProps
  Col: ColProps
  TransitionCollapse: TransitionCollapseProps
  ListItem: ListItemProps
  Input: InputProps
  AccordionsItem: AccordionsItemProps
  Badge: BadgeProps
  Alert: AlertProps
  Avatar: AvatarProps
  List: ListProps
  Select: SelectProps
  Breadcrumbs: BreadcrumbsProps
  Popover: PopoverProps
  [key: string]: any
}

export type ComponentName = keyof VuiComponentList
