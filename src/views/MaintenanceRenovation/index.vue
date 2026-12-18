<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title flex align-content">
				<div>计次翻新</div>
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
						<el-form-item>
							<el-input :suffix-icon="Search" v-model="listQuery.assetCode" class="w100" placeholder="请输入设备编号" clearable />
						</el-form-item>
						<el-form-item>
							<el-input :suffix-icon="Search" v-model="listQuery.orderNo" class="w100" placeholder="请输入计次翻新单号" clearable />
						</el-form-item>
						<el-form-item>
							<el-cascader :options="options" :props="props" :show-all-levels="false" v-model="orgId" placeholder="请选择组织" filterable clearable />
						</el-form-item>
						
						<el-form-item>
							<el-select v-model="listQuery.belongToList" :loading="loadingSelect" clearable placeholder="请选择E站归属" multiple collapse-tags>
								<el-option v-for="item in warehouseBelongToOptions" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						
						<el-form-item>
							<el-select v-model="listQuery.virtuallyCodes" :loading="loadingSelect" clearable placeholder="请选择营业部E站" multiple collapse-tags>
								<el-option v-for="item in warehouseTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.statusList" :loading="loadingSelect" clearable placeholder="请选择状态" multiple collapse-tags>
								<el-option v-for="item in statusListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item >
							<el-date-picker
								value-format="YYYY-MM-DD"
								v-model="listQuery.createAt"
								type="daterange"
								range-separator="至"
								start-placeholder="创建开始日期"
								end-placeholder="创建结束日期"
								:disabled-date="disabledDate"
							/>
						</el-form-item>
						<el-form-item >
							<el-date-picker
								value-format="YYYY-MM-DD"
								v-model="listQuery.requireCompleteTimeList"
								type="daterange"
								range-separator="至"
								start-placeholder="完成开始日期"
								end-placeholder="完成结束日期"
								:disabled-date="disabledDate"
							/>
						</el-form-item>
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

				<el-table-column show-overflow-tooltip prop="orderNo" label="计次翻新单号" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.orderNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.orderNo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="statusName" label="单据状态" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.statusName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.statusName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCode" label="设备编号" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.assetCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="beforeRenovatePhoto" label="翻新前照片" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.beforeRenovatePhoto == undefined" style="width: 20%; margin-left: 40%" />
						<div v-else class="blue-link" @click="clickyulanImageurl(scope.row.beforeRenovatePhoto)">点击查看</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="renovateReason" label="备注" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.renovateReason == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.renovateReason }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="afterRenovatePhoto" label="翻新后照片" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.afterRenovatePhoto == undefined" style="width: 20%; margin-left: 40%" />
						<div v-else class="blue-link" @click="clickyulanImageurl(scope.row.afterRenovatePhoto)">点击查看</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="approveHistory" label="审批流" min-width="180" align="center">
					<template #default="scope">
						<!-- <el-divider v-if="scope.row.approveHistory == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.approveHistory }} -->
						 <div class="blue-link" @click="openHistory(scope.row)">点击查看</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createAt }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="approveEndTime" label="审批结束时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.approveEndTime == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.approveEndTime }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="requireCompleteTime" label="需完工时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.requireCompleteTime == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.requireCompleteTime }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="actualCompleteTime" label="实际完工时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.actualCompleteTime == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.actualCompleteTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="updateAt" label="更新时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.updateAt }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceTypeName" label="设备属性" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceTypeName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.deviceTypeName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceAge" label="设备年限" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceAge == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.deviceAge }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.brand }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="devSpecification" label="规格型号" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.virtuallyCode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.virtuallyCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="virtuallyName" label="营业部E站名称" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.virtuallyName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.virtuallyName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="belongTo" label="E站归属" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.belongTo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.belongTo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deptName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.deptName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.partitionName }}
					</template>
				</el-table-column>

				<el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.regionName }}
					</template>
				</el-table-column>

				<el-table-column show-overflow-tooltip prop="settlementCenter" label="结算中心" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementCenter == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.settlementCenter }}
					</template>
				</el-table-column>
				
				<el-table-column show-overflow-tooltip prop="costCenter" label="成本中心" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.costCenter == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.costCenter }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createUserName" label="创建人" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createUserName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createUserName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="workUserAccount" label="作业人账号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.workUserAccount == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.workUserAccount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="workUserName" label="作业人姓名" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.workUserName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.workUserName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="delayApplied" label="是否延期申请" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.delayApplied == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.delayApplied ? '是' : '否' }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="delayReason" label="延期原因" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.delayReason == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.delayReason }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="delayApplyTime" label="延期申请时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.delayApplyTime == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.delayApplyTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="delayProcessId" label="延期审批流" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.delayProcessId == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.delayProcessId }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="overdueFlag" label="是否逾期" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.overdueFlag == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.overdueFlag ? '是' : '否'  }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementFee" label="逾期扣款含税全额" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementFee == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.settlementFee }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="fee" label="服务含税费用" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fee == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.fee }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementFee" label="结算含税费用" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementFee == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.settlementFee }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="expenseStatementNo" label="费用结算单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.expenseStatementNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.expenseStatementNo }}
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
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="listQuery"
			:exportFuc="DeviceCleanRenovateExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		
		<el-dialog v-model="shenpiDialogVisible" title="审批记录" min-width="1000" align-center class="dialog-liucheng">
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
		<el-image-viewer
			v-if="showImagePreview"
			:url-list="showsrcListref"
			hide-on-click-modal
			teleported
			@close="showImagePreview = false"
			style="z-index: 3000"
		>
		</el-image-viewer>
	</div>
