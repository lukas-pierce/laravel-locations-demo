import axios, { type AxiosInstance } from 'axios'

import LocationsApi from './locations'

export default class Api {

  // http client
  public readonly axios: AxiosInstance

  // api modules
  public readonly locations: LocationsApi

  constructor() {
    // create http client
    const axiosInstance = axios.create({
      baseURL: '/',
    })

    this.axios = axiosInstance

    // create api modules
    this.locations = new LocationsApi(axiosInstance)
  }
}
