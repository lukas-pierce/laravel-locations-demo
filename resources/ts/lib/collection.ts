export function firstIfArray<T>(arr: T | T[]): T | undefined {
  return Array.isArray(arr) ? arr[0] : arr
}
