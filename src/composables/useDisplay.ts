import { useCssVar, useWindowSize } from "@vueuse/core";
import { computed } from "vue";

function parseRemUnit(baseSize: string, value?: string) {
  return parseFloat(value || "1rem") * parseFloat(baseSize);
}

export const useDisplay = () => {
  const { width } = useWindowSize();
  const basePixel = getComputedStyle(document.documentElement).fontSize;

  const sm = parseRemUnit(basePixel, useCssVar("--breakpoint-sm").value);
  const md = parseRemUnit(basePixel, useCssVar("--breakpoint-md").value);
  const lg = parseRemUnit(basePixel, useCssVar("--breakpoint-lg").value);
  const xl = parseRemUnit(basePixel, useCssVar("--breakpoint-xl").value);
  const xxl = parseRemUnit(basePixel, useCssVar("--breakpoint-2xl").value);
  return computed(() => {
    return {
      breakpoints: {
        sm,
        md,
        lg,
        xl,
        xxl,
      },
      xs: width.value < sm,
      sm: width.value >= sm && width.value < md,
      md: width.value >= md && width.value < lg,
      lg: width.value >= lg && width.value < xl,
      xl: width.value >= xl && width.value < xxl,
      xxl: width.value >= xxl,
      isMobile: width.value < md,
      isTablet: width.value >= md && width.value < lg,
      isDesktop: width.value >= lg,
      isLargeDesktop: width.value >= xl,
      isExtraLargeDesktop: width.value >= xxl,
    };
  });
};

export default useDisplay;
