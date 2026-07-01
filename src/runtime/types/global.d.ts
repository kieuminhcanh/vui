declare global {
  type LiteralUnion<T extends string | number | symbol> = T | (string & {});
}

declare module "vue" {
  interface CSSProperties {
    [key: `--${string}`]: string;
  }
}

export {};
