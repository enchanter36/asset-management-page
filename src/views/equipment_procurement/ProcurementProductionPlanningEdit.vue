<template>
	<div>
        <PageMain class="page-centent header-box">
            <div class="title">采购备产计划-编辑</div>
            <div class="centent-box mb-20px">
                
                <div class="flex justify-content-space-between  mb-20px">
                    <div class="title-1">单号：{{  chuanzhiRow.code || '--'  }} <span class="status">{{ chuanzhiRow.statusStr || '--' }}</span></div>
                </div>
                <div class="card-box mb-20px">
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">年度：</span><span>{{ chuanzhiRow.year || '--' }}</span></el-col>
                        <el-col :span="8"><span class="h-color">备产数量(台)：</span><span>{{ chuanzhiRow.stockUpNum || '--' }}</span></el-col>
                        <el-col :span="8"><span class="h-color">品牌：</span><span>{{ chuanzhiRow.brand || '--' }}</span></el-col>
                    </el-row>
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">规格型号：</span><span>{{ chuanzhiRow.devSpecification || '--' }}</span></el-col>
                        <el-col :span="8"><span class="h-color">冰箱厂商：</span><span>{{ chuanzhiRow.manufacturer || '--' }}</span></el-col>
                        <el-col :span="8"><span class="h-color">发货申请数量(台)：</span><span>{{ chuanzhiRow.deliverNum || '--' }}</span></el-col>
                    </el-row>
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">到货月份：</span><span>{{ chuanzhiRow.arrivalMonth || '--' }}</span></el-col>
                        <el-col :span="8"><span class="h-color">版本：</span><span>{{ chuanzhiRow.version || '--'}}</span></el-col>
                        <el-col :span="8" style="text-align: right;color: red;">*修改后的数量不得小于发货申请数量，数量为0时厂商确认后自动作废</el-col>
                    </el-row>
                    
                </div>
                <el-table 
                    :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
                    :row-style="{ backgroundColor: '#F3F3E5' }"
                    :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
                    :data="addTableData" 
                    style="width: 100%">
                    <el-table-column prop="serialNum" label="序号" width="120" />
                    <el-table-column prop="code" label="申请单号" min-width="180" align="center">
                        <template #default="scope">
                           {{ scope.row.code }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="partitionName" label="大区" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.partitionName }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="num" label="需求数量(台)-可修改" min-width="180" align="center">
                        <template #default="scope">
                            <el-input-number v-model="scope.row.num" :precision="0" :step="1" step-strictly :min="0" >
                                
                            </el-input-number>
                        </template>
                    </el-table-column>
                    <el-table-column prop="sendOutNum" label="发货申请数量(台)" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.sendOutNum }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="checkAndAcceptNum" label="验收完成数量(台)" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.checkAndAcceptNum }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="createByName" label="申请人" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.createByName }}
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
import { stockUpPlanQueryApplyList, stockUpPlanEdit } from '../../api/equipment_procurement'
import {  Plus, Delete, SuccessFilled } from '@element-plus/icons-vue';
// import { Edit, SuccessFilled } from '@element-plus/icons-vue';
import { useRoute } from 'vue-router';
const router = useRouter();
const route = useRoute();
const chuanzhiRow = ref<any>({})

const addTableData = ref([])
const getstockUpPlanQueryApplyList = () => {
    const params = {
        id: chuanzhiRow.value.id
    }
    stockUpPlanQueryApplyList(params).then(res => {
        addTableData.value = res.data
    })
}
const clickCancelButton = () => {
    router.push({
		path: '/equipment_procurement/ProcurementProductionPlanning',
	});
}
const clickCommitButton = () => {
    let list = []
    list = addTableData.value.map((item:any) => {
        return {
            id: item.id,
            index: item.serialNum,
            num: item.num
        }
    })
    
    const params = {
        id:  chuanzhiRow.value.id,
        applyEditPos: list
    }
    stockUpPlanEdit(params).then(res => {
        router.push({
            path: '/equipment_procurement/ProcurementProductionPlanning',
        });
    })
    
}
onMounted(() => {
    const row =  history.state?.row
    if(row) {
        chuanzhiRow.value = JSON.parse(row)
        getstockUpPlanQueryApplyList()
        console.log('route.params', chuanzhiRow.value)
    }
   
    // clickLookApprovalDetails(route.query.processId)
    // getDeviceBorrowApplyFetchDetail(route.query.id)
    // getDeviceBorrowApplyFetchOrderPageList(route.query.serialNumber)
})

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
            .status {
                display: inline-block;
                width: 56px;
                height: 28px;
                line-height: 28px;
                background: #FF9747;
                border-radius: 2px;
                font-size: 12px;
                color: #FFFFFF;
                text-align: center;
            }
        }
        .card-box {
            // padding: 24px 32px;
            width: 100%;

            // border: 1px solid #D8D8D8;
        }
       
    }
    .footer-box {
        padding-top: 20px;
        display: flex;
        justify-content: center;
    }
}
</style>