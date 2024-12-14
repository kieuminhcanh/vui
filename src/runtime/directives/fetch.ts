import type { ComponentPublicInstance, DirectiveBinding, VNode } from 'vue'

export const vFetch = {
  mounted(el: HTMLElement, binding: DirectiveBinding, vnode: VNode) {
    const instance = binding.instance as ComponentPublicInstance
    const { items } = binding.value

    console.log(instance?.$)

    if (vnode.appContext) {
      instance.provide('fetch-items', items)
    }

    console.log('fetch directive mounted with value:', binding)
  },
}
