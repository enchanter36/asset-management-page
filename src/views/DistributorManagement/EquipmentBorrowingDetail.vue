<template>
    <div>
        <PageMain class="page-centent header-box">
            <el-row :gutter="20">
                <el-col :span="8">
                    <div class="col-box">
                        <div class="shenqing-box">
                            <span>申请单号</span>: <span>{{ applyFetchDetail.serialNumber }}</span> <span class="button">{{ adverDocumentStatusEnum.shebeijieyongStatus[applyFetchDetail.status ] }}</span>
                        </div>
                        <div class="time-box">{{ applyFetchDetail.createAt }} <span v-if="applyFetchDetail.completeTime"> - {{  applyFetchDetail.completeTime }}</span></div>
                        <el-divider class="divider-box"/>
                        <el-row class="row-box">
                            <el-col :span="18">
                                <div class="mb-2">经销商账号: {{ applyFetchDetail.dealerAccount }}</div>
                                <div class="mb-2">经销商名称: {{ applyFetchDetail.dealerCorpName }}</div>
                                <div class="mb-2"><span class="mr-4">借用类型: {{ applyFetchDetail.typeName }}</span> <span>等级: {{ applyFetchDetail.dealerStar }}</span></div>
                                <div class="mb-2">发货申请单号: {{ applyFetchDetail.purchasingShipmentCode }}</div>
                            </el-col>
                            <el-col :span="6" align="middle">
                                <div class="value">{{ applyFetchDetail.borrowNum  }}</div>
                                <div class="lable">申请数量(台)</div>
                            </el-col>
                        </el-row>
                      <div class="table-box"> 
                        <el-table  
                            border 
                            :data="applyFetchDetail.totalDetailList" 
                            :cell-style="{ borderBottomColor: '#E1E1D8'}" 	
                            :row-style="{ backgroundColor: '#F3F3E5' }" 
                            :header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
                            style="width: 100%">
                            <el-table-column prop="specification" label="规格型号"  align="center" min-width="100"/>
                            <el-table-column prop="brand" label="品牌"  align="center" min-width="100">
                                <template #default="scope">
                                    <el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />
                                    <span>{{ scope.row.brand }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column prop="version" label="版本"  align="center" min-width="100">
                                <template #default="scope">
                                    <el-divider v-if="scope.row.version == undefined" style="width: 20%; margin-left: 40%" />
                                    <span>{{ scope.row.version }}</span>
                                    
                                </template>
                            </el-table-column>
                            <el-table-column show-overflow-tooltip  prop="num" label="数量(台)" align="center" min-width="100">
                                <template #default="scope">
                                    <el-divider v-if="scope.row.num == undefined" style="width: 20%; margin-left: 40%" />
                                    <span>{{ utils.toThousands(scope.row.num) }}</span>
                                    
                                </template>
                            </el-table-column>
                            <el-table-column show-overflow-tooltip  prop="depositTotal" label="总押金(元)" align="center" min-width="100">
                                <template #default="scope">
                                    <el-divider v-if="scope.row.depositTotal == undefined" style="width: 20%; margin-left: 40%" />
                                    <span>{{ utils.toThousands(scope.row.depositTotal) }}</span>
                                    
                                </template>
                            </el-table-column>
                        </el-table>
                      </div>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="col-box">
                        <div class="shenqing-box">
                            <span>审批</span>
                        </div>
                        <el-divider class="divider-box"/>
                        <div class="timeline-box">
                            <el-timeline style="max-width: 1000px">
                                <el-timeline-item
                                v-for="(activity, index) in shenpiliuchengList"
                                :key="index"
                                :class="activity.status != '2' ? 'timeline-item' : 'timeline-item-succeed'"
                                >
                                    {{ activity.approveUserName }}
                                    <div style="display: flex; justify-content: space-between;">
                                        <div>
                                            <div class="mt-2 status">{{ getStatusText1(activity.status) }}</div>
                                        </div>
                                        <div v-if="activity.time" :class="activity.duration > 86400 ? 'time-color' : ''">
                                            {{ activity.time }} <span v-if="activity.step !== 1">{{ '(审批时长: ' + getTime(activity.duration) + ')' }}</span>
                                        </div>
                                        
                                    </div>
                                    <div v-if="activity.remark && activity.status !== 1" class="remark">审批意见：{{ activity.remark }}</div>
                                    <template #dot>
                                        <img class="img" src="../ApprovalCenter/img/jml.png">
                                        <img v-if="activity.status == '2'" src="../ApprovalCenter/img/icon_pass.png" class="icon">
                                    </template>
                                </el-timeline-item>
                            </el-timeline>
                        </div>
                        
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="col-box-right">
                        <div class="shenqing-box">
                            <span>押金</span> <span class="button">{{  applyFetchDetail.deviceBorrowDeposit.status  }}</span>
                        </div>
                        <el-divider class="divider-box"/>
                        <el-row class="row-box">
                            <el-col :span="14">
                                <div class="qain-box mb-2">
                                    <div class="qian-row">
                                        支付押金¥{{ utils.toThousands(applyFetchDetail.deviceBorrowDeposit.depositDealerPaid  ) }}元
                                    </div>
                                    <div class="time-row">付款时间: {{ applyFetchDetail.deviceBorrowDeposit.transactionDate }}</div>
                                </div>
                                <div class="qain-box">
                                    <div class="qian-row">
                                        退款¥{{ utils.toThousands(applyFetchDetail.deviceBorrowDeposit.depositDealerReturn) }}元
                                    </div>
                                    <div class="time-row">退款时间: {{ applyFetchDetail.deviceBorrowDeposit.depositDealerReturnTime }}</div>
                                </div>
                            </el-col>
                            <el-col :span="10" align="middle">
                                <div class="value">{{ utils.toThousands(applyFetchDetail.deviceBorrowDeposit.amount) }}</div>
                                <div class="lable">押金金额(元)</div>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="col-box-right2">
                        <div class="shenqing-box">
                            <div class="title">签收</div>
                           
                        </div>
                        <el-divider class="divider-box"/>
                        <div class="conten-box">
                            <div class="qian-shou-card" v-for="(item,index) of applyFetchDetail.deviceBorrowSignOrderList" :key="index">
                                <div class="card-row-box">
                                    <div>签收方: {{ item.signArtificialName }} <span class="ml-1">{{ item.signNum || '--' }}台</span></div>
                                    <div class="button"  @click="clickPreviewUrl(item.previewUrl)">下载签收单</div>
                                </div>
                                <div>签收时间: <span>{{ item.signTime ? item.signTime + '(用时' + item.days  + '天)' : '' }}</span></div>
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </PageMain>
        <PageMain class="page-centent footer-table-box">
            <div class="title">借用单</div>
            <el-table  
                border 
                :data="tableData" 
                :cell-style="{ borderBottomColor: '#E1E1D8'}" 	
                :row-style="{ backgroundColor: '#F3F3E5' }" 
                :header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
                style="width: 100%">
                <el-table-column show-overflow-tooltip fixed type="index" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="serialNumber" label="借用单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.serialNumber == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.serialNumber }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="status" label="单据状态" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.status == undefined" style="width: 20%; margin-left: 40%" />
						{{ adverDocumentStatusEnum.shebeijieyongDanStatus[scope.row.status] }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="borrowNum" label="设备数量(台)" min-width="170" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.borrowNum == undefined" style="width: 20%; margin-left: 40%" />
						<span class="blue-link" @click="getdeviceBorrowApplyFetchOrderDetailByOrderId(scope.row)">{{ scope.row.borrowNum }}</span>
						
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="fromWarehouseCode" label="出库方仓库编号" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.fromWarehouseCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="fromWarehouseName" label="出库方仓库名称" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.fromWarehouseName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="fromWarehouseDealerName" label="出库方仓库服务商" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseDealerName == undefined" style="width: 20%; margin-left: 40%" />
						<!-- <span @click="handleClick(scope.row.newPutInSn)" class="blue-link"> {{ scope.row.fromWarehouseDealerName }}</span> -->
                        {{ scope.row.fromWarehouseDealerName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deliveryUserName" label="出库方配送员" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deliveryUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deliveryUserName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deliveryUserMobile" label="出库方配送员电话" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deliveryUserMobile == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deliveryUserMobile }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseCode" label="入库方仓库编号" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseName" label="入库方仓库名称" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseName == undefined" style="width: 20%; margin-left: 40%" />
						<!-- <span @click="handleClick(scope.row.toWarehouseName)" class="blue-link"> {{ scope.row.toWarehouseName }}</span> -->
						 <span v-else>{{ scope.row.toWarehouseName }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseProvince" label="入库方省" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseProvince == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseProvince}}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseCity" label="入库方市" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseCity == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseCity }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseCounty" label="入库方区县" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseCounty == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseCounty }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseAddress" label="入库方地址" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseAddress == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseAddress }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseUserName" label="入库方联系人" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseUserName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseUserMobile" label="入库方联系人电话" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseUserMobile == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseUserMobile }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createAt }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="needCompleteTime" label="需完工时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.needCompleteTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.needCompleteTime }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="completeTime" label="实际完工时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.completeTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.completeTime }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.regionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="officeName" label="营业所" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.officeName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="fromWarehouseBelongTo" label="出库方仓库归属" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseBelongTo == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.fromWarehouseBelongTo }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="fromWarehouseType" label="出库方仓库类型" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.fromWarehouseType }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="deliveryFee" label="配送费" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deliveryFee == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deliveryFee }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="overdueFee" label="逾期罚款" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.overdueFee == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.overdueFee }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="isRemission" label="是否免罚" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.isRemission == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.isRemission == 0 ? '否' : scope.row.isRemission == 1 ? '是' : '' }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="remissionFee" label="免罚金额" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.remissionFee == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.remissionFee }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="remissionReason" label="免罚原因" min-width="220" align="center" >
					<template #default="scope">
						<el-divider v-if="scope.row.remissionReason == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.remissionReason }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="remissionConfirmUserName" label="免罚确认人" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.remissionConfirmUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.remissionConfirmUserName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="remissionTime" label="免罚确认时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.remissionTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.remissionTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementCenterName" label="结算中心" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementCenterName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementCenterName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="settlementStatus" label="结算状态" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementStatus == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementStatus == 0 ? '未开始' :  scope.row.settlementStatus == 1 ? '待结算' :  scope.row.settlementStatus == 2 ? '结算中' :  scope.row.settlementStatus == 3 ? '已结算' :  scope.row.settlementStatus == 4 ? '无需结算' : '' }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="settlementFee" label="结算金额" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementFee == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementFee }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="settlementNo" label="结算单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementNo == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementNo }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="applyNumber" label="设备借用申请单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyNumber == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyNumber }}
					</template>
				</el-table-column>
            </el-table>
        </PageMain>
        <el-dialog v-model="dialogVisible" title="借用单设备明细"  width="70%">
			<div class="mb-3">单号：{{ clickRow.serialNumber }}</div>	
			<div class="table-box"> 
				<el-table  
					border 
					:data="assetCodeTableData" 
					:cell-style="{ borderBottomColor: '#E1E1D8'}" 	
					:row-style="{ backgroundColor: '#F3F3E5' }" 
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: '400', color: '#333333' }"
					style="width: 100%">
					<el-table-column prop="brand" label="品牌"  align="center" width="100"/>
					<el-table-column prop="specification" label="规格型号"  align="center" width="140" />
					<el-table-column show-overflow-tooltip  prop="name" label="数量(台)" align="center" width="100">
						<template #default="scope">
							<el-divider v-if="scope.row.countNum == undefined" style="width: 20%; margin-left: 40%" />
							<span v-else>{{ scope.row.countNum }}</span>
						</template>
					</el-table-column>
					<el-table-column prop="assetCode" label="设备条码" align="left">
						<template #default="scope">
							<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />
							<span v-else>{{ scope.row.assetCode }}</span>
						</template>
					</el-table-column>
				</el-table>
				</div>
		</el-dialog>
    </div>
