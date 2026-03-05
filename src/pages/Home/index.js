import * as echarts from 'echarts'
import { useEffect } from 'react'




const Home = () => {
  useEffect(() => {
    // 保证dom可用，才能进行图标的渲染
    // 1.获取渲染图标的dom节点
    const chartDom = document.getElementById('main');
    // 2.图标初始化生成一个示例对象
    const myChart = echarts.init(chartDom);

    //3.准备图标参数
    const option = {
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
    // 图表实例化完成后，需要调用 resize 方法，否则图表会出现异常
    // myChart.resize()
  }, [])
  return (
    <div id="main" style={{ width: '500px', height: '400px' }}></div>
  )
}
export default Home