import {
  Card,
  Breadcrumb,
  Form,
  Button,
  Radio,
  Upload,
  Input,
  Space,
  Select,
  message
} from 'antd'
// import { PlusOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import './index.scss'
import ReactQuill from 'react-quill-new'
import 'react-quill-new/dist/quill.snow.css'
import { getChannelsAPI, publishArticleAPI } from '@/apis/article'
import { useState, useEffect } from 'react'
const { Option } = Select

const Publish = () => {
  // 获取频道数据
  const [channels, setChannels] = useState([])
  // 组件挂载时获取频道数据
  useEffect(() => {
    const getChannelList = async () => {
      const res = await getChannelsAPI()
      setChannels(res.data.channels)
    }
    getChannelList()
  }, [])

  // 上传文件成功后触发的事件
  const [imageList, setImageList] = useState([])
  const onChange = (info) => {
    setImageList(info.fileList)
  }
  // 封面类型改变时触发的事件
  const [imageType, setImageType] = useState(0)
  const onChangeType = (e) => {
    setImageType(e.target.value)
  }


  // 表单提交处理函数
  const onFinish = (formValue) => {
    // 提交前校验类型imageType是否和实际的图片列表iamgelist数量一致
    if (imageType !== imageList.length) {
      message.error('封面类型和图片数量不一致')
      return
    }
    const { title, content, channel_id } = formValue
    // 1.按照接口文档的格式处理收集到的表单数据
    const reqData = {
      title,
      content: content.trim(),
      cover: {
        type: imageType,
        images: imageList.map(item => item.response.data.url)  //图片列表
      },
      channel_id
    }
    // 2. 发送请求
    publishArticleAPI(reqData)
    //成功后清空表单
    formValue.resetFields()
  }

  return (
    <div className="publish">
      <Card
        title={
          <Breadcrumb items={[
            { title: <Link to={'/'}>首页</Link> },
            { title: '发布文章' },
          ]}
          />
        }
      >
        <Form
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ type: 0 }}//默认封面类型为无图（value值为0）
          onFinish={onFinish}
        >
          <Form.Item
            label="标题"
            name="title"
            rules={[{ required: true, message: '请输入文章标题' }]}
          >
            <Input placeholder="请输入文章标题" style={{ width: 400 }} />
          </Form.Item>
          <Form.Item
            label="频道"
            name="channel_id"
            rules={[{ required: true, message: '请选择文章频道' }]}
          >
            <Select placeholder="请选择文章频道" style={{ width: 400 }}>
              {/* value属性用户选中后会自动收集起来作为接口的提交字段 */}
              {channels.map(item => (
                <Option key={item.id} value={item.id}>{item.name}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item label="封面">
            <Form.Item name="type">
              <Radio.Group onChange={onChangeType}>
                <Radio value={1}>单图</Radio>
                <Radio value={3}>三图</Radio>
                <Radio value={0}>无图</Radio>
              </Radio.Group>
            </Form.Item>
            {/* listType：决定选择文件框的外观样式
                showUploadList：是否展示已上传文件列表
             */}
            {/* 封面类型为单图或三图时，展示上传文件框 */}
            {imageType !== 0 && <Upload
              listType="picture-card"
              showUploadList
              action={'http://geek.itheima.net/v1_0/upload'}//上传文件的接口地址
              name="image"//上传文件的字段名
              onChange={onChange}//上传文件成功后触发的事件
              maxCount={imageType}//控制最大上传图片数量
            >
              <div style={{ marginTop: 8 }}>
                {/* <PlusOutlined /> */}
                +
              </div>
            </Upload>
            }
          </Form.Item>

          <Form.Item
            label="内容"
            name="content"
            rules={[{ required: true, message: '请输入文章内容' }]}
          >
            {/* 富文本编辑器 */}
            <ReactQuill
              className="publish-quill"
              theme="snow"
              placeholder="请输入文章内容"
            />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 4 }}>
            <Space>
              <Button size="large" type="primary" htmlType="submit">
                发布文章
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Publish