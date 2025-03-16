<template>
  <slot name="activator" v-bind="{ open, close, toggle }" />
  <VOverlay v-model="modelValue" :target="activator">
    <VDock :position="position" drawer>
      <slot />
    </vdock>
  </VOverlay>
</template>

<script lang="ts" setup>
import VOverlay from '#vui/components/Overlay/Index.vue'

export interface ModalProps {
  modalValue?: boolean
  activator?: string
  position?: LiteralUnion<'top' | 'bottom' | 'left' | 'right' | 'center'>
}

const props = withDefaults(defineProps<ModalProps>(), {
  position: 'center',
})
console.log(props)

const modelValue = defineModel<boolean>({ default: false })

function open() {
  modelValue.value = true
}

function close() {
  modelValue.value = false
}

function toggle() {
  modelValue.value = !modelValue.value
}

// export default defineComponent<ModalProps>({
//   slots: ['activator', 'default'],
//   props: {
//     activator: {
//       type: String,
//       default: 'parent',
//     },
//     position: {
//       type: String,
//       default: 'center',
//     },
//     modalValue: {
//       type: Boolean,
//       default: false,
//     },
//   },
//   emits: ['update:modelValue'],
//   setup(props, { slots, emit, expose }) {
//     const activatorSlot = slots.activator?.({}).shift()
//     const show = ref(props.modalValue)

//     function onClick() {
//       show.value = !show.value
//       emit('update:modelValue', show.value)
//     }
//     expose({ onClick })

//     return () => {
//       if (activatorSlot) {
//         return [h(activatorSlot, { onClick })].concat(show.value ? h(VOverlay, { ...props, 'onUpdate:modelValue': onClick }, () => slots.default?.()) : [])
//       }
//       return (show.value ? h(VOverlay, { ...props, 'onUpdate:modelValue': onClick }, () => slots.default?.()) : [])
//     }
//   },
//   mounted() {
//     if (this.$slots.activator?.({})) {
//       return
//     }

//     if (this.$props.activator === 'parent') {
//       this.$el.parentElement?.addEventListener('click', () => {
//         this.$.exposed?.onClick()
//       })
//     }
//   },
// })
</script>
