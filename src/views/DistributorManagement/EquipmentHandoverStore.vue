<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">
				设备交接
				<el-button type="primary"  v-if="([1, 8, 9, 13, 22].some((item) => userInfo.roleIds.includes(item)) ? true : false)"  size="default" @click="clickAddButton()">
					<el-icon :size="20" color="#FFFFFF">
						<Plus />
					</el-icon>
					 新增
				</el-button>
			</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item v-if="organization1Show" >
							<el-select v-model="organization1" clearable placeholder="请选择营销中心" filterable @change="organization1Change">
								<el-option v-for="item in organization1Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization2Show" >
							<el-select v-model="organization2" clearable placeholder="请选择战区" filterable @change="organization2Change">
								<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization3Show" >
							<el-select v-model="organization3" clearable placeholder="请选择大区" filterable @change="organization3Change">
								<el-option v-for="item in organization3Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization4Show" >
							<el-select v-model="organization4" clearable placeholder="请选择营业部" filterable @change="organization4Change">
								<el-option v-for="item in organization4Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization5Show" >
							<el-select v-model="organization5" clearable placeholder="请选择营业所" filterable @change="organization5Change">
								<el-option v-for="item in organization5Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item >
							<el-select v-model="listQuery.statusList" clearable placeholder="请选择申请状态" filterable multiple collapse-tags>
								<el-option v-for="item in enumZaidianshebeijiaojieOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item >
							<el-input v-model="listQuery.serialNumber" :suffix-icon="Search" class="w100" placeholder="请输入申请单号" />
						</el-form-item>
						<el-form-item >
							<el-input v-model="listQuery.newDealerMobile" :suffix-icon="Search" class="w100" placeholder="请输入交接后经销商账号" />
						</el-form-item>
						<el-form-item >
							<el-input v-model="listQuery.newDealerNcName" :suffix-icon="Search" class="w100" placeholder="请输入交接后经销商名称" />
						</el-form-item>
						<el-form-item >
							<el-input v-model="listQuery.newWarehouseCode" :suffix-icon="Search" class="w100" placeholder="请输入交接后营业部E站编号" />
						</el-form-item>
						<el-form-item>
							<el-input v-model="listQuery.oldDealerMobile" :suffix-icon="Search" class="w100" placeholder="请输入交接前经销商账号" />
						</el-form-item>
						<el-form-item>
							<el-input v-model="listQuery.oldDealerNcName" :suffix-icon="Search" class="w100" placeholder="请输入交接前经销商名称" />
						</el-form-item>
						<el-form-item >
							<el-input v-model="listQuery.oldWarehouseCode" :suffix-icon="Search" class="w100" placeholder="请输入交接前E站编号" />
						</el-form-item>
						<el-form-item >
							<el-input v-model="listQuery.assetCode" :suffix-icon="Search" class="w100" placeholder="请输入设备编号" />
						</el-form-item>
						<el-form-item >
							<el-select v-model="listQuery.isFault" clearable placeholder="请选择是否异常" filterable >
								<el-option v-for="item in isFaultOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item >
							<el-select v-model="listQuery.isClaimComplete" clearable placeholder="请选择是否索赔完成" filterable >
								<el-option v-for="item in isClaimCompleteOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						
						
						<!-- <el-form-item label="创建时间">
							<el-date-picker
								v-model="ApplyTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
						</el-form-item> -->
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="clickSearch()">查询</el-button>
						<el-button type="info" @click="clickResetButton()">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</div>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				style="width: 100%"
				:header-cell-class-name="tableHeaderClassName"
				max-height="75vh"
			>
				<el-table-column show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="serialNumber" label="申请单号" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.serialNumber == undefined" style="width: 20%; margin-left: 40%" />
                        <span class="blue-link" @click="handleClick(scope.row)" >{{ scope.row.serialNumber }}</span>
						
					</template>
				</el-table-column>
			
				<el-table-column show-overflow-tooltip prop="status" label="申请状态" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.status == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.statusName }}
					</template>
				</el-table-column>
				
				<el-table-column show-overflow-tooltip  prop="newDealerAccount" label="交接后经销商账号" min-width="190" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.newDealerAccount == undefined || scope.row.newDealerAccount == null" style="width: 20%; margin-left: 40%" />
						<span v-else > {{ scope.row.newDealerAccount }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="newDealerNcName" label="交接后经销商名称" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.newDealerNcName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.newDealerNcName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="newWarehouseCode" label="交接后营业部E站编号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.newVirtuallyCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.newWarehouseCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="newDepositAmount" label="交接后经销商押金(元)" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.newDepositAmount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.newDepositAmount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="handoverNum" label="交接数量" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.handoverNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.handoverNum }}
						
						<!-- <span class="blue-link" @click="handoverNumClick(scope.row)" >{{ utils.toThousands(scope.row.handoverNum)  }}</span> -->
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCodeArrStr" label="设备编码" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.assetCodeArrStr == undefined" style="width: 20%; margin-left: 40%" />
						<span>{{ scope.row.assetCodeArrStr }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="oldDealerAccount" label="交接前经销商账号" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.oldDealerAccount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.oldDealerAccount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="oldDealerNcName" label="交接前经销商名称" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.oldDealerNcName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.oldDealerNcName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="oldWarehouseCode" label="交接前E站编号" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.oldWarehouseCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.oldWarehouseCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="oldDepositAmount" label="交接前经销商已缴纳押金(元)" min-width="270" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.oldDepositAmount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.oldDepositAmount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="confirmOrderUrl" label="交接确认单" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.confirmOrderUrl == undefined" style="width: 20%; margin-left: 40%" />
						
						
						<span class="blue-link" @click="clickPreviewUrl(scope.row.confirmOrderUrl)" >{{ scope.row.confirmOrderUrl  }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="isFaultName" label="是否异常" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.isFaultName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.isFaultName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="claimAmount" label="索赔金额(元)" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.claimAmount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.claimAmount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="isClaimCompleteName" label="是否索赔完成" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.isClaimCompleteName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.isClaimCompleteName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="approveCompleteTime" label="完成时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.approveCompleteTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.approveCompleteTime }}
					</template>
				</el-table-column>
               <el-table-column show-overflow-tooltip  label="营业所" min-width="140" align="center">
					<template #default="scope">
						<template v-if="scope.row.handoverType == 2">
							<el-divider v-if="scope.row.oldOfficeName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.oldOfficeName }}
						</template>
						<template v-else>
							<el-divider v-if="scope.row.newOfficeName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.newOfficeName }}
						</template>
						
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip  label="营业部" min-width="140" align="center">
					<template #default="scope">
						<template v-if="scope.row.handoverType == 2">
							<el-divider v-if="scope.row.oldDepartmentName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.oldDepartmentName }}
						</template>
						<template v-else>
							<el-divider v-if="scope.row.newDepartmentName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.newDepartmentName }}
						</template>
					
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip label="大区" min-width="140" align="center">
					<template #default="scope">
						<template v-if="scope.row.handoverType == 2">
							<el-divider v-if="scope.row.oldPartitionName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.oldPartitionName }}
						</template>
						<template v-else>
							<el-divider v-if="scope.row.newPartitionName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.newPartitionName }}
						</template>
						
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip label="战区" min-width="140" align="center">
					<template #default="scope">
						<template v-if="scope.row.handoverType == 2">
							<el-divider v-if="scope.row.oldRegionName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.oldRegionName }}
						</template>
						<template v-else>
							<el-divider v-if="scope.row.newRegionName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.newRegionName }}
						</template>
						
					</template> 
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="applyUserName" label="申请人" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyUserName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createAt }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyAt" label="提交审批时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyAt }}
					</template>
				</el-table-column>
			</el-table>
			<div v-if="tableData.length > 0" class="pagination-container">
				<el-pagination
					v-model:current-page="listQuery.pageNum"
					background
					:page-sizes="[10, 20, 30, 40]"
					prev-text="上一页"
					next-text="下一页"
					:page-size="listQuery.pageSize"
					layout="slot, prev, pager, next,sizes"
					:total="total"
					@size-change="handleSizeChange"
					@current-change="handleCurrentChange"
				>
					<span style="font-weight: 500; margin-right: 15px">共 {{ total }} 条 </span>
					<button type="button" class="btn-prev" @click="firstPage">
						<span>首页</span>
					</button>
				</el-pagination>
			</div>
		</PageMain>
		
		<el-dialog v-model="shenpiDialogVisible" title="设备交接审批记录" min-width="1000" align-center class="dialog-liucheng">
			<div class="row-box">
				<div class="text">申请单号:{{ selectRow.serialNumber }}</div>	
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
		</el-dialog>
		<el-dialog v-model="dialogVisible" :title="dialogVisibleTitle"  width="70%">
			<div class="flex justify-content-space-between mb-4">
				<div>
					<el-input v-model="detailListQuery.assetCode" :suffix-icon="Search" class="input-width mr-4" clearable placeholder="请输入设备条码" />
					<el-input v-model="detailListQuery.shopCode" :suffix-icon="Search" class="input-width mr-4" clearable placeholder="请输入门店编码" />
					<el-button type="primary" @click="getDeviceHandoverApplyFetchApplyDetailList()">查询</el-button>
				</div>
				<div>
					<el-button type="primary" @click="clickDetailExport()">导出</el-button>
				</div>
			</div>
			<div class="table-box"> 
				<el-table  
					border 
					:data="assetCodeTableData" 
					:cell-style="{ borderBottomColor: '#E1E1D8'}" 	
					:row-style="{ backgroundColor: '#F3F3E5' }" 
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: '400', color: '#333333' }"
					style="width: 100%">
					<el-table-column show-overflow-tooltip type="index"  label="序号" min-width="80" align="center"> </el-table-column>
					<el-table-column prop="shopCode" label="门店编码"  align="center" min-width="100"/>
					<el-table-column prop="shopName" label="门店名称"  align="center" min-width="100"/>
					<el-table-column prop="brand" label="品牌"  align="center" min-width="100"/>
					<el-table-column prop="specification" label="规格型号"  align="center" min-width="100"/>
					<el-table-column prop="assetCode" label="设备条码"  align="center" min-width="100"/>
					
				</el-table>
				</div>
		</el-dialog>
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="listQuery"
			:exportFuc="deviceHandoverApplyExportApply"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<ExportModal
			v-if="showDetailExport"
			:name="exportModalDetailName()"
			:query="detailListQuery"
			:exportFuc="deviceHandoverApplyExportApplyDetail"
			:modelValue="showDetailExport"
			@deleteVisible="showDetailExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="设备交接">
