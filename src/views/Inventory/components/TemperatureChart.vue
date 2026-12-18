<template>
    <div v-if="show" id="chart" style="width: 100%; height: 100%;" />
    <div v-else>
        <el-row>
            <el-col :span="24" style="text-align: center;">
                <svg-icon name="no-data" style="height: 60px;width: 60px;margin-top: 10px;" />
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="24" style="text-align: center;">
                <span style="color: #bfbfbf;font-size: 16px;">暂无温度变化记录数据</span>
            </el-col>
        </el-row>
    </div>
</template>
<script>
import * as echarts from 'echarts'
import dayjs from 'dayjs'
export default {
    props: {
        dataList: {
            type: Object
        }

    },
    data() {
        return {
            show: true
        }
    },
    mounted() {
        // window.onresize = () => {
        //     // 调用methods中的事件
        //     setTimeout(() => {
        //         try {
        //             console.log('try')
        //             this.produceChart.resize()
        //         } catch (error) {
        //             console.log(error)
        //         }
        //     }, 500)
        // }
        this.$nextTick(() => {
            this.getChart()
        })
    },
    methods: {
        getChart() {
            if (!this.dataList.xData) {
                this.show = false
            }
            let charts = echarts.init(document.getElementById('chart'))
            charts.clear()

            let option = {
                grid: [
                    // {
                    //     x: '1%', // x 偏移量
                    //     y: '1%', // y 偏移量
                    //     width: '99%', // 宽度
                    //     height: '80%' // 高度
                    // }
                    {
                        left: 20,
                        top: 20,
                        right: 10,
                        bottom: 20
                    }
                ],
                legend: {
                    top: '0%'
                },
                tooltip: {
                    trigger: 'axis',
                    show: true,
                    confine: true,
                    axisPointer: {
                        type: 'shadow'
                    },
                    formatter: params => {
                        var str = '' // 声明一个变量用来存储数据
                        str += params[0].name  + '</br>'

                        // 图显示的数据较多时需要循环数据，这样才可以成功的给多条数据添加单位
                        for (var i = 0; i < params.length; i++) {
                            if (i === 0) {
                                str +=
                                    // params[i].marker +
                                    params[i].seriesName +
                                    ': ' +
                                    params[i].data +
                                    '℃' +
                                    '</br>'
                            } else {
                                str +=
                                    // params[i].marker +
                                    params[i].seriesName +
                                    ': ' +
                                    params[i].data +
                                    '℃' +
                                    '</br>'
                            }
                        }
                        return str
                    }
                },
                xAxis: {
                    type: 'category',
                    show: false,
                    data: this.dataList.xData,
                    axisLine: { onZero: false }
                },
                yAxis: {
                    type: 'value',
                    show: false
                },
                dataZoom: [
                    {
                        'height': 12,
                        bottom: '1%',
                        type: 'slider',
                        xAxisIndex: 0,
                        filterMode: 'none',
                        showDetail: false
                    }
                ],
                series: [
                    {
                        name: '平均温度',
                        data: this.dataList.avgTemps,
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        itemStyle: {
                            normal: {
                                color: new echarts.graphic.LinearGradient(
                                    0,
                                    0,
                                    0,
                                    1,
                                    [
                                        {
                                            offset: 0,
                                            color: '#e7b695'
                                        },
                                        {
                                            offset: 1,
                                            color: '#cb615e'
                                        }
                                    ]
                                ),
                                lineStyle: {
                                    // 颜色渐变
                                    color: new echarts.graphic.LinearGradient(
                                        0,
                                        0,
                                        0,
                                        1,
                                        [
                                            {
                                                offset: 0,
                                                color: '#e7b695'
                                            },
                                            {
                                                offset: 1,
                                                color: '#cb615e'
                                            }
                                        ]
                                    )
                                }
                            }
                            // emphasis: {
                            //     color: '#cb615e',
                            //     borderColor: '#cb615e'
                            // }
                        }
                    },
                    {
                        name: '温度',
                        data: this.dataList.temps,
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        itemStyle: {
                            normal: {
                                color: new echarts.graphic.LinearGradient(
                                    0,
                                    0,
                                    0,
                                    1,
                                    [
                                        {
                                            offset: 0,
                                            color: '#56c5ca'
                                        },
                                        {
                                            offset: 1,
                                            color: '#89b7e7'
                                        }
                                    ]
                                ),
                                lineStyle: {
                                    // 颜色渐变
                                    color: new echarts.graphic.LinearGradient(
                                        0,
                                        0,
                                        0,
                                        1,
                                        [
                                            {
                                                offset: 0,
                                                color: '#56c5ca'
                                            },
                                            {
                                                offset: 1,
                                                color: '#89b7e7'
                                            }
                                        ]
                                    )
                                }
                            }
                            // emphasis: {
                            //     color: '#89b7e7',
                            //     borderColor: '#89b7e7'
                            // }
                        }
                    }

                ]
            }
            charts.setOption(option)
        }
    }
}
</script>