</template>
<script setup lang="ts" >
import utils from '/@/utils/index';
import { shenpilishi } from '../../api/cgsq';
import { deviceBorrowApplyFetchDetail, deviceBorrowApplyFetchOrderPageList, deviceBorrowApplyFetchOrderDetailByOrderId }  from '../../api/distributorManagement'
import { useRoute } from 'vue-router';
import AdverDocumentStatusEnum from '/@/dictionaries/AdverDocumentStatusEnum';
import { ElMessage, ElMessageBox } from 'element-plus'
//字典
const adverDocumentStatusEnum = AdverDocumentStatusEnum;
const route = useRoute();
const tableData = ref([]);
const applyFetchDetail = ref<any>({
    deviceBorrowDeposit: {},
    deviceBorrowSignOrderList: []
})
const dialogVisible = ref(false)
const assetCodeTableData = ref([]);
const clickRow = ref<any>({})
const shenpiDialogVisible = ref(false)
const shenpiliuchengList = ref<any>([])
const selectRow = ref<any>({})
const clickLookApprovalDetails = async(processId:any) => {
	// selectRow.value = val
	shenpiDialogVisible.value = true
	const params = {
		processId: processId,
	}
	const data = await shenpilishi(params)
	console.log('data', data.data)
	if(data.data) {
		shenpiliuchengList.value = data.data
	} else {
		shenpiliuchengList.value = []
	}
}
const getDeviceBorrowApplyFetchDetail = (id:any) => {
    deviceBorrowApplyFetchDetail({id:id}).then(res => {
        applyFetchDetail.value = res.data
        applyFetchDetail.value.deviceBorrowSignOrderList = res.data.deviceBorrowSignOrderList ?  res.data.deviceBorrowSignOrderList  : []
    })
}
const getDeviceBorrowApplyFetchOrderPageList = (applyNumber:any) => {
    deviceBorrowApplyFetchOrderPageList({applyNumber: applyNumber}).then(res => {
        tableData.value = res.data.records;
    })
}

