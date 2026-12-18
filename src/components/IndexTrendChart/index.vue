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
                <span style="color: #bfbfbf;font-size: 16px;">暂无指标趋势数据</span>
            </el-col>
        </el-row>
    </div>
</template>
<script>
import * as echarts from 'echarts'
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
            if (!this.produceChartData.days) {
                this.show = false
                return
            }
            let legendData = []
            let seriesData = []
            if (this.cameraLength > 0) {
                legendData = ['销量', '日活', '纯度']
                seriesData = [
                    {
                        name: '销量',
                        type: 'bar',
                        // yAxisIndex: 0,
                        // tooltip: {
                        //     valueFormatter: function(value) {
                        //         return value + '瓶'
                        //     }
                        // },
                        data: this.produceChartData.saless
                    },
                    {
                        name: '日活',
                        type: 'line',
                        yAxisIndex: 1,
                        // tooltip: {
                        //     valueFormatter: function(value) {
                        //         return value + '%'
                        //     }
                        // },
                        data: this.produceChartData.dailyLifes
                    },
                    {
                        name: '纯度',
                        type: 'line',
                        yAxisIndex: 1,
                        // tooltip: {
                        //     valueFormatter: function(value) {
                        //         return value + '%'
                        //     }
                        // },
                        data: this.produceChartData.puritys
                    }
                ]
            } else {
                legendData = ['销量', '日活']
                seriesData = [
                    {
                        name: '销量',
                        type: 'bar',
                        // yAxisIndex: 0,
                        // tooltip: {
                        //     valueFormatter: function(value) {
                        //         return value + '瓶'
                        //     }
                        // },
                        data: this.produceChartData.saless
                    },
                    {
                        name: '日活',
                        type: 'line',
                        yAxisIndex: 1,
                        // tooltip: {
                        //     valueFormatter: function(value) {
                        //         return value + '%'
                        //     }
                        // },
                        data: this.produceChartData.dailyLifes
                    }
                ]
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
                        str += params[1].data.formatDay + '</br>'
                        for (var i = 0; i < params.length; i++) {
                            if (i == 0) {
                                str +=
                                    params[i].marker +
                                    params[i].seriesName +
                                    ': ' +
                                    params[i].data + '瓶' +

                                    '</br>'
                            } else if (i == 2) {
                                str +=
                                    params[i].marker +
                                    params[i].seriesName +
                                    ': ' +
                                    params[i].data + '%' +

                                    '</br>'
                            } else {
                                str +=
                                    params[i].marker +
                                    params[i].seriesName +
                                    ': ' +
                                    params[i].value + '%' +

                                    '</br>'
                            }

                        }
                        return str

                    },
                    confine: true
                },
                grid: [{
                    left: '5%',
                    bottom: '38%',
                    top: '10%',
                    right: '7%'
                }],

                legend: {
                    bottom: '10',
                    data: legendData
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
                        }
                        // axisLine: {
                        //     show: false // 不显示坐标轴线
                        // },
                        // show: false

                    }
                ],

                yAxis: [
                    {
                        type: 'value',
                        // name: 'Precipitation',
                        min: 0,
                        // max: 250,
                        // interval: 0,
                        minInterval: 1,
                        axisLabel: {
                            formatter: '{value} 瓶'
                        },
                        splitLine: {
                            show: false // 去掉网格线
                        }
                    },
                    {
                        type: 'value',
                        // name: 'Temperature',
                        min: 0,
                        max: 100,
                        interval: 20,
                        axisLabel: {
                            formatter: '{value} %'
                        },
                        splitLine: {
                            show: false // 去掉网格线
                        }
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