import { configControllerGetSubdivision } from '../../api/assetList';
import { shenpilishi } from '../../api/cgsq';
import { deviceHandoverApplyFetchApplyPageList, deviceHandoverApplyExportApply, deviceHandoverApplyFetchApplyDetailList, deviceHandoverApplyExportApplyDetail } from '../../api/distributorManagement'
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted, computed } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search, Plus } from '@element-plus/icons-vue';
import utils from '/@/utils/index';
//字典
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};
const shenpiDialogVisible = ref(false)

interface options {
	value: number | string | null;
	label: number | string | null;
	level?: number | string | null;
}
const badges = computed(() => {
	let count = 0;
	if (organization1Show.value && organization1.value) count++;
	if (organization2Show.value && organization2.value) count++;
	if (organization3Show.value && organization3.value) count++;
	if (organization4Show.value && organization4.value) count++;
	if (organization5Show.value && organization5.value) count++;

	if(listQuery.value.serialNumber) count++;
	if(listQuery.value.newDealerMobile) count++;
	if(listQuery.value.newDealerNcName) count++;
	if(listQuery.value.newWarehouseCode) count++;
	if(listQuery.value.oldDealerMobile) count++;
	if(listQuery.value.oldDealerNcName) count++;
	if(listQuery.value.oldWarehouseCode) count++;
	if(listQuery.value.isClaimComplete) count++;
	if(listQuery.value.isFault) count++;
	if(listQuery.value.assetCode) count++;
	


	if(listQuery.value.statusList.length > 0) count++;
	
	if (ApplyTime.value) count++;
	return count ? count : '';
});
const ApplyTime = ref(null); // 创建时间
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);
// 审批记录
const shenpiliuchengList = ref<any>([])
const selectRow = ref<any>({})
const dialogVisible = ref(false) // 设备交接明细
const dialogVisibleTitle = ref()

