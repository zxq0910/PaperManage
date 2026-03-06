// 自定义hooks：获取文章频道列表
import { useState, useEffect } from 'react'
import { getChannelsAPI } from '@/apis/article'

function useChannel() {
  // 1.获取频道列表所有的数据
  // 获取频道数据
  const [channelList, setChannelList] = useState([])
  // 组件挂载时获取频道数据
  useEffect(() => {
    const getChannelList = async () => {
      const res = await getChannelsAPI()
      setChannelList(res.data.channels)
    }
    getChannelList()
  }, [])
  // 2.return所有组件要用到的数据
  return {
    channelList
  }
}

export { useChannel }