</template>
<script setup lang="ts" name="计次翻新">
import { shenpilishi } from '../../api/cgsq';
import {
	DeviceCleanRenovatePageList,
	DeviceCleanRenovateExport,
} from '/@/api/MaintenanceRenovation';

import { getBelongToDic } from '/@/api/WareHouse';
import { configControllerGetDeptTree, getCurrentUserRegion } from '../../api/common';
import { dayjs, ElMessage, ElMessageBox, CascaderProps } from 'element-plus';
import { Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
const router = useRouter();
const route = useRoute();
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos',
};
const showImagePreview = ref(false)
const showsrcListref = ref<any>([])
const orgId = ref<Array<number>>([]);
interface options {
	value: number | string | null;
	label: number | string | null;
	level: number | string | null;
}
const addYear = ref(dayjs().format('YYYY'));
const addYearOptions = ref<options[]>([]);
const addMonthOptions = ref<options[]>([]);
const badges = computed(() => {
	let count = 0;

	if (listQuery.value.assetCode) count++;
	if (listQuery.value.orderNo) count++;
	if (listQuery.value.belongToList.length > 0) count++;
	if (listQuery.value.virtuallyCodes.length > 0) count++;
	if (listQuery.value.statusList.length > 0) count++;
	if (listQuery.value.createAt) count++;
	if (listQuery.value.requireCompleteTimeList) count++;
	if (orgId.value && orgId.value.length > 0) count++;

	return count ? count : '';
});
const drawerShow = ref(false);

const userInfo = Local.get('userInfo');
const loading = ref(false);

const statusListOptions = ref([
	{
		value: 0,
		label: '审批中',
	},
	{
		value: 1,
		label: '待作业',
	},
	{
		value: 2,
		label: '待结算',
	},
	{
		value: 3,
		label: '结算中',
	},
	{
		value: 4,
		label: '已完成',
	},
	{
		value: 5,
		label: '已取消',
	},
	{
		value: 6,
		label: '已取消(审批拒绝)',
	}
	
]); // 状态
const warehouseTypeOptions = ref([
	{
		value: 'E站A',
		label: 'E站A',
	},
	{
		value: 'E站B',
		label: 'E站B',
	},
]);
const warehouseBelongToOptions = ref([]);

const options = ref([]);
let deptId = userInfo.deptId;


const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	assetCode: null,
	orderNo: null,
	belongToList: [],
	virtuallyCodes: [],
	statusList: [0,1],
	createAt: null,
	requireCompleteTimeList: null,
	createAtBegin: null,
	createAtEnd: null,
	requireCompleteTimeBegin: null,
	requireCompleteTimeEnd: null,

	deptId: deptId,
});

