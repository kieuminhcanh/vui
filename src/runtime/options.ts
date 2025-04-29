import type { VuiComponents } from './types'

export const options = {
  defaults: {
    Base: {
      size: 'md',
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
      color: 'primary',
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
  },
  icons: {
    provider: 'mdi',
    items: {
      $calendar: 'calendar',
      $cancel: 'close-circle',
      $checkboxIndeterminate: 'minus-box',
      $checkboxOff: 'checkbox-blank-outline',
      $checkboxOn: 'checkbox-marked',
      $clear: 'close-circle',
      $close: 'close',
      $collapse: 'chevron-up',
      $complete: 'check',
      $delete: 'close-circle',
      $delimiter: 'circle',
      $dropdown: 'menu-down',
      $edit: 'pencil',
      $error: 'close-circle',
      $expand: 'chevron-down',
      $eyeDropper: 'eyedropper',
      $file: 'paperclip',
      $first: 'page-first',
      $info: 'information',
      $last: 'page-last',
      $loading: 'loading',
      $menu: 'menu',
      $minus: 'minus',
      $next: 'chevron-right',
      $plus: 'plus',
      $prev: 'chevron-left',
      $radioOff: 'radiobox-blank',
      $radioOn: 'radiobox-marked',
      $ratingEmpty: 'star-outline',
      $ratingFull: 'star',
      $ratingHalf: 'star-half-full',
      $sortAsc: 'arrow-up',
      $sortDesc: 'arrow-down',
      $subgroup: 'menu-down',
      $success: 'check-circle',
      $treeviewCollapse: 'menu-down',
      $treeviewExpand: 'menu-right',
      $unfold: 'unfold-more-horizontal',
      $upload: 'cloud-upload',
      $warning: 'alert-circle',
    },
  },
}

export type VuiIcons = typeof options.icons
export type VuiIconItems = VuiIcons['items']

export type VuiOptions = {
  defaults?: Partial<VuiComponents>
  icons?: Partial<{
    provider?: string
    items: Partial<VuiIconItems>
  }>
}
