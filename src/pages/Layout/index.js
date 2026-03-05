import { request } from '@/utils'
import { useEffect } from 'react'

const Layout = () => {
  useEffect(() => {
    // 发送请求获取用户信息
    request.get('/user/profile').then(res => {
      console.log(res)
    })
  }, [])

  return (
    <div>
      <div>header</div>
      <div>content</div>
      <div>footer</div>
    </div>
  )
}
export default Layout