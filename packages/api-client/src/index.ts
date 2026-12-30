import { API_PREFIX } from '@planora/shared-constants'
import type { ApiErrorBody, HealthStatus } from '@planora/shared-types'

export type ApiClientOptions = {
  baseUrl: string
  credentials?: RequestCredentials
  getAccessToken?: () => Promise<string | null>
  fetchImpl?: typeof fetch
}

export class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly body?: ApiErrorBody,
  ) {
    super(message)
    this.name = 'ApiClientError'
  }
}

export class ApiClient {
  private readonly baseUrl: string
  private readonly credentials: RequestCredentials
  private readonly getAccessToken?: () => Promise<string | null>
  private readonly fetchImpl: typeof fetch

  constructor(options: ApiClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/$/, '')
    this.credentials = options.credentials ?? 'include'
    this.getAccessToken = options.getAccessToken
    this.fetchImpl = options.fetchImpl ?? fetch
  }

  async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const headers = new Headers(init.headers)
    if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')

    if (this.getAccessToken) {
      const token = await this.getAccessToken()
      if (token) headers.set('Authorization', `Bearer ${token}`)
    }

    const response = await this.fetchImpl(`${this.baseUrl}${API_PREFIX}${path}`, {
      ...init,
      headers,
      credentials: this.credentials,
    })

    if (!response.ok) {
      let body: ApiErrorBody | undefined
      try {
        body = await response.json() as ApiErrorBody
      } catch {
        body = undefined
      }
      const message = body && typeof body.message === 'string' ? body.message : `Request failed (${response.status})`
      throw new ApiClientError(response.status, message, body)
    }

    if (response.status === 204) return undefined as T
    return await response.json() as T
  }

  get<T>(path: string): Promise<T> {
    return this.request<T>(path, { method: 'GET' })
  }

  post<T>(path: string, body: unknown): Promise<T> {
    return this.request<T>(path, { method: 'POST', body: JSON.stringify(body) })
  }

  getHealth(): Promise<HealthStatus> {
    return this.get<HealthStatus>('/health')
  }
}
