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
    return () => slots.default?.({ props })
  },
})
</script>

<style lang="scss">

</style>
