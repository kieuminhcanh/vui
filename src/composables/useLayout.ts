import { useId, watch, onUnmounted } from "vue";
import { useAppLayout } from "./useVuiLayout";

export function useLayout(props: any) {
  const id = useId();

  const { addLayoutItem, updateLayoutItem, removeLayoutItem } = useAppLayout();

  if (typeof addLayoutItem !== "undefined") {
    addLayoutItem({
      position: props.position,
      order: props.order,
      id: props.position + "-" + id,
    });
  }

  onUnmounted(() => {
    removeLayoutItem(props.position + "-" + id);
  });

  watch(
    () => props.order,
    () => {
      updateLayoutItem(props.position + "-" + id, {
        order: props.order,
      });
    },
  );

  return { style: { gridArea: `${props.position}-${id}` } };
}