const organization1Show = ref(false);
const organization2Show = ref(false);
const organization3Show = ref(false);
const organization4Show = ref(false);
const organization5Show = ref(false);
const organization1 = ref();
const organization2 = ref();
const organization3 = ref();
const organization4 = ref();
const organization5 = ref();
const deptLevel1 = ref();
const deptLevel2 = ref();
const deptLevel3 = ref();
const deptLevel4 = ref();
const deptLevel5 = ref();
const organization1Name = ref<number | string | null>('');
const organization2Name = ref<number | string | null>('');
const organization3Name = ref<number | string | null>('');
const organization4Name = ref<number | string | null>('');
const organization5Name = ref<number | string | null>('');
const organization1Options = ref<options[]>([]);
const organization2Options = ref<options[]>([]);
const organization3Options = ref<options[]>([]);
const organization4Options = ref<options[]>([]);
const organization5Options = ref<options[]>([]);
const enumZaidianshebeijiaojieOptionList  = ref<any>([
	{
		value: '0',
		label: '待确认交接设备'
	},
	{
		value: '10',
		label: '审批中'
	},
	{
		value: '20',
		label: '已取消(申请拒绝)'
	},
	{
		value: '30',
		label: '已完成'
	},
	{
		value: '40',
		label: '已取消'
	},
	{
		value: '50',
		label: '已取消(合同拒签)'
		
	}
])
const isFaultOptions = ref<any>([
	{
		value: '1',
		label: '是'
	},
	{
		value: '0',
		label: '否'
	}
])
const isClaimCompleteOptions = ref<any>([
	{
		value: '1',
		label: '是'
	},
	{
		value: '0',
		label: '否'
	}
])

