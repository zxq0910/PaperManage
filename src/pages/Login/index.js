import './index.scss'
import { Card, Form, Input, Button, message } from 'antd'
import logo from '@/assets/logo.png'
import userStore from '@/store/modules/user'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const fetchLogin = userStore(state => state.fetchLogin)
  const navigate = useNavigate()
  //必须用异步函数，因为登录是异步操作
  const onFinish = async values => {
    console.log('Success:', values);
    //触发异步登录操作fetchLogin
    await fetchLogin(values)
    // 登录成功后，跳转到首页
    navigate('/')
    // 提示用户
    message.success('登录成功')
  };

  return (
    <div className="login">
      <Card className="login-container">
        <img className="login-logo" src={logo} alt="" />
        {/* 登录表单 在输入框失焦或内容改变时触发校验 */}
        <Form onFinish={onFinish} validateTrigger={['onBlur', 'onChange']}>
          <Form.Item
            name="mobile"
            //多条校验逻辑，先校验第一条，第一条校验通过后校验第二条
            rules={[
              {
                required: true,
                message: '请输入手机号!'
              },
              {
                pattern: /^1[3-9]\d{9}$/,
                message: '请输入正确的手机号'
              }
            ]}>
            <Input size="large" placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item name="code"
            rules={[{ required: true, message: '请输入验证码!' }]}
          >
            <Input size="large" placeholder="请输入验证码" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" size="large" block>
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Login