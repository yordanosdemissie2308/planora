import * as SecureStore from 'expo-secure-store'

const SESSION_TOKEN_KEY = 'planora.session.access_token'

export const secureStorage = {
  getAccessToken: () => SecureStore.getItemAsync(SESSION_TOKEN_KEY),
  setAccessToken: (token: string) => SecureStore.setItemAsync(SESSION_TOKEN_KEY, token),
  clearAccessToken: () => SecureStore.deleteItemAsync(SESSION_TOKEN_KEY),
}