let deptId = userInfo.deptId;


const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;

const showExport = ref<boolean>(false);
const showDetailExport = ref<boolean>(false);
const tableData = ref([
	
]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	deptId: null,
	level: null,



	serialNumber: '',
	newDealerMobile: '',
	newDealerNcName: '',
	newWarehouseCode: '',
	oldDealerMobile: '',
	oldDealerNcName: '',
	oldWarehouseCode: '',
	isFault: '',
	isClaimComplete: '',
	assetCode: '',

	statusList: ['0','10','20','30','40', '50'],

	
});
const assetCodeTableData = ref([]) // 设备交接明细
const detailListQuery = ref({
	applyId: null,
	assetCode: null,
	shopCode: null
})

const getinfo = () => {
	if (deptLevel === 1 || deptLevel === 2) {
		organization2Show.value = true;
		organization1.value = userInfo.deptId;
		getSubdivision('战区');
	} else if (deptLevel === 3) {
		organization3Show.value = true;
		organization2.value = userInfo.deptId;
		getSubdivision('大区');
	} else if (deptLevel === 4) {
		organization4Show.value = true;
		organization3.value = userInfo.deptId;
		getSubdivision('营业部');
	} else if (deptLevel === 5) {
		organization5Show.value = true;
		organization4.value = userInfo.deptId;
		getSubdivision('营业所');
	}
};
const getSubdivision = async (name: any) => {
	const params = {
		id: listQuery.value.deptId ? listQuery.value.deptId : deptId,
	};
	const data = await configControllerGetSubdivision(params);
	if (name === '营销中心') {
		organization1Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			(res.label = res.deptName), (res.level = res.level);
			return res;
		});
	} else if (name === '战区') {
		organization2Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	} else if (name === '大区') {
		organization3Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	} else if (name === '营业部') {
		organization4Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	} else if (name === '营业所') {
		organization5Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	}
};
const organization1Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization2Show.value = true;
		getSubdivision('战区');
		deptLevel1.value = organization1Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization1Options.value.filter((item: any) => item.value === e)[0].level;
		organization1Name.value = organization1Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.level = deptLevel;
		deptLevel1.value = '';
		organization2Show.value = false;
		organization1Name.value = '';
	}
	deptLevel2.value = '';
	deptLevel3.value = '';
	deptLevel4.value = '';
	deptLevel5.value = '';
	organization2.value = '';
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization2Name.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization3Show.value = false;
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization2Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization3Show.value = true;
		getSubdivision('大区');
		deptLevel2.value = organization2Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization2Options.value.filter((item: any) => item.value === e)[0].level;
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.level = deptLevel;
		organization3Show.value = false;
		organization2Name.value = '';
		deptLevel2.value = '';
	}
	deptLevel3.value = '';
	deptLevel4.value = '';
	deptLevel5.value = '';
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization3Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization4Show.value = true;
		getSubdivision('营业部');
		deptLevel3.value = organization3Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization3Options.value.filter((item: any) => item.value === e)[0].level;
		organization3Name.value = organization3Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization2.value;
		listQuery.value.level = deptLevel2.value;
		organization4Show.value = false;
		organization3Name.value = '';
		deptLevel3.value = '';
	}
	deptLevel4.value = '';
	deptLevel5.value = '';
	organization4.value = '';
	organization5.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization5Show.value = false;
};
const organization4Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization5Show.value = true;
		getSubdivision('营业所');
		deptLevel4.value = organization4Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization4Options.value.filter((item: any) => item.value === e)[0].level;
		organization4Name.value = organization4Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization3.value;
		listQuery.value.level = deptLevel3.value;
		organization5Show.value = false;
		organization4Name.value = '';
		deptLevel4.value = '';
	}
	deptLevel5.value = '';
	organization5.value = '';
	organization5Name.value = '';
};
const organization5Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		deptLevel5.value = organization5Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization5Options.value.filter((item: any) => item.value === e)[0].level;
		organization5Name.value = organization5Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization4.value;
		listQuery.value.level = deptLevel4.value;
		organization5Name.value = '';
		deptLevel5.value = '';
		// organization2Show.value = false
		// organization3Show.value = false
		// organization4Show.value = false
		// organization5Show.value = false
	}
};
// 获取列表
const getDeviceBorrowApplyFetchApplyPageList = async () => {
	loading.value = true;
	const data = await deviceHandoverApplyFetchApplyPageList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;

    getDeviceBorrowApplyFetchApplyPageList();
	drawerShow.value = false;
};
const clickResetButton = () => {
    if (deptLevel === 1 || deptLevel === 2) {
        organization1.value = userInfo.deptId;
        organization2.value = '';
        organization3.value = '';
        organization4.value = '';
        organization5.value = '';
        organization2Name.value = '';
        organization3Name.value = '';
        organization4Name.value = '';
        organization5Name.value = '';
        organization1Show.value = false;
        organization2Show.value = true;
        organization3Show.value = false;
        organization4Show.value = false;
        organization5Show.value = false;
    } else if (deptLevel === 3) {
        organization2.value = userInfo.deptId;
        organization3.value = '';
        organization4.value = '';
        organization5.value = '';
        organization3Name.value = '';
        organization4Name.value = '';
        organization5Name.value = '';
        organization1Show.value = false;
        organization2Show.value = false;
        organization3Show.value = true;
        organization4Show.value = false;
        organization5Show.value = false;
    } else if (deptLevel === 4) {
        organization3.value = userInfo.deptId;
        organization4.value = '';
        organization5.value = '';
        organization4Name.value = '';
        organization5Name.value = '';
        organization1Show.value = false;
        organization2Show.value = false;
        organization3Show.value = false;
        organization4Show.value = true;
        organization5Show.value = false;
    } else if (deptLevel === 5) {
        organization4.value = userInfo.deptId;
        organization5.value = '';
        organization5Name.value = '';
        organization1Show.value = false;
        organization2Show.value = false;
        organization3Show.value = false;
        organization4Show.value = false;
        organization5Show.value = true;
    }
	ApplyTime.value = null
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
		deptId:  null,
		level: null,
		


		serialNumber: '',
		newDealerMobile: '',
		newDealerNcName: '',
		newWarehouseCode: '',
		oldDealerMobile: '',
		oldDealerNcName: '',
		oldWarehouseCode: '',
		isFault: '',
		isClaimComplete: '',
		assetCode: '',

		statusList: ['0','10','20','30','40', '50'],
	}

    clickSearch();
};
// 新增
const clickAddButton = () => {
	router.push({
		path: '/distributorManagement/EquipmentHandoverStore/add',
		query: {
			// processId: val.processId,
			// id: val.id,
		},
	});
}
const tableHeaderClassName = ({  }) => {};
onMounted(() => {
	getinfo();
	getDeviceBorrowApplyFetchApplyPageList();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getDeviceBorrowApplyFetchApplyPageList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getDeviceBorrowApplyFetchApplyPageList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getDeviceBorrowApplyFetchApplyPageList();
};

const clickExport = () => {
	if(total.value > 10000) {
		ElMessageBox.confirm('最大导出数据量为10000条，请筛选后重试', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
		})
		.catch(() => {});
	} else  {
		showExport.value = true;
	}
};
const  clickDetailExport = () => {
	showDetailExport.value = true
}
const exportModalDetailName = () => {
	let name = '';
	name += selectRow.value.serialNumber + ' - 设备交接明细.xls';
	return name;
};
const exportModalName = () => {
	let name = '';
	name += 'AMS设备交接申请单.xls';
	return name;
};
const router = useRouter();

