import type { VuiComponents } from '#vui/composables'

/**
 * module.ts defaults sẽ parse kiểu theo khai báo, nên cần phải export từ giá trị defaults.
 */
export type VuiDefaultsOptions = typeof defaults & Partial<VuiComponents>

export const defaults: Partial<VuiComponents> = {
  Base: {
    size: 'md',
  },
  App: {
  },
  Avatar: {    
    rounded: 'full',
    variant: 'tonal',
    aspect: 'square',
  },
  Image: {
    iconLoadingProps: {
      variant: 'tonal',
      color: 'primary',
    },
  },
  Alert: {
    variant: 'tonal',
    size: 'sm',
    shadow: 'md',
    color: 'default',
    icon: '$info',
    iconClose: '$close',
    iconProps: {
      size: 'md',
    },
    closeProps: {
      variant: 'text',
      aspect: 'square',
      size: 'xs',
    },
  },
  BaseInput:{
    buttonProps:{
      padless:true,
      size: 'none',
    },
    startButton:{
      size: 'none',
    }
  },
  Badge: {
    variant: 'tonal',
    color: 'default',
    size: 'xs',
    rounded: 'sm',
    iconClose: '$close',
    closeButtonProps: {
      variant: 'text',
      size: 'none',
      iconProps: {
        size: 'none',
      },
    },
  },
  ButtonGroup: {
    hover: true,
  },
  Button: {
    hover: true,
    size: 'md',
    variant: 'solid',
    color: 'default',
    iconLoading: '$loading',
    iconProps: {
      variant: 'none',
    },
  },
  Accordions: {
    divider: 'y',
    shadow: 'sm',
    size: 'none',
  },
  AccordionsItem: {
    opened: false,
    variant: 'text',
    size: 'sm',
    rounded: 'none',
    expandIcon: '$expand',
    collapseIcon: '$collapse',
    headerProps: {
      variant: 'text',
    },
    contentProps: {
      rounded: 'none',
    },
  },
  Chip: {
    size: 'xs',
    variant: 'tonal',
    color: 'default',
    rounded: 'full',
    hover: true,
    buttonProps: {
      variant: 'text',
      padless: true,
    },
  },
  Card: {
    rounded: 'sm',
    shadow: 'sm',
    selectorActiveColor: 'all',
    divider: 'y',
    variant: 'tonal',
  },
  Carousel: {
    duration: 3000,
  },
  Breadcrumbs: {
    icon: '$next',
    variant: 'text',
    size: 'xl',
    items: [],
  },
  BreadcrumbsItem: {

  },
  Input: {
    buttonProps: {
      padless: true,
      variant: 'text',
    },
  },
  Progress: {
    color: 'primary',
  },
  List: {
    variant: 'text',
    color: 'none',
  },
  ListItem: {
    variant: 'text',
    color: 'none',
    shadow: 'none',
    rounded: 'none',
    hover: true,
    size: 'sm',
    expandIcon: '$expand',
    collapseIcon: '$collapse',
  },
  Icon: {
    iconLoading: '$loading',
  },
  Navbar: {
    shadow: 'md',
    size: 'sm',
    variant: 'solid',
    position: 'top',
  },
  Row: {
    layout: 'flex',
  },
  Sidebar: {
    position: 'left',
  },
  Select: {
    itemValue: 'value',
    itemText: 'text',
  },
}
