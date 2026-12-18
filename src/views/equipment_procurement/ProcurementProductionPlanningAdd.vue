<template>
	<div>
        <PageMain class="page-centent header-box">
            <div class="title">采购备产计划-新建</div>
            <div class="centent-box">
                <div class="title-1 mb-20px">1、选择状态为已拒绝的采购备产计划单：</div>
                <div class="title-1 mb-20px">
                    单号：
                    <el-select v-model="approver" clearable placeholder="请选择单号" filterable class="select-class" @change="changeCode">
                        <el-option v-for="item in codeListOption" :key="item.code" :label="item.code" :value="item.code" />
                    </el-select>
                </div>
                <div class="card-box mb-20px">
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">冰箱厂商：</span><span>{{ data1.manufacturer || '--'}}</span></el-col>
                        <el-col :span="8"><span class="h-color">年份：</span><span>{{ data1.year || '--'}}</span></el-col>
                        <el-col :span="8"><span class="h-color">到货月份：</span><span>{{ data1.arrivalMonth || '--'}}</span></el-col>
                    </el-row>
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">规格型号：</span><span>{{ data1.devSpecification || '--'}}</span></el-col>
                        <el-col :span="8"><span class="h-color">品牌：</span><span>{{ data1.brand || '--'}}</span></el-col>
                        <el-col :span="8"><span class="h-color">备产数量(台)：</span><span>{{ data1.stockUpNum || '--'}}</span></el-col>
                    </el-row>
                     <el-row>
                         <el-col :span="8"><span class="h-color">版本：</span><span>{{ data1.version || '--'}}</span></el-col>
                     </el-row>
                </div>
                <div class="flex justify-content-space-between  mb-20px">
                    <div class="title-1">2、重新分配被拒绝的订单:</div>
                    <div class="flex-align-content-center add-button" @click="clickAddManFacturer()"><el-icon :size="14" color="red"><Plus /></el-icon> <span>增加厂商</span></div>
                </div>
                <el-table 
                    :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
                    :row-style="{ backgroundColor: '#F3F3E5' }"
                    :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
                    :data="addTableData" 
                    max-height="45vh"
                    style="width: 100%">
                    <el-table-column type="index" label="序号" width="120" />
                    <el-table-column prop="manufacturer" label="冰箱厂商" min-width="180" align="center">
                        <template #default="scope">
                            <el-select v-model="scope.row.manufacturer" clearable placeholder="请选择冰箱厂商" filterable>
                                <el-option v-for="item in manufacturerOption" :key="item.value" :label="item.label" :value="item.value" />
                            </el-select>
                        </template>
                    </el-table-column>
                    <el-table-column prop="num" label="分配数量(台)" min-width="180" align="center">
                        <template #default="scope">
                           
                             <el-input-number v-model="scope.row.num" :precision="0" :step="1" step-strictly :min="1" @change="changeNum(scope.$index,scope.row)">
                                
                            </el-input-number>
                        </template>
                    </el-table-column>
                    <el-table-column prop="proportion" label="分配比例(%)" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.proportion }}
                        </template>
                    </el-table-column>
                     
                     <el-table-column  min-width="180" align="center">
                        <template #default="scope">
                            <el-icon class="cursor-pointer" v-if="scope.$index != 0" @click="clickDelete(scope.$index)"><Delete /></el-icon>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="footer-box">
                <el-button type="info" @click="clickCancelButton()">取消</el-button>
                <el-button type="primary" @click="clickCommitButton()">提交</el-button>
            </div>
        </PageMain>
    </div>
