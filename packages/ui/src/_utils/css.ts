export const toCssLength = (value: string | number | undefined): string | undefined => {
  return typeof value === 'number' ? `${value}px` : value
}
