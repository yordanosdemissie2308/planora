export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

export function truncate(value: string, maxLength: number): string {
  if (maxLength < 0) throw new RangeError('maxLength must be non-negative')
  return value.length <= maxLength ? value : `${value.slice(0, maxLength).trimEnd()}…`
}

export function safeJsonParse<T>(input: string, fallback: T): T {
  try {
    return JSON.parse(input) as T
  } catch {
    return fallback
  }
}
