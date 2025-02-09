import { promises, readFileSync } from 'fs'
import { resolve } from 'path'

export const useTemplateFile = (path: string) => {
  return readFileSync(path, 'utf-8')
}

export const exportBaseKeys = async (...paths: string[]) => {
  const components: Record<string, { interfaces: string[], keys: string[] }> | undefined
    = paths.map(path => useTemplateFile(resolve(path, path)))
      .map(file => Array.from(file.matchAll(/interface\s+(?<name>\w+)(?:\s+extends\s+(?<interfaces>[^}]+))?\s*{(?<props>[^}]*)}/g))
        .map(({ groups: { name, interfaces, props } }: any) => {
          const keys = Array.from(props.matchAll(/(?<key>\w+)\s*(?:;|\?|:)/g)).map(({ groups: { key } }: any) => key)
          return { [name]: {
            interfaces: interfaces?.split(',').map((item: string) => item.trim()),
            keys,
          },
          }
        }),
      ).flat().reduce((items, item) => ({ ...items, ...item }), {})

  if (!components) {
    throw new Error('No components found')
  }

  return Object.entries(components).map(([name, { interfaces, keys }]) => {
    if (!interfaces) return { [name]: keys }

    return {
      [name]: interfaces.map((item: string) => components[item]?.keys || []).flat().concat(keys),
    }
  }).reduce((items, item) => ({ ...items, ...item }), {})
}
