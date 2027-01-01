import type { AxiosInstance } from 'axios'

export default abstract class ApiModule {

  protected readonly axios: AxiosInstance

  constructor(axios: AxiosInstance) {
    this.axios = axios
  }

}
