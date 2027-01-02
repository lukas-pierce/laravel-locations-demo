import ApiModule from './api-module'
import type { UserResource } from '~/lib/types'

export interface Credentials {
  email: string
  password: string
}

interface UserResponse {
  data: UserResource
}

export default class AuthApi extends ApiModule {

  getCurrentUser() {
    return this.axios.get<UserResponse>('/api/user').then(r => r.data.data)
  }

  login(credentials: Credentials) {
    return this.axios.post<UserResponse>('/api/login', credentials).then(r => r.data.data)
  }

  register(data: Credentials & { name: string }) {
    return this.axios.post<UserResponse>('/api/register', data).then(r => r.data.data)
  }

  async logout() {
    await this.axios.post('/api/logout')
  }
}
