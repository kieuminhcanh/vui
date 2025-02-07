export const useVuiTest = () => {
  const variants = ['none', 'text', 'tonal', 'outlined', 'solid']
  const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl']
  const src = 'https://picsum.photos/seed/picsum/200/300'
  const colors = ['default', 'primary', 'secondary', 'success', 'info', 'warning', 'error']

  return {
    variants,
    sizes,
    src,
    colors,
  }
}
