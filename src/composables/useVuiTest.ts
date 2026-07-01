import type { BaseColor, BaseSize, BaseVariant } from "#vui/types";

export const useVuiTest = () => {
  const variants: BaseVariant[] = ["text", "tonal", "outlined", "solid"];
  const sizes: BaseSize[] = ["xs", "sm", "md", "lg", "xl", "2xl"];
  const src = "https://picsum.photos/200/300";
  const colors: BaseColor[] = [
    "default",
    "primary",
    "secondary",
    "success",
    "info",
    "warning",
    "error",
  ];

  return {
    variants,
    sizes,
    src,
    colors,
  };
};
