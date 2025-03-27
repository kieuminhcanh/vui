import type { VuiComponentList } from '#vui/types'

/**
 * module.ts defaults sẽ parse kiểu theo khai báo, nên cần phải export từ giá trị defaults.
 */
export type VuiDefaultsOptions = typeof defaults & Partial<VuiComponentList>

export const defaults: Partial<VuiComponentList> = {
  Base: {
    size: 'md',
  },
  App: {
  },
  Avatar: {
    rounded: 'full',
  },
  Image: {
    iconLoadingProps: {
      variant: 'tonal',
      color: 'primary',
    },
  },
  Alert: {
    variant: 'tonal',
    shadow: 'md',
    icon: '$info',
    iconClose: '$close',
    closeProps: {
      variant: 'text',
      size: 'xs',
    },
  },
  BaseInput: {
    buttonProps: {
      size: 'none',
    },
    startButton: {
      size: 'none',
    },
  },
  Overlay: {
    target: 'body',
    zIndex: 50,
    duration: 150,
    enterAnimate: 'animate-fade-in',
    leaveAnimate: 'animate-fade-out',
  },
  Modal: {
    animate: 'animate-fade-in',
    position: 'center',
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
      avatarProps: {
        size: 'none',
      },
    },
  },
  ButtonGroup: {
  },
  Button: {
    variant: 'solid',
    color: 'default',
    userSelect: 'none',
    avatarProps: {
      rounded: 'full',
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
  },
  Chip: {
    size: 'xs',
    variant: 'tonal',
    color: 'default',
    rounded: 'full',
    buttonProps: {
      variant: 'text',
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
    items: [],
  },
  BreadcrumbsItem: {

  },
  Input: {
    buttonProps: {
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
    variant: 'solid',
    color: 'error',
    avatarProps: {
      size: 'md',
    },
    contentProps: {
      textAlign: 'start',
    },
  },
  Navbar: {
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
