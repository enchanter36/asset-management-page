<template>
 <div class="p20">
   <div class="flex align-content page-header">
     <div class="title">采购需求转化详情</div>
   </div>
   <div>
     <div class="area">
       <div class="fb">
         <div class="area-title">单号:{{detailData.code}} <el-tag type="warning">{{detailData.statusStr}}</el-tag></div>
         <el-button type="primary" @click="toSubmission" v-if="detailData.status!=20&&detailData.status!=60">查看采购需求提报明细</el-button>
       </div>
       <div class="line"></div>
       <div class="area-content">
         <div class="fs">
           <div class="w20">
             <span class="label">年度:</span>
             {{detailData.year}}
           </div>
           <div class="w20">
             <span class="label">到货月份:</span>
             {{detailData.arrivalMonth}}
           </div>
           <div class="w20">
             <span class="label">需求数量（台）:</span>
             {{detailData.num}}
           </div>

         </div>
         <div class="fs mt-20px">
           <div class="w20">
             <span class="label">申请人:</span>
             {{detailData.applyUserName}}
           </div>
           <div class="w20">
             <span class="label">申请时间:</span>
             {{detailData.createAt}}
           </div>
           <div class="w20">
             <span class="label">发货申请数量（台）:</span>
             {{detailData.deliverNum}}
           </div>
         </div>
         <div class="fs mt-20px">
           <div class="w20">
             <span class="label">审批完成时间:</span>
             {{detailData.approveCompleteTime}}
           </div>
           <div class="w20">
             <span class="label">更新时间:</span>
             {{detailData.updateAt}}
           </div>
           <div class="w20">
             <span class="label">验收完成数量（台）:</span>
             {{detailData.acceptanceNum}}
           </div>
         </div>
       </div>
     </div>
     <div class="area">
       <div class="area-title">审批进度</div>
       <div class="line"></div>
       <el-card class="box-card">
         <el-steps :active="currentActive" align-center>
           <el-step class="tep-sbox" :title="ProcurementTransStatusEnum.Status[item.status]" v-for="(item, index) in detailData.approveHistories" :key="index" :icon="SuccessFilled">
             <template v-slot:description>
               <div>
                 {{ item.approveUserName }}
               </div>
               <div v-if="item.time">
                 {{ item.time }} <span v-if="item.step !== 1">{{ '(用时: ' + getTime(item.duration) + ')' }}</span>
               </div>
               <div v-if="item.remark" class="desc-remark">审批意见：{{ item.remark }}</div>
             </template>
           </el-step>
         </el-steps>
       </el-card>
     </div>

     <div class="area">
       <div class="area-title">采购需求转化明细</div>
       <el-table
           border
           :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
           :row-style="{ backgroundColor: '#F3F3E5' }"
           :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
           :data="detailData.details"
           style="width: 100%; overflow-x: auto; text-align: center"
       >
         <el-table-column show-overflow-tooltip type="index" label="序号" width="80" ></el-table-column>
         <el-table-column label="规格型号" prop="devSpecification" width="150" show-overflow-tooltip align="center" sortable></el-table-column>
         <el-table-column label="版本" prop="version" width="150" show-overflow-tooltip align="center" sortable></el-table-column>
         <el-table-column label="品牌" prop="brand" width="140" show-overflow-tooltip align="center" sortable></el-table-column>
         <el-table-column label="冰箱厂商" prop="manufacturer" width="140" show-overflow-tooltip align="center" sortable></el-table-column>
         <el-table-column label="备产数量(台)" prop="num" width="150" show-overflow-tooltip align="center"></el-table-column>
         <el-table-column label="发货申请数量(台)" prop="deliverNum" width="170" show-overflow-tooltip align="center"></el-table-column>
         <el-table-column label="验收完成数量(台)" prop="acceptanceNum" width="170" show-overflow-tooltip align="center"></el-table-column>
         <el-table-column label="分配比例(%)" prop="allocationRatio" width="150" show-overflow-tooltip align="center"></el-table-column>
         <el-table-column label="备产计划单号" prop="" min-width="170" show-overflow-tooltip align="center"></el-table-column>
       </el-table>
     </div>
   </div>

 </div>
</template>

<script setup lang="ts">

import {transDetail} from "/@/api/procurement";
import {SuccessFilled} from "@element-plus/icons-vue";
import ProcurementTransStatusEnum from "/@/dictionaries/ProcurementTransStatusEnum";

const currentActive = ref(0);
const route=useRoute()
const detailData=ref({})
onMounted(()=>{
  if(route.query.id&&typeof route.query.id=='string'){
    transDetail(route.query.id).then(res=>{
      if(res.success){
        detailData.value=res.data
      }
    })
  }
})
const getTime = (val: any) => {
  let h = parseInt(val / 60 / 60);
  let m = parseInt((val / 60) % 60);
  let s = parseInt(val % 60);
  //三元表达式 补零 如果小于10 则在前边进行补零 如果大于10 则不需要补零
  h = h < 10 ? '0' + h : h;
  m = m < 10 ? '0' + m : m;
  s = s < 10 ? '0' + s : s;
  // console.log('小时',  `${h}:${m}:${s}`)
  return `${h}:${m}:${s}`;
};
const router=useRouter()
const toSubmission=()=>{
  router.push({
    path:"/equipment_procurement/ProcurementSubmission",
    query:{
      code:detailData.value.code
    }
  })
}
</script>

<style scoped lang="scss">
.page-header {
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
.p20{
  padding: 20px;
}
.area{
  box-sizing: border-box;
  border: 2px solid white;
  background-color: #F3F3E5;
  margin-top: 15px;
  border-radius: 3px;
  &-title{
    padding: 10px 25px;
    font-size: 22px;
    font-weight: bold;
  }
  &-content{
    padding: 20px;
  }
  .w20{
    width: 20%;
  }
}
.line{
  width: 100%;
  height: 2px;
  background-color: #DBDBCE;
}
.label{
  color: #A7A69B;
}
.fb{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.fs{
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
</style>