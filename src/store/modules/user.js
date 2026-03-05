import { create } from 'zustand'
import { request } from '@/utils'
import { devtools } from "zustand/middleware";// 开启devtools 方便调试,使用浏览器插件redux-devtools
import { setToken as setTokenUtils, getToken, removeToken } from '@/utils/token'
import { loginAPI, getProfileAPI } from '@/apis/user';

const userStore = create(devtools((set) => ({
  // 登录成功后 保存token, 初始值从localStorage获取
  token: getToken() || '',
  userInfo: {},
  // 同步设置token
  setToken: (token) => {
    set({ token })
    // 同步更新localStorage
    setTokenUtils(token)
  },

  // 异步方法 完成登录获取token
  fetchLogin: async (loginForm) => {
    //1.发送异步请求
    const res = await loginAPI(loginForm)
    console.log(res)
    // 2.提交同步token的操作
    set({ token: res.data.token })
    //存入localStorage
    setTokenUtils(res.data.token)
  },

  // 同步设置用户信息
  setUserInfo: (userInfo) => {
    set({ userInfo })
  },
  // 异步方法获取用户信息
  fetchUserInfo: async () => {
    //1.发送异步请求
    const res = await getProfileAPI()
    set({ userInfo: res.data })
  },
  // 退出登录，清理用户信息和token
  clearUserInfo: () => {
    set({ token: '', userInfo: {} })
    // 清理localStorage中的token
    removeToken()
  }
})))

export default userStore