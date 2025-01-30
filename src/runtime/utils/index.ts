interface BindDataOptions<T extends Record<string, any>> {
  pick?: (keyof T)[]
  omit?: (keyof T)[]
}

export function getBindData<T extends Record<string, any>>(
  obj: T,
  options?: BindDataOptions<T>,
): Record<`data-${string & keyof T}`, any> {
  return Object.keys(obj).reduce((items, key) => {
    const typedKey = key as keyof T // Ép kiểu key để TypeScript hiểu

    if (obj[typedKey] === undefined || obj[typedKey] === false) {
      return items
    }

    if (options?.pick && !options?.pick.includes(typedKey)) {
      return items
    }

    if (options?.omit && options?.omit.includes(typedKey)) {
      return items
    }

    return { ...items, [`data-${key}`]: obj[typedKey] }
  }, {} as Record<`data-${string & keyof T}`, any>) // Ép kiểu cho accumulator
}
