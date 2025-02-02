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
