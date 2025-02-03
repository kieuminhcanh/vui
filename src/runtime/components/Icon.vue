<template>
  <Icon
    :icon="_icon"
    v-bind="props"
  />
</template>

<script lang="ts" setup>
import { Icon, type IconProps as IconifyIconProps } from '@iconify/vue'
import { computed } from 'vue'

export type vuiIcon = 'home' | 'info' | 'success' | 'warning' | 'error' | 'close' | string

export interface IconProps extends Partial<IconifyIconProps> {
  icon?: vuiIcon
}

const { icon = '', ...props } = defineProps<IconProps>()

const prefix = 'mdi'
const aliases: { mdi: Record<string, string> } = {
  mdi: {
    calendar: 'calendar',
    cancel: 'close-circle',
    checkboxIndeterminate: 'minus-box',
    checkboxOff: 'checkbox-blank-outline',
    checkboxOn: 'checkbox-marked',
    clear: 'close-circle',
    close: 'close',
    collapse: 'chevron-up',
    complete: 'check',
    delete: 'close-circle',
    delimiter: 'circle',
    dropdown: 'menu-down',
    edit: 'pencil',
    error: 'close-circle',
    expand: 'chevron-down',
    eyeDropper: 'eyedropper',
    file: 'paperclip',
    first: 'page-first',
    info: 'information',
    last: 'page-last',
    loading: 'cached',
    menu: 'menu',
    minus: 'minus',
    next: 'chevron-right',
    plus: 'plus',
    prev: 'chevron-left',
    radioOff: 'radiobox-blank',
    radioOn: 'radiobox-marked',
    ratingEmpty: 'star-outline',
    ratingFull: 'star',
    ratingHalf: 'star-half-full',
    sortAsc: 'arrow-up',
    sortDesc: 'arrow-down',
    subgroup: 'menu-down',
    success: 'check-circle',
    treeviewCollapse: 'menu-down',
    treeviewExpand: 'menu-right',
    unfold: 'unfold-more-horizontal',
    upload: 'cloud-upload',
    warning: 'alert-circle',

  },
}

const _icon = computed(() => icon?.startsWith('$') ? prefix + ':' + aliases[prefix][icon.slice(1)] : icon)
</script>

<style lang="scss"></style>