const todayTime = new Date(new Date().setHours(0, 0, 0, 0)).getTime()
const startTime = new Date('2026-01-01').getTime()

const disabledDate = (date: Date) => {
  const t = date.getTime()
  return t < startTime || t > todayTime
}


const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: '',
	};
	configControllerGetDeptTree(params).then((res) => {
		options.value = removeLastLayer(res.data);
	});
};
const removeLastLayer = (data: any) => {
	data.forEach((item: any) => {
		if (item.childrenVos && item.childrenVos.length > 0) {
			// 递归处理 childrenVos
			if (item.level !== 5) {
				removeLastLayer(item.childrenVos);
			} else {
				delete item.childrenVos;
			}
		}
	});
	return data;
};
const getBelongToDics = () => {
	getBelongToDic().then((res) => {
		warehouseBelongToOptions.value = res.data;
	});
};



const getDeviceCleanRenovatePageList = async () => {
	loading.value = true;
	const data = await DeviceCleanRenovatePageList(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.createAtEnd = listQuery.value.createAt ? listQuery.value.createAt[1] : null
	listQuery.value.requireCompleteTimeBegin = listQuery.value.requireCompleteTimeList ? listQuery.value.requireCompleteTimeList[1] : null
	listQuery.value.requireCompleteTimeEnd = listQuery.value.requireCompleteTimeList ? listQuery.value.requireCompleteTimeList[1] : null
	if (orgId.value.length > 0) {
		listQuery.value.deptId = orgId.value[orgId.value.length - 1];
	} else {
		listQuery.value.deptId = deptId;
	}
	getDeviceCleanRenovatePageList();
	drawerShow.value = false;
};

const clickResetButton = () => {
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
		assetCode: null,
		orderNo: null,
		belongToList: [],
		virtuallyCodes: [],
		statusList: [0,1],
		createAt: null,
		requireCompleteTimeList: null,
		createAtBegin: null,
		createAtEnd: null,
		requireCompleteTimeBegin: null,
		requireCompleteTimeEnd: null,

		deptId: deptId,
	};
	clickSearch();
};
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
const loadingSelect = ref(false);

onBeforeMount(() => {
	if (route.query.id) {
		const editdata = JSON.parse(history.state.id);
		listQuery.value.yearNumber = editdata.serialNumber;
	}

	// orders.value.id = route.query.id;
});
onMounted(() => {
	getBelongToDics();
	getConfigControllerGetDeptTree();
	getDeviceCleanRenovatePageList();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getDeviceCleanRenovatePageList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getDeviceCleanRenovatePageList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getDeviceCleanRenovatePageList();
};

const clickExport = () => {
	if (total.value > 30000) {
		ElMessageBox.confirm('最多导出30000条，请联系系统人员', '提示', {
			confirmButtonText: '是',
			cancelButtonText: '否',
			type: 'warning',
		})
			.then(() => {})
			.catch(() => {});
	} else {
		showExport.value = true;
	}
};

const exportModalName = () => {
	let name = '';
	name += 'AMS计次翻新.xls';
	return name;
};
const selectRow = ref();
const shenpiDialogVisible = ref(false);
const shenpiDialogVisibleName = ref('');
const shenpiliuchengList = ref<any>([]);
const openHistory = (val:any) => {
	 clickLookApprovalDetails(val)
}
const clickLookApprovalDetails = async (val: any) => {
	selectRow.value = val;
	shenpiDialogVisible.value = true;
	shenpiDialogVisibleName.value = '审批详情';
	const params = {
		processId: val.processId,
	};
	const data = await shenpilishi(params);
	if (data.data) {
		shenpiliuchengList.value = data.data;
	} else {
		shenpiliuchengList.value = [];
	}
};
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
// 预览图片
const clickyulanImageurl = (url:any) => {
	showsrcListref.value = [];
	showsrcListref.value = url.split(',');
	showImagePreview.value = true;
}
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
.page-centent {
	text-align: center;
	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
}
</style>
<style>

</style>
