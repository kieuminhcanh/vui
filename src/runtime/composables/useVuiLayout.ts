// import { inject, ref, type InjectionKey, type Ref } from 'vue'

// export interface AppLayoutItem {
//   position: string
//   order: number
//   id: string
// }

// interface AppLayoutEvents {
//   items: Ref<AppLayoutItem[]>
//   addLayoutItem: (item: AppLayoutItem) => void
//   updateLayoutItem: (id: string, item: AppLayoutItem) => void
//   removeLayoutItem: (id: string) => void
//   clearLayoutItems: () => void
// }

// export const VUI_APP_LAYOUT: InjectionKey<AppLayoutEvents> = Symbol('app:AppLayoutItems')
// export const useAppLayout = () => inject(VUI_APP_LAYOUT, {} as AppLayoutEvents)

// export const useVuiLayoutProvider = () => {
//   const items = ref<AppLayoutItem[]>([])
//   const addLayoutItem = (item: AppLayoutItem) => {
//     items.value.push(item)
//   }

//   const updateLayoutItem = (id: string, item: AppLayoutItem) => {
//     const index = items.value.findIndex(item => item.id === id)
//     if (index !== -1) {
//       items.value[index] = item
//     }
//   }

//   const removeLayoutItem = (id: string) => {
//     const index = items.value.findIndex(item => item.id === id)
//     if (index !== -1) {
//       items.value.splice(index, 1)
//     }
//   }

//   const clearLayoutItems = () => items.value = []

//   return {
//     items,
//     addLayoutItem,
//     updateLayoutItem,
//     removeLayoutItem,
//     clearLayoutItems,
//   }
// }
