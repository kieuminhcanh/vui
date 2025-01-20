<template>
  <component
    :is="tag"
    :data-variant="variant"
    :data-color="color"
    :type="type"
    class="k-button"
    :disabled="props.loading || state.loading"
    v-bind="{ ...events, to: to }"
    :class="classes"
  >
    <!-- <div class="bg-red-100 aspect-square"> -->
    <!-- <Icon v-if="prependIcon" :name="prependIcon" /> -->
    <Icon v-if="icon" :name="icon" class="shrink-0 size-6" />
    <!-- <Icon v-if="loading || state.loading" name="i-mdi-loading" class="animate-spin" /> -->
    <!-- </div> -->
    <div v-if="$slots.default || text">
      <slot>
        {{ text }}
      </slot>
    </div>
    <Icon v-if="appendIcon" :name="appendIcon" />
  </component>
</template>

<script lang="ts" setup>
import { computed, reactive } from 'vue'
import type { RouterLinkProps } from 'vue-router'
import type { ButtonVariant } from '../types'
import Link from './Link.vue'

defineEmits(['click'])

const { color = 'default', variant = 'solid', ...props } = defineProps<Partial<{
  icon: string
  appendIcon: string
  prependIcon: string
  loading: boolean
  block: boolean
  text: string
  color: string
  variant: ButtonVariant
  to: string | RouterLinkProps
  onClick?: (event: MouseEvent) => unknown | Promise<unknown>
}>>()

const tag = props.to ? Link : 'button'
const type = props.to ? undefined : 'button'

const state = reactive({
  loading: false,
})

const classes = computed(() => ({
  [`color-${color}`]: color,
  [`variant-${variant}`]: variant,
  'w-full': props.block,
}))

const events = {
  onClick,
}

function onClick(event: MouseEvent) {
  const callback = props.onClick?.(event)
  if (callback instanceof Promise && 'then' in callback) {
    state.loading = true
    callback.finally(() => state.loading = false)
  }
}
</script>

<style>
  @import "../styles/main.css" theme(reference);

  @layer base {
    .k-button {
      @apply inline-flex items-center px-3 py-2 gap-2 cursor-pointer rounded-lg disabled:cursor-not-allowed select-none focus:ring;
    }
    
    [data-variant='text'] {

      &[data-color='default'] {
        @apply text-default-surface;

        &:hover {
          @apply bg-default-surface/5;
        }
      }

      &[data-color='primary'] {
        @apply text-primary;

        &:hover {
          @apply bg-primary/5;
        }
      }

      &[data-color='secondary'] {
        @apply text-secondary;

        &:hover {
          @apply bg-secondary/5;
        }
      }

      &[data-color='success'] {
        @apply text-success;

        &:hover {
          @apply bg-success/5;
        }
      }

      &[data-color='warning'] {
        @apply text-warning;

        &:hover {
          @apply bg-warning/5;
        }
      }

      &[data-color='error'] {
        @apply text-error;

        &:hover {
          @apply bg-error/5;
        }
      }

      &[data-color='info'] {
        @apply text-info;

        &:hover {
          @apply bg-info/5;
        }
      }
    }

    [data-variant='solid'] {
      @apply shadow-md;

      &[data-color='default'] {
        @apply bg-default text-default-surface;

        &:hover {
          @apply bg-default-surface/5;
        }
      }

      &[data-color='primary'] {
        @apply bg-primary text-primary-surface;

        &:hover {
          @apply bg-primary/70;
        }
      }

      &[data-color='secondary'] {
        @apply bg-secondary text-secondary-surface;

        &:hover {
          @apply bg-secondary/70;
        }
      }

      &[data-color='success'] {
        @apply bg-success text-success-surface;

        &:hover {
          @apply bg-success/70;
        }
      }

      &[data-color='warning'] {
        @apply bg-warning text-warning-surface;

        &:hover {
          @apply bg-warning/70;
        }
      }

      &[data-color='error'] {
        @apply bg-error text-error-surface;

        &:hover {
          @apply bg-error/70;
        }
      }

      &[data-color='info'] {
        @apply bg-info text-info-surface;

        &:hover {
          @apply bg-info/70;
        }
      }
    }

    [data-variant='tonal'] {

      &[data-color='default'] {
        @apply bg-default-surface/5 text-default-surface;

        &:hover {
          @apply bg-default-surface/10;
        }
      }

      &[data-color='primary'] {
        @apply bg-primary/5 text-primary;

        &:hover {
          @apply bg-primary/10;
        }
      }

      &[data-color='secondary'] {
        @apply bg-secondary/5 text-secondary;

        &:hover {
          @apply bg-secondary/10;
        }
      }

      &[data-color='success'] {
        @apply bg-success/5 text-success;

        &:hover {
          @apply bg-success/10;
        }
      }

      &[data-color='warning'] {
        @apply bg-warning/5 text-warning;

        &:hover {
          @apply bg-warning/10;
        }
      }

      &[data-color='error'] {
        @apply bg-error/5 text-error;

        &:hover {
          @apply bg-error/20;
        }
      }

      &[data-color='info'] {
        @apply bg-info/5 text-info;

        &:hover {
          @apply bg-info/20;
        }
      }
    }

    
    [data-variant='outlined'] {      
      @apply border;

      &[data-color='default'] {
        @apply border-default-surface/70 text-default-surface;

        &:hover {
          @apply bg-default-surface/5;
        }
      }

      &[data-color='primary'] {
        @apply border-primary/70 text-primary;

        &:hover {
          @apply bg-primary/5;
        }
      }

      &[data-color='secondary'] {
        @apply border-secondary/70 text-secondary;

        &:hover {
          @apply bg-secondary/5;
        }
      }

      &[data-color='success'] {
        @apply border-success/70 text-success;

        &:hover {
          @apply bg-success/5;
        }
      }

      &[data-color='warning'] {
        @apply border-warning/70 text-warning;

        &:hover {
          @apply bg-warning/5;
        }
      }

      &[data-color='error'] {
        @apply border-error/70 text-error;

        &:hover {
          @apply bg-error/5;
        }
      }

      &[data-color='info'] {
        @apply border-info/70 text-info;

        &:hover {
          @apply bg-info/5;
        }
      }
    }
  }
</style>
