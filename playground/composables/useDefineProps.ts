import { getCurrentWatcher } from 'vue'

export const useDefaults = (): any => {
  console.log(getCurrentInstance(), getCurrentScope(), getCurrentWatcher())
}
