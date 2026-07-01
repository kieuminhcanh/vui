import { compile } from "tailwindcss";
// Import Tailwind's own default theme instead of keeping a hard copy in styles/.
import defaultTheme from "tailwindcss/theme.css?raw";

export function useGenerateTailwindcss<T>(props: T) {
  if (!import.meta.env.SSR) {
    usePropsToTailwindCss(props).then((css) => {
      // console.log(css)

      const vuiStyle = document.querySelector('style[data-vite-dev-id="vui"]');

      if (!vuiStyle) {
        const styleEl = document.createElement("style");
        styleEl.setAttribute("data-vite-dev-id", "vui");
        styleEl.innerHTML = css;
        document.head.appendChild(styleEl);
      } else {
        css = css.replace(/\/\**?\*\//g, "");
        css.matchAll(/^[\t]*([.:@][^}{]+?)\s*(?=\{)/gm).forEach(([value]) => {
          if (vuiStyle.innerHTML.indexOf(value) === -1) {
            vuiStyle.innerHTML += getContentOfSelector(css, value) + "\n";
          } else {
            if (value.includes(":root, :host")) {
              const cssVariables = getContentOfSelector(css, value)
                ?.match(/--.*;/g)
                ?.filter((value) => vuiStyle.innerHTML.indexOf(value) === -1);
              if (cssVariables?.length) {
                vuiStyle.innerHTML += `${value}{\n${cssVariables?.join("\n")}\n}\n`;
              }
            }
          }
        });
      }
    });
  }
  return props;
}

function getContentOfSelector(css: string, selectorName: string): string | null {
  const startIndex = css.indexOf(selectorName);
  if (startIndex === -1) {
    return null;
  }

  let openBraceCount = 0;
  let endIndex = -1;

  for (let i = startIndex + selectorName.length; i < css.length; i++) {
    if (css[i] === "{") {
      openBraceCount++;
    } else if (css[i] === "}") {
      openBraceCount--;
      if (openBraceCount === 0) {
        endIndex = i + 1;
        break;
      }
    }
  }

  if (endIndex !== -1) {
    return css.substring(startIndex, endIndex).trim();
  }

  return null;
}

export function usePropsToTailwindCss(props: any = {}) {
  let classes = String.raw``;
  switch (props.variant) {
    case "text":
      if (props.color) {
        classes += `.variant-text-${props.color} {@apply text-${props.color};}`;
      }
      break;
    case "tonal":
      if (props.color) {
        classes += `.variant-tonal-${props.color} {@apply bg-${props.color}/5 text-${props.color};}`;
      }
      break;
    case "outlined":
      if (props.color) {
        classes += `.variant-outlined-${props.color} {@apply border border-${props.color}/30 text-${props.color};}`;
      }
      break;
    case "solid":
      if (props.color) {
        classes += `.variant-solid-${props.color} { @apply bg-${props.color} text-${props.color}-surface; }`;
      }
      break;
  }
  const candidates = Object.entries(props).reduce((acc, [key, value]) => {
    if (!value || ["variant", "color"].includes(key)) return acc;

    switch (key) {
      case "width":
        return [...acc, `w-${value}`];
      case "height":
        return [...acc, `h-${value}`];
      case "size":
        return [...acc, `size-${value}`];
      case "shadow":
        return [...acc, `drop-shadow-${value}`];
      case "rounded":
      case "duration":
        return [...acc, `${key}-${value}`];
      default:
        return acc;
    }
  }, [] as string[]);
  return useCombileCss(classes, candidates);
}

export function useCombileCss(classes: string, candidates: string[] = []) {
  const css = defaultTheme + "\n@tailwind utilities;\n" + classes;

  return compile(css).then(({ build }) => build(candidates));
}
