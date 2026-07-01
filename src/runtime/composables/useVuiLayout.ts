import { inject, type InjectionKey, type Ref } from "vue";

export interface AppLayoutItem {
  position: string;
  order: number;
  id: string;
}

interface AppLayout {
  items: Ref<AppLayoutItem[]>;
  addLayoutItem: (item: AppLayoutItem) => void;
  updateLayoutItem: (id: string, item: Partial<AppLayoutItem>) => void;
  removeLayoutItem: (id: string) => void;
  clearLayoutItems: () => void;
}

export const VUI_APP_LAYOUT: InjectionKey<AppLayout> = Symbol("app:AppLayout");
export const useAppLayout = () => inject(VUI_APP_LAYOUT, {} as AppLayout);

export const useVuiLayoutProvider = (items: Ref<AppLayoutItem[]>) => {
  const addLayoutItem = (item: AppLayoutItem) => {
    items.value.push(item);
  };

  const updateLayoutItem = (id: string, item: Partial<AppLayoutItem>) => {
    const index = items.value.findIndex((item) => item.id === id);
    if (index !== -1) {
      items.value[index] = { ...items.value[index], ...item };
    }
  };

  const removeLayoutItem = (id: string) => {
    const index = items.value.findIndex((item) => item.id === id);
    if (index !== -1) {
      items.value.splice(index, 1);
    }
  };

  const clearLayoutItems = () => (items.value = []);

  return {
    items,
    addLayoutItem,
    updateLayoutItem,
    removeLayoutItem,
    clearLayoutItems,
  };
};
