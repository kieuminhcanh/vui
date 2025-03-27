/// <reference types="vite/client" />

import type { ComponentName } from '#vui/types'

declare module 'virtual:vui' {
  export const resolvedVirtualModuleId: Record<ComponentName, string[]>
}