</template>
<script setup lang="ts">
import {  Plus, Delete } from '@element-plus/icons-vue';
import {
	stockUpPlanQueryRejectList,
    stockUpPlanQueryPurchaseContractList,
    stockUpPlanSubmit
} from '../../api/equipment_procurement'
import { dayjs, ElMessage, ElMessageBox, CascaderProps } from 'element-plus';
const router = useRouter();
const data1 = ref<any>({})
const z_num = ref(0)
const addTableData = ref([
    {
        manufacturer: '',
        proportion: 0,
        num: 0,
    }
])
const approver = ref()
const codeListOption = ref<any>([])
const manufacturerOption =  ref<any>([])
const clickAddManFacturer = () => {
    addTableData.value.push({
        manufacturer: '',
        proportion: 0,
        num: 0,
    })
}
const getstockUpPlanQueryRejectList = () => {
    
    stockUpPlanQueryRejectList().then(res => {
        codeListOption.value = res.data
    })
}
const getstockUpPlanQueryPurchaseContractList = () => {
    const params = {
        id: data1.value.id
    }
    stockUpPlanQueryPurchaseContractList(params).then(res => {
        manufacturerOption.value = res.data.map((item:any) => {
			return {
				label: item.manufacturer,
				value: item.manufacturer
			}
		})
    })
}
const changeCode = (e: any) => {
    if(e) {
        data1.value = codeListOption.value.filter((err:any) =>  err.code == e)[0]
        getstockUpPlanQueryPurchaseContractList()
    } else {
        data1.value = {}
        manufacturerOption.value = []
        addTableData.value = [
            {
                manufacturer: '',
                proportion: 0,
                num: 0,
            }
         ]
    }
    
}
const changeNum = (index:any,row:any) => {
    if(!data1.value.stockUpNum) {
        ElMessage({
			message: '请选择单号',
			type: 'warning',
		})
        return
    }
    let s_num = 0
    addTableData.value.map(item => {
        s_num += item.num
    })
    z_num.value = s_num
    let s_proportion = 0
    s_proportion =  Math.round((row.num / data1.value.stockUpNum * 100) * 100) / 100;
    addTableData.value[index].proportion = s_proportion
    if(s_num > data1.value.stockUpNum) {
        ElMessage({
			message: '分配总数量必须等于备产计划的备产数量',
			type: 'warning',
		})
    }
   
}
const clickDelete = (index:any) => {
    addTableData.value.splice(index, 1)
    let s_num = 0
    addTableData.value.map(item => {
        s_num += item.num
    })
    z_num.value = s_num
}
const clickCancelButton = () => {
    router.push({
		path: '/equipment_procurement/ProcurementProductionPlanning',
	});
}
const clickCommitButton = () => {
    if(hasDuplicateByKey(addTableData.value, 'manufacturer' )) {
        ElMessage({
			message: '冰箱厂商不能重复',
			type: 'warning',
		})
        return
    }
    if(data1.value.stockUpNum !==  z_num.value) {
        ElMessage({
			message: '分配总数量必须等于备产计划的备产数量',
			type: 'warning',
		})
        return
    }
    const params = {
        id: data1.value.id,
        reassignManufacturerBos: addTableData.value
    }
    stockUpPlanSubmit(params).then(res => {
        router.push({
            path: '/equipment_procurement/ProcurementProductionPlanning',
        });
    })
    
}
const hasDuplicateByKey = (arr:any,key:any) => {
     const seen = new Set();
  for (const obj of arr) {
    const value = obj[key];
    if (seen.has(value)) {
      return true;
    }
    seen.add(value);
  }
  return false;
}
onMounted(() => {
	getstockUpPlanQueryRejectList()
});
</script>

<style lang="scss" scoped>
.select-class {
    width: 200px;
}
.h-color {
    color: #a8abb2;
}
.verificationImg {
    width: 180px;
    height: 48px;
}
.page-centent {
    .title {
		margin-right: 10px;
		font-size: 22px;
		font-weight: bold;
        margin-bottom: 14px;
	}
    .centent-box {
        padding: 24px 40px;
        border: 1px solid #ffffff;
		border-radius: 4px;
		background: #f3f3e5;
		width: 100%;
		height: calc(100vh - 200px);
		overflow-y: auto;
        .add-button {
            display: flex;
            align-items: center;
            color: red;
            cursor: pointer;
        }
        .title-1 {
            font-weight: 600;
            font-size: 20px;
        }
        .card-box {
            padding: 24px 32px;
            width: 100%;

            border: 1px solid #D8D8D8;
        }
    }
    .footer-box {
        padding-top: 20px;
        display: flex;
        justify-content: center;
    }
}
</style>