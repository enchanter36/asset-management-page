<template>
    <div v-if="show" :id="key" style="width: 100%; height: 100%;" />
    <div v-else>
        <el-row>
            <el-col :span="24" style="text-align: center;">
              <img src="../../views/Inventory/svg/no-data.svg" style="width: 80px;height: 80px" alt="">
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="24" style="text-align: center;">
                <span style="color: #bfbfbf;font-size: 16px;">暂无销量管理</span>
            </el-col>
        </el-row>
    </div>
</template>
<script>
import * as echarts from 'echarts'
import lixian from '/@/assets/lixian.png'
export default {
    props: {
        produceChartData: {
            type: Object,
            default: function() {
                return {}
            }
        },
        cameraLength: {
            type: Number
        }
    },
    data() {
        return {
            show: true,
            key: 'Produce-',
           produceChart:null

        }
    },
    updated() {
        this.$nextTick(() => {
            this.getPie()
        })
    },
    mounted() {
      this.getPie()
    },

    methods: {
        // 千分位
        toThousands(num) {
            return (num || 0).toString().replace(/(\d)(?=(?:\d{3})+$)/g, '$1,')
        },
        getPie() {
            if (this.produceChartData.days.length == 0) {
                this.show = false
                return
            } else {
                this.show = true
            }
            let legendData = []
            let seriesData = []
            console.log('wwwwwwwwwwwwwwww', this.produceChartData)
            if(this.produceChartData.isLocator) {
                seriesData = []
            } else {
                if (this.cameraLength > 0) {
                    seriesData = [
                        {
                            name: '销量',
                            type: 'bar',
                            // label: {
                            //     normal: {
                            //         show: true,
                            //         position: 'insideRight',
                            //         offset: [40, 0],
                            //         color: '#fff',
                            //         formatter: function(params) {
                            //             console.log('22222222222211111111111111111111', params)
                            //             return params.value;
                            //         }
                            //     }
                            // },
                            itemStyle:{
                                normal:{
                                    color:'#F2586E'
                                }
                            },

                            barWidth: 20,
                            data: this.produceChartData.dailyLifes
                        }
                        
                    ]
                }
            }
            
            // 绘制图表
           const dom = echarts.init(document.getElementById(this.key))
            let that = this
            // 指定图表的配置项和数据
            var option = {
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'none',
                        crossStyle: {
                            color: '#999'
                        }
                    },
                    formatter: params => {
                        // console.log('params', params)
                        var str = '' // 声明一个变量用来存储数据
                        str +=  params[0].data.reportAt + '</br>' + params[0].marker +  params[0].seriesName +  ': ' +  params[0].data.value + '箱'
                        return str

                    },
                    confine: true
                },
                grid: [{
                    left: '3%',
                    bottom: '30%',
                    top: '22%',
                    right: '1%'
                }],
                dataZoom: [
                    {
                        orient: "horizontal",
                        show: true,//控制滚动条显示隐藏
                        realtime: true, //拖动滚动条时是否动态的更新图表数据
                        height: 5, //滚动条高度
                        start: 0, //滚动条开始位置（共100等份）
                        end: 100,//滚动条结束位置
                        bottom: "5%",
                        zoomLock: true, //控制面板是否进行缩放

                    },

                    {
                        type: 'inside',
                        brushSelect: true,
                        start: 0,
                        end: 100,
                        xAxisIndex: [0],
                    }

                    ],

                legend: {
                    bottom: '0',
                    show:false,
                    itemWidth: 15,
                    itemHeight: 15,
                    data: legendData,
                    // data: [
                    //     {icon: 'image://' + lixian, name: '销量'},
                    // ]


                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.produceChartData.days,
                        splitLine: {
                            show: false
                        },
                        axisTick: {
                            show: false
                        },
                        axisPointer: {
                            type: 'shadow'
                        },
                        axisLine: {
                            lineStyle: {
                                width: 4,
                                color: '#D8D8D8'
                            }
                        },
                        axisLabel: {
                            fontSize: 10,
                            formatter: (value, index,params) => {
                                const isOnline = this.produceChartData.dailyLifes.filter(item => item.reportAt == value)[0].isOnline
                                return isOnline == 1 ? value : `${value}{b|}` 
                            },
                            rich: {
                                b: {
                                    width: 12,
                                    height: 12,
                                    align: 'center',
                                    lineHeight: 15,
                                    backgroundColor: {
                                        image: lixian
                                    }
                                },
                            }


                        }
                        
                        
                     

                    }
                ],

                yAxis: [
                    {
                        type: 'value',
                        name: '箱',
                        min: 0,
                        minInterval: 1,
                        axisLabel: {
                            formatter: '{value} '
                        },
                        splitLine: {
                            show: false // 去掉网格线
                        },
                        nameTextStyle: {
							align: 'left', // 将名称左对齐
							padding: [0, 0, 0, -18], // 调整左侧偏移，数值可根据需要调整
							fontSize: 10, // 设置名称字体大小
                            color: '#ccc', 
						},
                        axisLabel: {
							color: '#ccc', // 设置字体颜色为灰色
							fontSize: 10,
						},
                    }

                ],
                series: seriesData
            }
            // 使用刚指定的配置项和数据显示图表。
            dom.setOption(option)
          window.addEventListener('resize', function () {
            console.log('resize')
            // 重新调整图表大小
            dom.resize();
          });
        }
    }
}
</script>
