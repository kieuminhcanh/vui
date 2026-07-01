import type { ObjectDirective, DirectiveBinding } from "vue";
import { useDataUi } from "#vui/composables";
import "../components/Base/Tooltip/style.css";

export const vTooltip: ObjectDirective = {
  mounted(el: HTMLElement, { value }: DirectiveBinding) {
    el.classList.add("v-tooltip");
    el.dataset.tooltip = value.text || value;
    el.dataset.tooltipOptions = useDataUi(value.options || { position: "top" });
  },
};

export default vTooltip;
