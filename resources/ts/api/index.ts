import axios, { type AxiosInstance } from 'axios'

import AuthApi from './auth'
import LocationsApi from './locations'

export default class Api {

  // http client
  public readonly axios: AxiosInstance

  // api modules
  public readonly auth: AuthApi
  public readonly locations: LocationsApi

  constructor() {
    // create http client
    const axiosInstance = axios.create({
      baseURL: '/',
    })

    this.axios = axiosInstance

    // create api modules
    this.auth = new AuthApi(axiosInstance)
    this.locations = new LocationsApi(axiosInstance)
  }
}