const getdeviceBorrowApplyFetchOrderDetailByOrderId = (row:any) => {
	clickRow.value = row
	deviceBorrowApplyFetchOrderDetailByOrderId({orderId:row.id}).then(res => {
		assetCodeTableData.value = res.data
		dialogVisible.value = true
	})
}
onMounted(() => {
    console.log('route.params', route.query)
    clickLookApprovalDetails(route.query.processId)
    getDeviceBorrowApplyFetchDetail(route.query.id)
    getDeviceBorrowApplyFetchOrderPageList(route.query.serialNumber)
})
// 审批状态判断
const getStatusText1 = (serialNumber: any) => {
	// 根据不同的 serialNumber 返回相应的文本
	if (serialNumber == 0) {
		return '待审批';
	} else if (serialNumber == -1) {
		return '已取消';
	} else if (serialNumber == 1) {
		return '审批中';
	} else if (serialNumber == 2) {
		return '审批通过';
	} else if (serialNumber == 3) {
		return '审批不通过';
	} else {
		return '未知状态';
	}
};
const clickPreviewUrl = (url:any) => {
    if(url) {
        window.open(url)
    } else {
        ElMessageBox.confirm(
            '暂无签收单!',
            '提示',
            {
            confirmButtonText: '确定',
            showCancelButton: false,
            // cancelButtonText: '取消',
            type: 'warning',
            }
        )
            .then(() => {
           
            })
            .catch(() => {
           
        })
    }
   
}
const getTime = (val: any) => {
	// return dayjs.duration(val, 'seconds').format('HH:mm:ss');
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
</script>
<style lang="scss" scoped>

:deep .table-box .el-table--fit {
    border: 1px solid #E1E1D8 !important;
}
.timeline-item-succeed {
    :deep(.el-timeline-item__tail) {
        // background: #438e94;
        border-left: 2px solid rgba(190, 10, 10, 1) !important;
    }
    .img {
        width: 100%;
        border-radius: 50%;
        border: 2px solid rgba(190, 10, 10, 1);
    }
}
.timeline-item {
    :deep(.el-timeline-item__tail) {
        // background: #438e94;
        border-left: 2px solid #e8e8e8 !important;
    }
    .img {
        width: 100%;
        border-radius: 50%;
        border: none;
    }
}
:deep(.el-timeline-item__tail) {
    left: 20px ;
}
:deep(.el-dialog__header.show-close) {
	border-bottom: 1px solid #dcdfe6;
}
:deep .el-tabs__item {
	font-size: 22px !important;
	font-weight: bold;
}
:deep(.el-timeline-item__dot) {
    position: absolute;
    left: 0px;
    height: 40px;
    width: 40px;
}
:deep(.el-timeline-item__dot .icon) {
    position: absolute;
	height: 15px;
    width: 15px;
    left: 26px;
    top: 28px;
}
:deep .el-timeline-item__wrapper {
	padding-left: 60px !important;
}
:deep(.el-timeline-item ) {
    padding-bottom: 2px !important;
}
.header-box {
    .col-box {
        border: 1px solid #FFFFFF;
        border-radius: 4px;
        background: #F3F3E5;
        width: 100%;
        height: 400px;
        overflow-y: auto;
        .shenqing-box {
            display: flex;
            align-items: center;
            padding: 14px 0 0 20px;
            font-size: 20px;
            color: #333333;
            font-weight: bold;
            .button {
                padding: 4px 6px;
                background: #F09E9E;
                border-radius: 2px;
                color: #FFFFFF;
                font-weight: 400;
                font-size: 12px;
            }
           

        }
        .time-box {
            padding: 4px 0 0 20px;
            font-size: 14px;
            color: #666666;
            line-height: 20px;
        }
        .divider-box {
            margin: 10px 0 !important ;
        }
        .row-box {
            padding: 0px 0 0 20px;
            display: flex;
            align-items: center;
            font-size: 16px;
            color: #333333;
            .value {
                font-size: 40px;
                font-weight: 500;
                color: #333333;
            }
            .lable {
                font-size: 16px;
                color: #999999;
            }
        }
        .timeline-box {
            padding: 14px  20px 0;
            position: relative;
            .remark {
                margin-top: 10px;
                padding: 10px;
                // height: 40px;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 2px;
                border: 1px solid rgba(210, 210, 210, 0.4);
            }
        }
        .table-box {
            padding: 14px  20px;
        }
        // padding: 14px 0 0 20px;
    }
    .col-box-right {
        border: 1px solid #FFFFFF;
        border-radius: 4px;
        background: #F3F3E5;
        width: 100%;
        height: 240px;
        .shenqing-box {
            display: flex;
            align-items: center;
            padding: 14px 0 0 20px;
            font-size: 20px;
            color: #333333;
            font-weight: bold;
            .button {
                padding: 4px 6px;
                background: #F09E9E;
                border-radius: 2px;
                color: #FFFFFF;
                font-weight: 400;
                font-size: 12px;
            }
           

        }
        .divider-box {
            margin: 10px 0 !important ;
        }
        .row-box {
            padding: 0px 0 18px 20px;
            display: flex;
            align-items: self-start;
            font-size: 16px;
            color: #333333;
            .value {
                font-size: 40px;
                font-weight: 500;
                color: #333333;
            }
            .lable {
                font-size: 16px;
                color: #999999;
            }
            .qain-box {
                border-radius: 2px;
                border: 1px solid rgba(210, 210, 210, 0.4);
                padding: 14px 15px;
                background: rgba(255, 255, 255, 0.4);
                .qian-row {
                    font-size: 16px;
                    color: #333333;
                    margin-bottom: 6px;
                   
                }
                .time-row {
                    font-size: 14px;
                    color: #666666;
                    
                }
            }
        }
    }
    .col-box-right2 {
        margin-top: 10px;
        border: 1px solid #FFFFFF;
        border-radius: 4px;
        background: #F3F3E5;
        width: 100%;
        height: 150px;
        .shenqing-box {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 20px 0 20px;
            font-size: 20px;
            color: #333333;
            font-weight: bold;
            .button {
                width: 86px;
                height: 32px;
                line-height: 32px;
                text-align: center;
                background: #FF0005;
                border-radius: 5px;
                color: #FFFFFF;
                font-weight: 400;
                font-size: 14px;
                cursor: pointer;
                
            }
           

        }
        .divider-box {
            margin: 10px 0 !important ;
        }
        .conten-box {
            padding: 0px 20px 4px 20px;
            height: 80px;
            overflow-y: auto;
            .qian-shou-card {
                border-radius: 2px;
                border: 1px solid rgba(210, 210, 210, 0.4);
                padding: 10px 15px;
                background: rgba(255, 255, 255, 0.4);
                margin-bottom: 4px;
                .card-row-box {
                    display: flex;
                    justify-content: space-between;
                }
                .button {
                    width: 86px;
                    height: 32px;
                    line-height: 32px;
                    text-align: center;
                    background: #FF0005;
                    border-radius: 5px;
                    color: #FFFFFF;
                    font-weight: 400;
                    font-size: 14px;
                    cursor: pointer;
                    
                }
            }
        }
    }
}
.footer-table-box {
    border: 1px solid #FFFFFF;
    border-radius: 4px;
    background: #F3F3E5;
    .title {
        padding: 20px 0 15px 20px;
        font-weight: 600;
        font-size: 22px;
        color: #333333;
    }
}
</style>