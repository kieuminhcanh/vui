import { compile } from 'tailwindcss'
import { defu } from 'defu'
import type { BaseProps } from '../types'

interface BindDataOptions<T extends Record<string, any>> {
  pick?: (keyof T)[]
  omit?: (keyof T)[]
}

export function getBindData<T extends Record<string, any>>(
  obj: T,
  extra: Record<string, any> = {},
  options?: BindDataOptions<T>,
): Record<string, any> {
  return Object.entries({ ...obj, ...extra }).reduce((items, [key, value]) => {
    if (value === undefined || value === false) {
      return items
    }

    if (key.match(/^(on[A-Z][a-z]*|model(Value|-value)?)$/)) {
      return { ...items, [key]: value }
    }

    if (options?.pick && !options?.pick.includes(key)) {
      return items
    }

    if (options?.omit && options?.omit.includes(key)) {
      return items
    }

    // Xử lý width và height (nếu là số)
    if (['width', 'height'].includes(key) && !isNaN(value)) {
      return { ...items, style: { ...items.style, [key]: value + 'px' } }
    }

    return { ...items, [`data-${key}`]: value }
  }, {} as T)
}

export function mergeLeftProps(_props: any, ..._restProps: any[]) {
  if (!_props) {
    return defu(_props, ..._restProps)
  }

  const keys = new Set(Object.keys(_props).concat('class', 'style'))

  const restPropsFilter = _restProps.map(item => !item
    ? item
    : Object.keys(item)
        .filter(key => keys.has(key) && isNaN(_props[key]))
        .reduce((acc, key) => {
          acc[key] = item[key]
          return acc
        }, {} as any))

  const props = defu(_props, ...restPropsFilter)
  console.log({ restPropsFilter, _props, props })

  usePropsToTailwindCss(props).then((css) => {
    const vuiStyle = document.querySelector('style[data-vite-dev-id="vui"]')

    if (!vuiStyle) {
      const styleEl = document.createElement('style')
      styleEl.setAttribute('data-vite-dev-id', 'vui')
      styleEl.innerHTML = css
      document.head.appendChild(styleEl)
    }
    else {
      css = css.replace(/\/\**?\*\//g, '')
      css.matchAll(/^[\t]*([.:][^}{]+?)\s*(?=\{)/gm).forEach(([value]) => {
        if (vuiStyle.innerHTML.indexOf(value) === -1) {
          vuiStyle.innerHTML += getContentOfSelector(css, value) + '\n'
        }
        else {
          if (value.startsWith(':')) {
            const cssVariables = getContentOfSelector(css, value)?.match(/--.*;/g)?.filter(value => vuiStyle.innerHTML.indexOf(value) === -1)
            if (cssVariables?.length) {
              vuiStyle.innerHTML += `${value}{\n${cssVariables?.join('\n')}\n}\n`
            }
          }
        }
      })
    }
  })
  return props
}

function getContentOfSelector(css: string, selectorName: string): string | null {
  const startIndex = css.indexOf(selectorName)
  if (startIndex === -1) {
    return null
  }

  let openBraceCount = 0
  let endIndex = -1

  for (let i = startIndex + selectorName.length; i < css.length; i++) {
    if (css[i] === '{') {
      openBraceCount++
    }
    else if (css[i] === '}') {
      openBraceCount--
      if (openBraceCount === 0) {
        endIndex = i + 1
        break
      }
    }
  }

  if (endIndex !== -1) {
    return css.substring(startIndex, endIndex).trim()
  }

  return null
}

export function usePropsToTailwindCss(props: BaseProps = {}) {
  let classes = String.raw``
  switch (props.variant) {
    case 'text':
      if (props.color) {
        classes += `.variant-text-${props.color} {@apply text-${props.color};}`
      }
      break
    case 'tonal':
      if (props.color) {
        classes += `.variant-tonal-${props.color} {@apply bg-${props.color}/5 text-${props.color};}`
      }
      break
    case 'outlined':
      if (props.color) {
        classes += `.variant-outlined-${props.color} {@apply border-${props.color}/30 text-${props.color};}`
      }
      break
    case 'solid':
      if (props.color) {
        classes += `.variant-solid-${props.color} { @apply bg-${props.color} text-${props.color}-surface; }`
      }
      break
  }
  const candidates = Object.entries(props).reduce((acc, [key, value]) => {
    if (!value || ['variant', 'color'].includes(key)) return acc

    switch (key) {
      case 'width':
        return [...acc, `w-${value}`]
      case 'height':
        return [...acc, `h-${value}`]
      case 'size':
        return [...acc, `size-${value}`]
      case 'shadow':
        return [...acc, `drop-shadow-${value}`]
      case 'rounded':
        return [...acc, `rounded-${value}`]
      default:
        return acc
    }
  }, [] as string[])
  return useCombileCss(classes, candidates)
}

export function useCombileCss(classes: string, candidates: string[] = []) {
  const css = String.raw`
        @theme {
          --color-default: var(--color-white);
          --color-default-surface: var(--color-black);
          --color-default-background: var(--color-white);
          --color-primary: var(--color-blue-500);
          --color-primary-surface: var(--color-white);
          --color-secondary: var(--color-gray-500);
          --color-secondary-surface: var(--color-white);
          --color-success: var(--color-green-500);
          --color-success-surface: var(--color-white);
          --color-warning: var(--color-yellow-500);
          --color-warning-surface: var(--color-white);
          --color-error: var(--color-red-500);
          --color-error-surface: var(--color-white);
          --color-info: var(--color-blue-500);
          --color-info-surface: var(--color-white);  
          --text-md: var(--text-base); /* Tailwindcss default doesn'not have text-md */

          --spacing: 0.25rem;

          --radius-xs: 0.125rem;
          --radius-sm: 0.25rem;
          --radius-md: 0.375rem;
          --radius-lg: 0.5rem;
          --radius-xl: 0.75rem;
          --radius-2xl: 1rem;
          --radius-3xl: 1.5rem;
          --radius-4xl: 2rem;

        }
        @tailwind utilities;

        ${classes}
      `

  return compile(css).then(({ build }) => build(candidates))
}
