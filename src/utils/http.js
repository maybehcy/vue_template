import router from '@/router'
import axios from 'axios'
import domMessage from './messageOnce.js'
import useUserStore from '@/stores/useUserStore'

// 实例化 domMessage
const message = new domMessage()

class http {
  constructor() {
    this.timeout = 10000000 * 60
    this.baseURL = import.meta.env.VITE_API_URL
    this.pendingMap = new Map()
  }

  getPendingKey(config) {
    let { url, method, params, data } = config
    if (typeof data === 'string')
      try {
        data = JSON.parse(data)
      } catch (e) {
        /* ignore */
      }
    return [url, method, JSON.stringify(params), JSON.stringify(data)].join('&')
  }

  addPending(config) {
    const key = this.getPendingKey(config)
    if (this.pendingMap.has(key)) {
      const controller = this.pendingMap.get(key)
      controller.abort()
      this.pendingMap.delete(key)
    }
    const controller = new AbortController()
    config.signal = controller.signal
    this.pendingMap.set(key, controller)
  }

  removePending(config) {
    const key = this.getPendingKey(config)
    if (this.pendingMap.has(key)) {
      this.pendingMap.delete(key)
    }
  }

  cancelAll() {
    this.pendingMap.forEach((controller) => {
      controller.abort()
    })
    this.pendingMap.clear()
  }

  mergeOptions(obj = {}) {
    return {
      timeout: this.timeout,
      baseURL: this.baseURL,
      ...obj
    }
  }

  setInterceptor(instance) {
    instance.interceptors.request.use(
      async (config) => {
        this.addPending(config)
        config.headers.token = localStorage.getItem('token') || ''
        if (!config.data && config.method === 'get' && !config?.hearders?.['Content-Type']) {
          config.data = true
          config.headers['Content-Type'] = 'application/json;charset=UTF-8;'
        }

        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )
    instance.interceptors.response.use(
      (response) => {
        this.removePending(response.config)
        if (response.status === 200) {
          if (Array.isArray(response.data)) {
            return response.data
          }
          if (response.data.err === 1) {
            return Promise.reject(response.message)
          }
          if (response.data && response.data.code === 200) {
            if (response.data.data || response.data.dataInfo) {
              return response.data.data || response.data.dataInfo
            }
          }
          return response.data
        }
        if (response.status === 404) {
          return Promise.reject(response, '404')
        }
        if (response.status === 401) {
          return Promise.reject(response, '401')
        }
        return response.data
      },
      (error) => {
        error.config && this.removePending(error.config)
        return Promise.reject(error?.response ? error.response : error)
      }
    )
  }

  require(options) {
    const config = this.mergeOptions(options)
    const instance = axios.create()
    this.setInterceptor(instance)
    return instance(config)
  }

  // 局部响应拦截
  async response(options) {
    try {
      const data = await this.require(options)
      return data
    } catch (error) {
      if (axios.isCancel(error)) {
        return Promise.reject(error)
      }
      console.log(error)
      if (error?.status == 401) {
        message.error(error?.data?.message || '登录失效，请重新登录！')

        setTimeout(async () => {
          const userStore = useUserStore()
          await userStore.logoutApp()

          router.replace('/login')
        }, 1000)
        return Promise.reject(error)
      } else if (error?.status == 404) {
        message.error(error?.data?.message || '请求资源不存在！')
      } else if (error?.status == 405) {
        message.error(error?.data?.message || '服务器错误！')
      } else if (error?.status == 500) {
        message.error(error?.data?.message || `服务器错误,状态码${error?.status}！`)
      }

      return Promise.reject(error)
    }
  }
  setParamsSecret(data) {
    let params = `${data}`
    if (data instanceof Object) {
      params = JSON.stringify(data)
    }

    return params
  }
  get(url, params, config = {}) {
    return this.response({
      url,
      method: 'get',
      ...config,
      params
    })
  }

  post(url, data, config = {}) {
    const { aes = false, isFormData = false, deep = true } = config
    let params = aes
      ? {
        data: this.setParamsSecret(data)
      }
      : data
    if (isFormData) {
      config.headers = {
        ...(config.headers || {}),
        'Content-Type': 'application/x-www-form-urlencoded'
      }
      params = new URLSearchParams(params)
    }

    return this.response({
      url,
      method: 'post',
      ...config,
      data: params
    })
  }

  put(url, data, config = {}) {
    const { aes = false, isFormData = false, deep = true } = config
    let params = aes
      ? {
        data: this.setParamsSecret(data)
      }
      : data
    if (isFormData) {
      config.headers = {
        ...(config.headers || {}),
        'Content-Type': 'application/x-www-form-urlencoded'
      }
      params = new URLSearchParams(params)
    }

    return this.response({
      url,
      method: 'put',
      ...config,
      data: params
    })
  }

  delete(url, config = {}) {
    return this.response({
      url,
      method: 'delete',
      ...config
    })
  }
}

export default new http()
