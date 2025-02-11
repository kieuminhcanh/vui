import { createContentLoader } from 'vitepress'

export default createContentLoader('**/*.md', {
  transform(data) {
    return data.map(({ url }) => {
      const name = url.split('/').pop()?.split('.')?.shift()
      return {
        name,
        url,
      }
    }).filter(({ name }) => !!name)
  },
})
