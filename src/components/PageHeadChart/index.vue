<script setup lang="ts">
import * as echarts from 'echarts'
import { reactive } from 'vue';
import {ref, onMounted, defineAsyncComponent} from 'vue'
const myEcharts = defineAsyncComponent(() => import('./myEcharts.vue'))

interface Props {
	title?: string;
	height?: string;
	dataX?: Array;
  dateY?: Array;
  count?: string | Number,
  unit: string,
  colorstart: string,
  colorend: string,
  showExchange: Boolean,
  desc: string
}
const toThousands = (num:any) =>{
    return (num || 0).toString().replace(/(\d)(?=(?:\d{3})+$)/g, '$1,')
}
const props = withDefaults(defineProps<Props>(), {
	width: '100%',
	height: '100%',
  title: '',
  count: '',
  unit: '',
  colorstart: '',
  colorend: '',
  showExchange: false,
  desc: '',
	dataX: [],
  dateY: []
});
const emit = defineEmits(['exchangeFunc'])
const option = reactive({
  tooltip: {
    show: true, // 是否显示
    trigger: 'axis', // 触发类型  'item'图形触发：散点图，饼图等无类目轴的图表中使用； 'axis'坐标轴触发；'none'：什么都不触发。
    axisPointer: {
        // 坐标轴指示器配置项。
        type: 'line', // 'line' 直线指示器  'shadow' 阴影指示器  'none' 无指示器  'cross' 十字准星指示器。
        axis: 'auto', // 指示器的坐标轴。
        snap: true // 坐标轴指示器是否自动吸附到点上
    },

    confine: false, // 是否将 tooltip 框限制在图表的区域内。
    formatter: function(arg:any) {
        return (arg[0].name + '</br>' +  arg[0].seriesName + ':' + (arg[0].data == null ? arg[0].data : toThousands(arg[0].data))  + props.unit)

    }
  },
  
  xAxis: {
    type: 'category',
    show: false,
    data: props.dateY
  },
  yAxis: {
    type: 'value',
    show: false,
  },
  
  series: [
    {
      name: props.title,
      type: 'line',
      showSymbol: false,
      smooth: true,
      itemStyle: {
          normal: {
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
                              color: props.colorstart
                          },
                          {
                              offset: 1,
                              color: props.colorend
                          }
                      ]
                  )
              }
          },
          emphasis: {
              color: '#409EFF',
              borderColor: '#409EFF'
          }
      },
      data:  props.dataX,
    }
  ]
});
const exchange = () => {
  console.log('wwwwwwwwwwwwwww', props.title)
  emit('exchangeFunc', props.title)
}
</script>

<template>
    <div class="echarts-box-style">
        <el-row class="title-box">
            <div class="page-title">{{ props.title }}</div>
            <div
                v-if="props.showExchange"
                class="page-more animate__animated animate__flipInY"
                @click="exchange"
            >
                <SvgIcon  :name="'change'" type="svg" :size="14"/>
            </div>
        </el-row>
        <el-row v-if="props.dataX.length > 0">
            <div class="parte-echarts">
                <myEcharts :option="option" />
            </div>
        </el-row>
        <div
        class="ziwushuju"
            v-show="props.dataX.length === 0"
        >
            暂无数据
        </div>
        <el-row class="page-count">
          <el-col :span="12">
                <div class="page-footer-left animate__animated animate__fadeIn">
                    {{ desc }}
                </div>
            </el-col>
            <el-col :span="12">
                <div
                    class="page-footer-right animate__animated animate__fadeIn"
                >
                    {{ count }}
                </div>
            </el-col>
          </el-row>
    </div>
	
</template>
<style lang="scss" scoped>
.echarts-box-style {
  height: 140px;
}
.title-box {
  display: flex;
  justify-content: space-between;
}
.page-title {
  font-weight: 600;
  font-size: 18px;
  color: #333333;

}

.parte-echarts {
  width: 100%;
  height: 90px;
}
.ziwushuju {
  height: 90px;
  line-height: 90px;
  padding: 10px 0; 
  width: 100%; 
  color: #909399;
}
.page-count {

  font-weight: 600;
  font-size: 18px;
  color: #333333;
  text-align: right;
}
.page-footer-left {
    left: 0;
    position: absolute;
    font-size: 14px;
    font-weight: bold;
    color: #a4a4a4;
}
.page-footer-right {
    height: 10px;
    padding-right: 10px;
    line-height: 20px;
    float: right;
    font-size: 20px;
    font-weight: bold;
    color: #333;
}
</style>
