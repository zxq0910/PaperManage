import { createBrowserRouter } from 'react-router-dom'
import Login from '@/pages/Login'
import Layout from '@/pages/Layout'
import AuthRoute from '@/components/AuthRoute'// 权限路由组件,有token 则展示路由内容，无token 则重定向到登录页
// import Home from '@/pages/Home'
// import Article from '@/pages/Article'
// import Publish from '@/pages/Publish'
import { lazy, Suspense } from 'react'
// 1.lazy函数对组件进行导入,用于实现路由懒加载,提高首屏加载速度
const Home = lazy(() => import('@/pages/Home'))
const Article = lazy(() => import('@/pages/Article'))
const Publish = lazy(() => import('@/pages/Publish'))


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
        element: (
          <Suspense fallback={<div>loading...</div>}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: '/article',
        element: (
          <Suspense fallback={<div>loading...</div>}>
            <Article />
          </Suspense>
        ),
      },
      {
        path: '/publish',
        element: (
          <Suspense fallback={<div>loading...</div>}>
            <Publish />
          </Suspense>
        ),
      },
    ]
  },
  {
    path: '/login',
    element: <Login />,
  }
])
export default router
