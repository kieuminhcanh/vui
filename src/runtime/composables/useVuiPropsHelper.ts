import { computed } from 'vue'

export const hasEvents = (props: any, attrs: any) => Object.entries({ ...props, ...attrs }).some(([key, value]) => key.match(/^(on[A-Z]|to|href)/) && value)

export const isLink = (props: any) => props.to || props.href
