import type { Component } from "vue";
import type { VuiIconItems } from "#vui/types";

export type BaseVariant = LiteralUnion<"text" | "outlined" | "solid" | "tonal">;
export type BaseColor = LiteralUnion<
  "none" | "default" | "primary" | "secondary" | "success" | "warning" | "error" | "info"
>;
export type BaseDivider = LiteralUnion<"x" | "y" | "both">;
export type BaseWidth = LiteralUnion<"auto" | "full" | "screen" | number>;
export type BaseHeight = LiteralUnion<"auto" | "full" | "screen" | number>;
export type BaseSize = LiteralUnion<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl">;
export type BaseShadow = LiteralUnion<
  "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "inner" | "outline"
>;
export type BaseRounded = LiteralUnion<"none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full">;
export type BaseBoolean = boolean | "true" | "false";
export type BaseAnimate = LiteralUnion<
  | "animate-blink"
  | "animate-blurred-fade-in"
  | "animate-bounce-fade-in"
  | "animate-bouncing"
  | "animate-contract-horizontally"
  | "animate-contract-vertically"
  | "animate-dancing"
  | "animate-expand-horizontally"
  | "animate-expand-vertically"
  | "animate-fade-in"
  | "animate-fade-in-down"
  | "animate-fade-in-left"
  | "animate-fade-in-right"
  | "animate-fade-in-up"
  | "animate-fade-out"
  | "animate-fade-out-down"
  | "animate-fade-out-left"
  | "animate-fade-out-right"
  | "animate-fade-out-up"
  | "animate-flash"
  | "animate-flip-horizontal"
  | "animate-flip-in-x"
  | "animate-flip-in-y"
  | "animate-flip-out-x"
  | "animate-flip-out-y"
  | "animate-flip-vertical"
  | "animate-flip-x"
  | "animate-flip-y"
  | "animate-float"
  | "animate-hang"
  | "animate-heartbeat"
  | "animate-horizontal-bounce"
  | "animate-horizontal-vibration"
  | "animate-impulse-rotation-left"
  | "animate-impulse-rotation-right"
  | "animate-jelly"
  | "animate-jiggle"
  | "animate-jump"
  | "animate-pop"
  | "animate-pulse"
  | "animate-pulse-fade-in"
  | "animate-pulsing"
  | "animate-progress"
  | "animate-roll-in"
  | "animate-roll-out"
  | "animate-rotate-180"
  | "animate-rotate-360"
  | "animate-rotate-90"
  | "animate-rotate-in"
  | "animate-rotate-out"
  | "animate-rotational-wave"
  | "animate-rubber-band"
  | "animate-scale"
  | "animate-shake"
  | "animate-sink"
  | "animate-skew"
  | "animate-slide-in-bottom"
  | "animate-slide-in-left"
  | "animate-slide-in-right"
  | "animate-slide-in-top"
  | "animate-slide-out-bottom"
  | "animate-slide-out-left"
  | "animate-slide-out-right"
  | "animate-slide-out-top"
  | "animate-slide-rotate-in"
  | "animate-slide-rotate-out"
  | "animate-slide-up-fade"
  | "animate-spin-clockwise"
  | "animate-spin-counter-clockwise"
  | "animate-squeeze"
  | "animate-sway"
  | "animate-swing"
  | "animate-swing-drop-in"
  | "animate-tada"
  | "animate-tilt"
  | "animate-vertical-bounce"
  | "animate-wobble"
  | "animate-zoom-in"
>;
export type BaseEffect = LiteralUnion<"ripple" | "click" | "none">;
export type BaseAspect = LiteralUnion<"auto" | "square" | "video">;
export type BaseIcon = LiteralUnion<keyof VuiIconItems>;
export type BaseTag = keyof HTMLElementTagNameMap | Component | string;