const handleClick = (val: any) => {
//  clickLookApprovalDetails(val)
 
 router.push({
		path: '/distributorManagement/EquipmentHandoverStore/details',
		query: {
			processId: val.processId,
			id: val.id,
		},
	});
};
const handoverNumClick = (val:any) => {
	selectRow.value = val
	detailListQuery.value.applyId = val.id
	dialogVisibleTitle.value =  val.serialNumber + ' - ' + '设备交接明细'
	
	getDeviceHandoverApplyFetchApplyDetailList()

}
const getDeviceHandoverApplyFetchApplyDetailList = () => {
	const params = {
		applyId: detailListQuery.value.applyId,
		assetCode: detailListQuery.value.assetCode,
		shopCode: detailListQuery.value.shopCode,
	}
	deviceHandoverApplyFetchApplyDetailList(params).then(res => {
		assetCodeTableData.value = res.data
		dialogVisible.value = true
	})
}
const clickPreviewUrl = (url:any) => {
	window.open(url)
}

const clickLookApprovalDetails = async(val:any) => {
	selectRow.value = val
	shenpiDialogVisible.value = true
	const params = {
		processId: val.processId,
	}
	const data = await shenpilishi(params)
	if(data.data) {
		shenpiliuchengList.value = data.data
	} else {
		shenpiliuchengList.value = []
	}
}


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
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
.justify-content-space-between {
	display: flex;
	justify-content: space-between;
}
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
.input-width {
	width: 200px;
}
.page-centent {
	text-align: center;
	.edit-button {
		color: #0091ff;
	}
	.edit-button:active {
		color: #0091ff;
	}
	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
}
:deep(.el-dialog__header.show-close) {
	border-bottom: 1px solid #dcdfe6;
}
:deep(.el-timeline-item__dot) {
    position: absolute;
    left: -15px;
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
.dialog-liucheng {
	color: #333333;
	.text {
		// line-height: 30px;
		margin-bottom: 20px;
	}
	.row-box {
		width: 100%;
	}
	.liecheng-box {
		width: 100%;
		margin-top: 20px;
		.row {
			margin-bottom: 10px;
		}
		.row-left {
			img {
				width: 48px;
				height: 48rpx;
				border-radius: 50%;
			}
		}
		.row-right {
			width: 100%;
			margin-left: 10px;
			.header {
				display: flex;
				justify-content: space-between;
				align-items: center;
			}
			
		}
		
	}
	.remark {
		margin-top: 10px;
		padding: 10px;
		height: 40px;
		background: rgba(255, 255, 255, 0.4);
		border-radius: 2px;
		border: 1px solid rgba(210, 210, 210, 0.4);
	}
}
</style>
<style>
.table-header-dongxiao-class-rowIndex1 {
	background: #f9f9f9 !important;
}
.table-header-dongxiao-class-name0 {
	background: #eaf6ff !important;
}
.table-header-dongxiao-class-name1 {
	background: #eaf6ff !important;
}
.table-header-dongxiao-class-name2 {
	background: #f7dddd !important;
}
.table-header-dongxiao-class-name3 {
	background: #fcecd6 !important;
}
.table-header-dongxiao-class-name4 {
	background: #e9f2f5 !important;
}
.table-header-dongxiao-class-name5 {
	background: #e2efda !important;
}
.table-header-dongxiao-class-name6 {
	background: #eaeaea !important;
}
.table-header-dongxiao-class-name7 {
	background: #f7fffe !important;
}
.success-row {
	background: #fff7f7 !important;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
