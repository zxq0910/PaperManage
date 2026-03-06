import { Layout, Menu, Popconfirm } from 'antd'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import userStore from '@/store/modules/user'

import {
  HomeOutlined,
  DiffOutlined,
  EditOutlined,
  LogoutOutlined,
} from '@ant-design/icons'
import './index.scss'

const { Header, Sider } = Layout

const items = [
  {
    label: '首页',
    key: '/',
    icon: <HomeOutlined />,
  },
  {
    label: '文章管理',
    key: '/article',
    icon: <DiffOutlined />,
  },
  {
    label: '创建文章',
    key: '/publish',
    icon: <EditOutlined />,
  },
]

const GeekLayout = () => {
  const navigate = useNavigate()
  // 点击菜单切换路由到二级路由
  const onMemuClick = (e) => {
    // 切换路由到二级路由
    navigate(e.key)
  }

  // 反向高亮
  // 1.获取当前路由路径
  const location = useLocation()
  // 2.根据当前路由路径反向高亮菜单
  const selectedKey = location.pathname

  //触发获取用户个人信息
  const fetchUserInfo = userStore(state => state.fetchUserInfo)
  useEffect(() => {
    fetchUserInfo()
  }, [fetchUserInfo])
  // 获取用户姓名
  const name = userStore(state => state.userInfo.mobile)

  // 退出登录
  const clearUserInfo = userStore(state => state.clearUserInfo)
  const onConfirm = () => {
    // 触发退出登录操作
    clearUserInfo()
    // 跳转到登录页
    navigate('/login')
  }

  return (
    <Layout>
      <Header className="header">
        <div className="logo" />
        <div className="user-info">
          <span className="user-name">{name}</span>
          <span className="user-logout">
            <Popconfirm title="是否确认退出？" okText="退出" cancelText="取消" onConfirm={onConfirm}>
              <LogoutOutlined /> 退出
            </Popconfirm>
          </span>
        </div>
      </Header>
      <Layout>
        <Sider width={200} className="site-layout-background">
          <Menu
            mode="inline"
            theme="dark"
            selectedKeys={selectedKey}
            // 添加点击事件切换路由到二级路由
            onClick={onMemuClick}
            items={items}
            style={{ height: '100%', borderRight: 0 }}></Menu>
        </Sider>
        <Layout className="layout-content" style={{ padding: 20 }}>
          {/* 二级路由出口，用于展示子路由内容 */}
          <Outlet />
        </Layout>
      </Layout>
    </Layout>
  )
}
export default GeekLayout