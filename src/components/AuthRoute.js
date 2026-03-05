// 权限路由组件
// 核心逻辑：有token 则展示路由内容，无token 则重定向到登录页
// 1.从token模块导入获取token的函数
// 2.从react-router-dom导入Navigate组件用于重定向
import { getToken } from '@/utils/token'
import { Navigate } from 'react-router-dom'

function AuthRoute({ children }) {
  const token = getToken()
  if (token) {
    // <> 片段可以用来包裹多个子元素，避免渲染额外的 DOM 节点
    return <>
      {children}
    </>
  } else {
    //replace 表示替换当前路由，避免无限循环
    return <Navigate to="/login" replace />
  }
}

export default AuthRoute