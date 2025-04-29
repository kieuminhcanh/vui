import type { VuiOptions } from '#vui/types'

declare global {
  type LiteralUnion<T extends string | number | symbol> = T | (string & {})
}

declare module 'nuxt/schema' {
  interface AppConfigInput {
    vui: VuiOptions
  }

  interface AppConfig {
    vui: VuiOptions
  }
}

declare module 'vue' {
  interface CSSProperties {
    [key: `--${string}`]: string
  }
}

export {}
