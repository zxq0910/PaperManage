// 封装柱状图组件
import * as echarts from 'echarts'
import { useEffect, useRef } from 'react'
// 把功能代码封装到组件中，把可变的部分抽象成prop参数
const BarChart = ({ title }) => {
  const chartRef = useRef(null)
  useEffect(() => {
    // 保证dom可用，才能进行图标的渲染
    // 1.获取渲染图标的dom节点
    const chartDom = chartRef.current
    // 2.图标初始化生成一个示例对象
    const myChart = echarts.init(chartDom);

    //3.准备图标参数
    const option = {
      title: {
        text: title
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: [
        {
          type: 'category',
          data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          axisTick: {
            alignWithLabel: true
          }
        }
      ],
      yAxis: [
        {
          type: 'value'
        }
      ],
      series: [
        {
          name: 'Direct',
          type: 'bar',
          barWidth: '60%',
          data: [10, 52, 200, 334, 390, 330, 220]
        }
      ]
    };
    //4.使用图标参数完成图标渲染
    option && myChart.setOption(option);

  }, [title])
  return (
    <div ref={chartRef} style={{ width: '500px', height: '400px' }}></div>
  )
}
export default BarChart