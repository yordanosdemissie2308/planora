import { ApiClient } from '@planora/api-client'
import { secureStorage } from './secure-storage'

export const mobileApi = new ApiClient({
  baseUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000',
  credentials: 'omit',
  getAccessToken: secureStorage.getAccessToken,
})
