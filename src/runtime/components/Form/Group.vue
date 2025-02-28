<template>
  <div class="v-form-group">
    <slot name="label">
      <label
        class="v-form-label"
        :class="{ 'after:content-[\'*\'] after:text-red-500': required }"
      >{{ label }}</label>
    </slot>
    <slot name="hint">
      <p class="v-form-hint">
        {{ hint }}
      </p>
    </slot>
    <slot name="description">
      <p class="v-form-description">
        {{ description }}
      </p>
    </slot>
    <div class="v-form-group-item">
      <slot />
    </div>
    <slot name="help">
      <p class="v-form-help">
        {{ help }}
      </p>
    </slot>
    <slot name="error">
      <p class="v-form-error">
        {{ error }}
      </p>
    </slot>
  </div>
</template>

<script lang="ts" setup>
import { useVuiDefaults } from '#vui/composables'
import type { BaseBoolean } from '#vui/types'

export interface FormGroupProps {
  label?: string
  description?: string
  hint?: string
  help?: string
  error?: string
  required?: BaseBoolean
}

withDefaults(defineProps<FormGroupProps>(), useVuiDefaults('FormGroup'))
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-form {
      .v-form-group {
        @apply grid space-x-2 space-y-1 items-center;
        grid-template-rows: auto auto auto auto auto;
      }

      &[data-ui~="direction:vertical"] {
        .v-form-group {
          grid-template-areas: 'label hint' 'description description' 'input input' 'help help' 'error error';
        }
      }

      &[data-ui~="direction:horizontal"] {
        .v-form-group {
          grid-template-areas: '. hint' 'label input' '. description' '. help' '. error';
        }
      }

      .v-form-label {
        grid-area: label;
        @apply font-bold;
      }

      .v-form-hint {
        grid-area: hint;
        @apply text-sm text-gray-500 text-end;
      }

      .v-form-description {
        grid-area: description;
        @apply text-sm text-gray-500;
      }

      .v-form-group-item {
        grid-area: input;
      }

      .v-form-help {
        grid-area: help;
        @apply text-sm text-gray-500;
      }

      .v-form-error {
        grid-area: error;
        @apply text-sm text-red-500;
      }
    }
  }
</style>
