<template>
  <div class="pd20">
    <div class="title">资产管理</div>
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane label="设备采购" name="1">
        <div class="procure">
           <div class="procure-title">一、厂商信息</div>
          <el-table style="width: 100%;overflow-x: auto" class="mt-20px" border>
           <el-table-column
				show-overflow-tooltip prop="" label="厂商编码" width="100" align="center"></el-table-column>
           <el-table-column
				show-overflow-tooltip prop="" label="厂商名称" width="150" align="center"></el-table-column>
           <el-table-column
				show-overflow-tooltip prop="" label="厂商简称" width="100" align="center"></el-table-column>
           <el-table-column
				show-overflow-tooltip prop="" label="税号" width="150" align="center"></el-table-column>
           <el-table-column
				show-overflow-tooltip prop="" label="开户银行" width="200" align="center"></el-table-column>
           <el-table-column
				show-overflow-tooltip prop="" label="银行账户" width="150" align="center"></el-table-column>
           <el-table-column
				show-overflow-tooltip prop="" label="单位地址" width="200" align="center"></el-table-column>
           <el-table-column
				show-overflow-tooltip prop="" label="电话" width="150" align="center"></el-table-column>
           <el-table-column
				show-overflow-tooltip prop="" label="状态" width="100" align="center"></el-table-column>
           <el-table-column
				show-overflow-tooltip prop="" width="400" align="center">
             <template #header>
               <div class="table-top">保证金</div>
             </template>
             <el-table-column
				show-overflow-tooltip align="center" width="100">
               <template #header>
                 <div>年度</div>
               </template>
             </el-table-column>
             <el-table-column
				show-overflow-tooltip align="center" width="100">
               <template #header>
                 <div>总额</div>
               </template>
             </el-table-column>
             <el-table-column
				show-overflow-tooltip align="center" width="100">
               <template #header>
                 <div>罚款</div>
               </template>
             </el-table-column>
             <el-table-column
				show-overflow-tooltip align="center" width="100">
               <template #header>
                 <div>余额</div>
               </template>
             </el-table-column>
           </el-table-column>
            <el-table-column
				show-overflow-tooltip prop="" label="更新时间" width="150" align="center"></el-table-column>
          </el-table>
          <div class="procure-title mt-20px">二、价格型号</div>
          <el-table style="width: 100%;" class="mt-20px" border>
            <el-table-column
				show-overflow-tooltip prop="">
              <template #header>
                <el-select v-model="isAbbreviation">
                  <el-option label="厂商简称" :value="1"></el-option>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column
				show-overflow-tooltip prop="" label="厂家型号"></el-table-column>
            <el-table-column
				show-overflow-tooltip prop="" label="规格型号"></el-table-column>
            <el-table-column
				show-overflow-tooltip prop="" label="单价（未税）"></el-table-column>
            <el-table-column
				show-overflow-tooltip prop="" label="生效日期"></el-table-column>
            <el-table-column
				show-overflow-tooltip prop="" label="失效日期"></el-table-column>
          </el-table>
          <div class="procure-title mt-20px">三、订单规则</div>
          <div class="bc-gray mt-20px">
            <el-icon :size="20" class="mr-5px">
            <Warning />
          </el-icon>
            订单规则：量产：D+45，预约订单转正式订单也是45天；现货：默认D+10，下单时可以改
          </div>
          <div class="mt-20px">量产到货天数: <el-input size="small" class="w100px ml-5px"></el-input><span class="blue ml-15px">编辑</span></div>
          <div class="mt-20px">现货到货天数: <el-input size="small" class="w100px ml-5px"></el-input><span class="blue ml-15px">编辑</span></div>
          <div class="procure-title mt-20px">四、逾期罚款规则</div>
          <div class="bc-gray mt-20px">
            <el-icon :size="20" class="mr-5px">
              <Warning />
            </el-icon>
            逾期罚款规则：（0.5%/天）超100天保证金全扣
          </div>
          <div class="mt-20px">
            扣款规则:
            <el-input size="small" class="w100px ml-5px"></el-input>  %/天    超<el-input size="small" class="w100px ml-5px"></el-input>  天保证金全扣
            <span class="blue ml-15px">编辑</span>
          </div>
        </div>
      </el-tab-pane>
      <el-tab-pane label="配送规则" name="2">Config</el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">

import {Warning} from "@element-plus/icons-vue";

const activeName=ref<string>('1')
const isAbbreviation=ref<number>(1)
const handleClick=(e:any)=>{
  console.log(e)
}
</script>

<style scoped lang="scss">
.pd20{
  padding: 20px;
}
.title{
  font-weight: bold;
  font-size: 28px;
}
.procure{
  background-color: white;
  border-radius: 5px;
  padding: 20px;
  &-title{
    font-size: 18px;
    font-weight: bold;
  }
}
::v-deep .el-table_1_column_10 {
  background-color: #fae0e0 !important;
}
::v-deep .el-table_1_column_10_column_11{
  background-color: #fff7f7 !important;
}
::v-deep .el-table_1_column_10_column_12{
  background-color: #fff7f7 !important;
}
::v-deep .el-table_1_column_10_column_13{
  background-color: #fff7f7 !important;
}
::v-deep .el-table_1_column_10_column_14{
  background-color: #fff7f7 !important;
}
.bc-gray{
  background-color: #efefef;
  padding: 20px;
  display: flex;
  justify-content: flex-start;
  align-content: center;
}
.w100px{
  width: 70px;
}
.blue{
  color: #36a8ff;
}
</style>