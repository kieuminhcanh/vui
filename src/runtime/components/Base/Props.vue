<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent<{ props: Record<string | 'defaults', any> }>({
  props: {
    props: {
      type: Object,
      default: () => ({}),
    },
  },
  setup({ props }, { slots }) {
    console.log('Props', props)

    return () => slots.default?.(props.defaults || props)
  },
})
</script>

<style lang="scss">

</style>
