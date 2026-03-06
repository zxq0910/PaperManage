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
import { PlusOutlined } from '@ant-design/icons'
import { Link, useSearchParams } from 'react-router-dom'
import './index.scss'
import ReactQuill from 'react-quill-new'
import 'react-quill-new/dist/quill.snow.css'
import { publishArticleAPI, getArticleDetailAPI, updateArticleAPI } from '@/apis/article'
import { useEffect, useState } from 'react'
import { useChannel } from '@/hooks/useChannel'
const { Option } = Select

const Publish = () => {
  // 获取频道数据
  const { channelList } = useChannel()

  // 上传文件成功后触发的事件
  const [imageList, setImageList] = useState([])
  const onChange = (info) => {
    setImageList(info.fileList)
  }
  // 上传前校验文件大小
  const beforeUpload = (file) => {
    const isLt10M = file.size / 1024 / 1024 < 10
    if (!isLt10M) {
      message.error('图片大小不能超过 10MB!')
    }
    return isLt10M
  }
  // 封面类型改变时触发的事件
  const [imageType, setImageType] = useState(0)
  const onChangeType = (e) => {
    setImageType(e.target.value)
  }


  // 表单提交处理函数
  const onFinish = async (formValue) => {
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
        // 这里的url处理逻辑是新增时候的逻辑
        // 编辑文章时需要做处理
        images: imageList.map(item => {
          if (item.response) {
            return item.response.data.url  // 新增文章时，item.response有值
          }
          return item.url   // 编辑文章时，item.response没有值，直接返回url
        })  //图片列表
      },
      channel_id
    }
    // 2. 发送请求,如果有id,则是编辑文章,否则是发布新文章
    if (articleId) {
      // 编辑文章请求
      await updateArticleAPI({ ...reqData, id: articleId })
    } else {
      // 发布新文章请求
      await publishArticleAPI(reqData)
    }

    //成功后清空表单
    form.resetFields()
    setImageList([])
    setImageType(0)
    message.success(articleId ? '编辑成功' : '发布成功')
  }

  // 回填数据
  const [searchParams] = useSearchParams()
  const articleId = searchParams.get('id')
  // 获取实例
  const [form] = Form.useForm()
  useEffect(() => {
    // 如果有id，才需要回填数据，否则就是发布新文章
    if (articleId) {
      // 1.通过id获取文章详情
      async function getArticleDetail() {
        const res = await getArticleDetailAPI(articleId)
        form.setFieldsValue({
          ...res.data,
          type: res.data.cover.type//回填封面类型
        })
        // 为什么无法直接回填图片列表？
        // 因为图片列表是一个数组，而setFieldsValue只能回填简单类型的值
        // 所以需要先把图片列表转换为对象数组，每个对象都有url属性
        setImageType(res.data.cover.type)//回填图片列表
        setImageList(res.data.cover.images.map(url => {
          return { url }
        }))
      }
      getArticleDetail()
    } else {
      // 如果是发布新文章时，必须清空表单和状态！！！
      form.resetFields()//清空表单数据
      setImageList([])//清空图片列表
      setImageType(0)//类型默认为0
    }
  }, [articleId, form])

  return (
    <div className="publish">
      <Card
        title={
          <Breadcrumb items={[
            { title: <Link to={'/'}>首页</Link> },
            { title: `${articleId ? '编辑' : '发布'}文章` },
          ]}
          />
        }
      >
        <Form
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ type: 0 }}//默认封面类型为无图（value值为0）
          onFinish={onFinish}
          form={form}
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
              {channelList.map(item => (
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
              beforeUpload={beforeUpload}//上传前校验文件大小
              maxCount={imageType}//控制最大上传图片数量
              fileList={imageList}//回填图片列表
            >
              <div style={{ marginTop: 8 }}>
                <PlusOutlined />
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
                {articleId ? '编辑文章' : '发布文章'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Publish