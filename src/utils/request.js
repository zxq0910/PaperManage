// 封装axios请求
import axios from 'axios'
import { getToken } from '@/utils/token'
import userStore from '@/store/modules/user'
import { removeToken } from '@/utils/token'
import { useNavigate } from 'react-router-dom'

//1.根域名配置
//2.超时时间配置
//3.请求拦截器
//4.响应拦截器

const request = axios.create({
  baseURL: 'http://geek.itheima.net/v1_0',
  timeout: 5000
})

// 添加请求拦截器
// 在请求发送之前 做拦截 插入一些自定义的配置 [参数的处理]
request.interceptors.request.use((config) => {
  // 操作config，注入token数据
  // 按照后端的格式要求做token的拼接
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, (error) => {
  return Promise.reject(error)
})

// 添加响应拦截器
//在响应返回到客户端之前 做拦截 处理返回的数据
request.interceptors.response.use((response) => {
  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么
  return response.data
}, (error) => {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  // 监控401错误 跳转到登录页
  if (error.response.status === 401) {
    // 1.清理token
    removeToken()
    // 2.跳转到登录页
    const navigate = useNavigate()
    navigate('/login')
    window.location.reload()
  }
  return Promise.reject(error)
})

export { request }