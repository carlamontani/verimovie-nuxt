export interface ApiError {
  statusCode?: number
  message?: string
}

export interface FetchError {
  data?: {
    message?: string
  }
  message?: string
}

export function getErrorMessage(e: unknown, defaultMessage: string): string {
  const err = e as FetchError
  return err.data?.message || err.message || defaultMessage
}