import { createBrowserRouter } from 'react-router-dom'
import Login from '@/pages/Login'
import Layout from '@/pages/Layout'
import AuthRoute from '@/components/AuthRoute'// 权限路由组件,有token 则展示路由内容，无token 则重定向到登录页
import Home from '@/pages/Home'
import Article from '@/pages/Article'
import Publish from '@/pages/Publish'

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      // 向AuthRoute组件传递children，用于展示路由内容
      <AuthRoute>
        <Layout />
      </AuthRoute>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/article',
        element: <Article />,
      },
      {
        path: '/publish',
        element: <Publish />,
      },
    ]
  },
  {
    path: '/login',
    element: <Login />,
  }
])
export default router
