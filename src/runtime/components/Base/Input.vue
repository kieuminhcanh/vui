<template>
  <VBase class="v-base-input-item p-0" v-bind="{ size }">
    <slot name="start-outer">
      <VBaseButton
        v-if="startOuterButton || startOuterIcon || startOuterAvatar"
        v-bind="{ ...startOuterButton, icon: startOuterIcon, avatar: startOuterAvatar }"
      />
    </slot>

    <VBase v-bind="{ variant, color, size, ...$attrs }" ref="el" class="v-base-input v-input-size px-3">
      <slot name="start">
        <VBaseButton v-if="icon || avatar" v-bind="{ icon, avatar, ...startButton }" />
      </slot>
      <div class="v-input focus:outline-0" :contenteditable="contenteditable">
        <slot />
      </div>
      <div v-if="$slots.popup" class="v-input-popup">
        <slot name="popup" v-bind="{ el }" />
      </div>
      <slot name="end">
        <VBaseAvatar v-if="loading" loading />
        <VBaseButton v-if="clearable" icon="$delete" @click.stop="$emit('clear')" />
        <VBaseButton v-if="endIcon || endAvatar" v-bind="{ icon: endIcon, avatar: endAvatar, ...endButton }" />
      </slot>
    </VBase>

    <slot name="end-outer">
      <VBaseButton
        v-if="endOuterButton || endOuterIcon || endOuterAvatar"
        padless
        v-bind="{ ...endOuterButton, icon: endOuterIcon, avatar: endOuterAvatar }"
      />
    </slot>
  </VBase>
</template>

<script
  lang="ts"
  setup
>
import { ref, useTemplateRef } from 'vue'
import type { BaseBoolean, BaseIcon, BaseProps, ButtonProps } from '#vui/types'

export interface BaseInputProps extends BaseProps {
  name?: string
  label?: string
  placeholder?: string
  required?: BaseBoolean
  readOnly?: BaseBoolean
  autoFocus?: BaseBoolean
  clearable?: boolean
  loading?: boolean
  contenteditable?: boolean
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url'
  startOuterButton?: ButtonProps
  startOuterIcon?: BaseIcon
  startOuterAvatar?: string
  endOuterButton?: ButtonProps
  endOuterIcon?: BaseIcon
  endOuterAvatar?: string
  icon?: BaseIcon
  avatar?: string
  endIcon?: BaseIcon
  endAvatar?: string
  startButton?: ButtonProps
  endButton?: ButtonProps
  buttonProps?: ButtonProps
}

defineEmits(['clear'])
defineOptions({
  inheritAttrs: false,
})

defineProps<BaseInputProps>()
const el = useTemplateRef('el')
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-base-input-item {
      @apply flex items-stretch gap-1 *:gap-2;

      .v-base-input {
        @apply grow flex items-stretch relative;

        .v-input {
          @apply grow flex items-stretch *:grow place-self-center;
        }
      }

      .v-input-size{
        &[data-ui~='size:xs'] {
          @apply h-6 text-xs;
        }

        &[data-ui~='size:sm'] {
          @apply h-8 text-sm;
        }

        &[data-ui~='size:md'] {
          @apply h-10 text-md;
        }

        &[data-ui~='size:lg'] {
          @apply h-12 text-lg;
        }

        &[data-ui~='size:xl'] {
          @apply h-14 text-xl;
        }

        &[data-ui~='size:2xl'] {
          @apply h-16 text-2xl;
        }
      }

      .v-input-popup {
        @apply absolute -bottom-0 left-0 right-0 translate-y-full max-h-80 z-10 overflow-y-auto overflow-x-hidden drop-shadow-xl bg-background-default;
      }
    }
  }
</style>
