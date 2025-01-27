export function useFileName(input: string) {
  return input.split('/')?.pop()?.split('.').shift()
}
