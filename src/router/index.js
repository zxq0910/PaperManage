import { createBrowserRouter } from 'react-router-dom'
import Login from '@/pages/Login'
import Layout from '@/pages/Layout'
import AuthRoute from '@/components/AuthRoute'// 权限路由组件,有token 则展示路由内容，无token 则重定向到登录页

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <AuthRoute>
        <Layout />
      </AuthRoute>
      // 向AuthRoute组件传递children，用于展示路由内容
    ),
  },
  {
    path: '/login',
    element: <Login />,
  }
])
export default router
