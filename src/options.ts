import type { VuiComponents } from "./types";
import { icons } from "./icons";

export const options: VuiOptions = {
  defaults: {
    Base: {
      size: "md",
      rounded: "sm",
    },
    Container: {
      variant: "tonal",
    },
    Avatar: {
      rounded: "full",
    },
    Image: {
      iconLoadingProps: {
        variant: "tonal",
        color: "primary",
      },
    },
    Alert: {
      variant: "tonal",
      shadow: "md",
      icon: "$info",
      iconClose: "$close",
      avatarProps: {
        size: "sm",
      },
      closeProps: {
        variant: "text",
        size: "xs",
      },
    },
    Overlay: {
      target: "body",
      zIndex: 50,
      duration: 150,
      enterAnimate: "animate-fade-in",
      leaveAnimate: "animate-fade-out",
    },
    Modal: {
      animate: "animate-fade-in",
      position: "center",
    },
    Badge: {
      variant: "tonal",
      color: "default",
      size: "xs",
      rounded: "sm",
      iconClose: "$close",
      closeButtonProps: {
        variant: "text",
        size: "none",
        avatarProps: {
          size: "none",
        },
      },
    },
    ButtonGroup: {},
    Button: {
      variant: "solid",
      color: "primary",
      userSelect: "none",
    },
    Accordions: {
      divider: "y",
      shadow: "sm",
      size: "none",
    },
    AccordionsItem: {
      opened: false,
      variant: "text",
      size: "sm",
      rounded: "none",
      expandIcon: "$expand",
      collapseIcon: "$collapse",
      headerProps: {
        variant: "text",
      },
    },
    Chip: {
      size: "xs",
      variant: "tonal",
      color: "default",
      rounded: "full",
      buttonProps: {
        variant: "text",
      },
    },
    Card: {
      direction: "vertical",
      rounded: "sm",
      shadow: "sm",
      selectorActiveColor: "all",
      divider: "y",
      variant: "tonal",
    },
    Carousel: {
      duration: 3000,
    },
    Breadcrumbs: {
      icon: "$next",
      items: [],
    },
    BreadcrumbsItem: {},
    Input: {
      buttonProps: {
        variant: "text",
        size: "none",
      },
      startButton: {
        size: "none",
      },
    },
    Progress: {
      color: "primary",
    },
    List: {
      variant: "text",
      color: "none",
    },
    ListItem: {
      variant: "solid",
      avatarProps: {
        size: "md",
      },
      contentProps: {
        textAlign: "start",
      },
    },
    Navbar: {
      position: "top",
      buttonProps: {
        variant: "text",
        size: "md",
        color: "primary",
      },
    },
    Row: {
      layout: "grid",
      direction: "row",
    },
    Sidebar: {
      position: "left",
    },
    Select: {
      itemValue: "value",
      itemText: "text",
    },
    TabsItem: {
      variant: "tonal",
      color: "primary",
    },
  },
  icons,
};

export type VuiIcons = typeof icons;
export type VuiIconItems = typeof icons.items;

export type VuiOptions = {
  defaults?: Partial<VuiComponents>;
  icons?: Partial<VuiIcons>;
};
