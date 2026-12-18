<template>
  <div>
    <div class="flex align-content page-header">
      <div class="title">采购需求转化-新建</div>
    </div>
    <div class="p20">
      <div class="fs">
        <div>年度：{{addBo.year}}年</div>
        <div class="ml-30px fs">
          到货月份：
          <el-select v-model="addBo.arrivalMonth"  class="select-width" clearable placeholder="到货月度">
            <el-option
                v-for="item in futureMonths"
                :key="item.value"
                :label="item.label"
                :value="item.value"
            ></el-option>
          </el-select>
        </div>
        <div class="ml-30px">数量(台):{{addBo.num}}</div>
      </div>
      <div class="info" v-for="(item,index) in addBo.details" :key="index">
         <div class="g1">
           <div>
             <span>{{item.devSpecification}}</span>
             <span class="ml-20px">{{item.version}}</span>
             <span class="ml-20px">{{item.brand}}</span>
             <span class="ml-20px">总计 <span class="color">{{item.num}}</span>台</span>
           </div>
           <el-table
               border
               :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '14px' }"
               :row-style="{ backgroundColor: '#F3F3E5' }"
               :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '14px', fontWeight: 'bold', color: '#333333' }"
               :data="item.transManufacturerBos"
               height="250px"
               class="mt-15px"
           >
             <el-table-column label="冰箱厂商" prop="manufacturer" align="center" show-overflow-tooltip></el-table-column>
             <el-table-column label="分配比例(%)" prop="allocationRatio" align="center" show-overflow-tooltip></el-table-column>
             <el-table-column label="分配数量(台)" prop="num" align="center" show-overflow-tooltip>
               <template #header>
                 <div>分配数量({{item.transManufacturerBos.reduce((total,item)=>{
                   return total+parseInt(item.num)
                 },0)}}台)</div>
               </template>
               <template #default="{row}">
                 <el-input v-model="row.num" type="number" @change="rowChange($event,row,index)" :max="100" :min="0"></el-input>
               </template>
             </el-table-column>
           </el-table>
         </div>
         <div class="bar"></div>
         <div class="g2">
           <div class="bold">需求提报</div>
           <el-table
               border
               :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '14px' }"
               :row-style="{ backgroundColor: '#F3F3E5' }"
               :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '14px', fontWeight: 'bold', color: '#333333' }"
               :data="item.purchasingApplyBos"
               style="width: 40%"
               height="250px"
               class="mt-15px"
           >
             <el-table-column label="序号" type="index" min-width="50" align="center" show-overflow-tooltip></el-table-column>
             <el-table-column label="大区" prop="partitionName" align="center" show-overflow-tooltip></el-table-column>
             <el-table-column label="提报数量(台)" prop="applyNum" align="center" width="120" show-overflow-tooltip></el-table-column>
             <el-table-column label="提报人" prop="applyPerson" align="center" show-overflow-tooltip></el-table-column>
           </el-table>
         </div>
      </div>
      <div class="fc">
        <el-button @click="back">取消</el-button>
        <el-button type="primary" @click="submit">提交</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import {transSubmit, transSubmitInfo} from "/@/api/procurement";
import router from "/@/router";
import {ElMessage} from "element-plus";

const tableData=ref([{}])

const currentYear = new Date().getFullYear()
const currentMonth = new Date().getMonth() + 1
const addBo=ref({
  year:"",
  arrivalMonth:"",
  num:0,
  details:[]
})
const route=useRoute()
onMounted(()=>{
  if(typeof route.query.ids=='string'){
    let ids=JSON.parse(route.query.ids)
    transSubmitInfo(ids).then(res=>{
      if(res.success){
        addBo.value=res.data
        addBo.value.details.forEach((item:any,index:number)=>{
          item.transManufacturerBos.forEach((row:any)=>{
            rowChange(row.num,row,index)
          })
        })
      }
    })
  }

})
const futureMonths = computed(() => {
  const months:any = []
  if (!addBo.value.year) return months
  const selectedYearNum = parseInt(addBo.value.year)
  if (selectedYearNum === currentYear) {
    for (let month = currentMonth; month <= 12; month++) {
      months.push({
        label: String(month).padStart(2, '0'),  // 如 "07", "08"
        value: String(month).padStart(2, '0')
      })
    }
  }
  else if (selectedYearNum > currentYear) {
    for (let month = 1; month <= 12; month++) {
      months.push({
        label: String(month).padStart(2, '0'),
        value:String(month).padStart(2, '0')
      })
    }
  }
  console.log('m',selectedYearNum,currentYear,currentMonth)
  return months
})
const rowChange=(e:any,row:any,index:number)=>{
  if(e){
    row.allocationRatio=(+e/+addBo.value.details[index].num*100).toFixed(2)
  }else{
    row.allocationRatio=0
  }
}
const back=()=>{
  router.push({
    path:"/equipment_procurement/ProcurementTransformation"
  })
}
const submit=()=>{
  transSubmit(addBo.value).then(res=>{
    if(res.success){
      ElMessage.success('操作成功')
      back()
    }
  })
}

</script>

<style scoped lang="scss">
.page-header {
  padding: 20px 20px 0 20px;
  font-size: 28px;
  font-weight: bold;
  display: flex;
  align-items: center;
  .title {
    margin-right: 10px;
    font-size: 22px;
    font-weight: bold;
  }
}
.fs{
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.p20{
  padding: 20px;
  font-weight: bold;
}
.color{
  color: #FF0004;
}
.info{
  box-sizing: border-box;
  border: 2px solid white;
  background-color: #F3F3E5;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
  .g1{
    flex-grow: 1;
    max-width: 32%;
  }
  .g2{
    flex-grow: 2;
    max-width: 65%;
  }
  .bar{
    width: 2px;
    align-self: stretch;
    background-color: #DBDBCE;
  }
}
.bold{
  font-weight: bold;
}
.fc{
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
}
</style>