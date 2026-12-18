<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">备用金提取</div>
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
							<el-cascader :options="options" :props="props" :show-all-levels="false"  v-model="orgId" filterable clearable ref="orgIdCascaderRef" @change="cascaderHandleChange" placeholder="请选择组织"/>
						</el-form-item>
						<el-form-item >
							<el-input v-model="listQuery.applyNo" :suffix-icon="Search" class="w100" placeholder="请输入申请单号" />
						</el-form-item>
						<el-form-item >
							<el-input v-model="listQuery.dealerAccount" :suffix-icon="Search" class="w100" placeholder="请输入经销商账号" />
						</el-form-item>
						<el-form-item >
							<el-input v-model="listQuery.ncDealerName" :suffix-icon="Search" class="w100" placeholder="请输入经销商名称" />
						</el-form-item>
                        <el-form-item>
							<el-select v-model="listQuery.statusList" clearable placeholder="请选择申请状态" filterable multiple collapse-tags>
								<el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
                        <el-form-item>
							<el-select v-model="listQuery.type" clearable placeholder="请选择提取类型" filterable>
								<el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-date-picker
								v-model="createAtTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="创建开始时间"
								end-placeholder="创建结束时间"
							/>
						</el-form-item>
						<el-form-item>
							<el-date-picker
								v-model="approveCompleteTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="完成开始时间"
								end-placeholder="完成结束时间"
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
				<el-table-column show-overflow-tooltip  fixed type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip fixed  prop="orderNo" label="申请单号" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.orderNo == undefined" style="width: 20%; margin-left: 40%" />
                        <span class="blue-link" @click="handleClick(scope.row)" >{{ scope.row.orderNo }}</span>
						
					</template>
				</el-table-column>
			
				<el-table-column show-overflow-tooltip  prop="status" label="申请状态" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.status == undefined" style="width: 20%; margin-left: 40%" />
						<span v-if="scope.row.status == '退款失败'" class="blue-link" @click="handleClickStatus(scope.row)" >{{ scope.row.status }}</span>
						<span  v-else>{{ scope.row.status }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip  prop="departmentName" label="营业部" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip  prop="officeName" label="营业所" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />
						<span v-else > {{ scope.row.officeName }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="dealerAccount" label="经销商账号" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealerAccount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.dealerAccount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="ncDealerName" label="经销商名称" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.ncDealerName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.ncDealerName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyType" label="提取类型" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyType }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="money" label="提取金额(元)" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.money == undefined" style="width: 20%; margin-left: 40%" />
						<span > {{ scope.row.money }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="reason" label="提取原因" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.reason == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.reason }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.regionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyUserName" label="申请人" min-width="180" align="center">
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
                <el-table-column show-overflow-tooltip prop="approveCompleteTime" label="完成时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.approveCompleteTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.approveCompleteTime }}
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
		<el-dialog v-model="shenpiDialogVisible" :title="selectRow.orderNo + '-备用金提取审批记录'" min-width="1000" align-center class="dialog-liucheng">
			<div class="row-box">
				<!-- <div class="text">申请单号:{{ selectRow.orderNo }}</div>	 -->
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
		<el-dialog v-model="refundFailedDialogVisible" :title="'退款失败'" min-width="500" center align-center class="dialog-liucheng">
			<div class="dialog-centent">
				<h2>退款信息</h2>
				<div class="row-cen">
					<div class="row-box">申请单号：{{ selectRow.orderNo }}</div>
					<div class="row-box">经销商账号：{{ selectRow.dealerAccount }}</div>
					<div class="row-box">经销商名称：{{ selectRow.ncDealerName }}</div>
					<div class="row-box">提取类型：{{ selectRow.applyType }}</div>
					<div class="row-box">提取金额(元)：{{ selectRow.money }}</div>
				</div>
				<h2>退还失败原因</h2>
				<div class="row-cen">{{ selectRow.errorMsg }}</div>
				<h2>确认NC退款状态</h2>
				<div class="row-cen">
					<el-radio-group v-model="ncStatusRadio"  >
						<el-radio :value="1">已退回NC账余</el-radio>
						<el-radio :value="2">未退回NC账余</el-radio>
					</el-radio-group>
				</div>
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="refundFailedDialogVisible = false">取消</el-button>
					<el-button type="primary" @click="clickRefundFailedDialogVisible()">确认</el-button>
				</div>
			</template>
		</el-dialog>
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="listQuery"
			:exportFuc="dealerImprestExtractExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		
	</div>
</template>
<script setup lang="ts" name="备用金提取">
import {
	configControllerGetDeptTree
} from '../../api/common'
import { dealerImprestExtractFetchPageList, dealerImprestExtractExport, confirmRefundStatus } from '../../api/distributorManagement';
import { depositManagementCostCenterList, shenpilishi } from '/@/api/cgsq';
import { dayjs, ElMessage, ElMessageBox, CascaderProps } from 'element-plus';
import { ref, onMounted, computed } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
import utils from '/@/utils/index';
const orgIdCascaderRef = ref()
interface options {
	value: number | string | null;
	label: number | string | null;
	level?: number | string | null;
}
const badges = computed(() => {
	let count = 0;

	if(orgId.value.length > 0) count++;
	if(listQuery.value.applyNo) count++;
	if(typeList.value) count++;
	if(listQuery.value.dealerAccount) count++;
	if(listQuery.value.ncDealerName) count++;
	if(listQuery.value.statusList.length > 0) count++;
	if(listQuery.value.type) count++;
	if(createAtTime.value)  count++;
	if(approveCompleteTime.value)  count++;
	return count ? count : '';
});
const shenpiDialogVisible = ref(false)
const refundFailedDialogVisible = ref(false)
const ncStatusRadio = ref(1)
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);
const createAtTime = ref(null)
const approveCompleteTime = ref(null)
const options = ref([]);
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos'
};
const orgId = ref<Array<number>>([]);

// 审批记录
const shenpiliuchengList = ref<any>([])
const selectRow = ref<any>({})
const assetCode = ref('');
const costCenterIdOptions =  ref<options[]>([]);
let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const ncDealerName = ref(null)
const dealerLevel = ref(null)

const statusOptions = ref<options[]>([
	{
		label: '审批中',
		value: '10'
	},
	{
		label: '已取消(申请拒绝)',
		value: '20'
	},
	{
		label: '已完成',
		value: '30'
	},
	{
		label: '已取消',
		value: '40'
	},
	{
		label: '退款失败',
		value: '50'
	}
]);
const typeOptions = ref<options[]>([
	{
		label: '备用金账余',
		value: 1
	},
	{
		label: '备用金返利',
		value: 2
	}
	
]);

const typeList = ref(null)
const showExport = ref<boolean>(false);
const tableData = ref([
	
]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	deptId: deptId,
	deptLevel: deptLevel,

	applyNo: '',
	dealerAccount: '',
	ncDealerName: '',
	statusList:  [],
	type: '',
	approveCompleteTimeEnd: '',
	approveCompleteTimeStart: '',
	createAtStart: '',
	createAtEnd: ''
	
});

const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};




const getDealerImprestExtractFetchPageList = async () => {
	loading.value = true;
	const data = await dealerImprestExtractFetchPageList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.approveCompleteTimeEnd = approveCompleteTime.value ? approveCompleteTime.value[1] : ''
	listQuery.value.approveCompleteTimeStart = approveCompleteTime.value ? approveCompleteTime.value[0] : ''
	listQuery.value.createAtStart = createAtTime.value ? createAtTime.value[0] : ''
	listQuery.value.createAtEnd = createAtTime.value ? createAtTime.value[1] : ''
    getDealerImprestExtractFetchPageList();
	drawerShow.value = false;
};
const clickResetButton = () => {
    
	typeList.value = null
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
		deptId:  userInfo.deptId,
		deptLevel: deptLevel,
		applyNo: '',
		dealerAccount: '',
		ncDealerName: '',
		statusList: [],
		type: '',
		approveCompleteTimeEnd: '',
		approveCompleteTimeStart: '',
		createAtStart: '',
		createAtEnd: ''
	}
	orgId.value = []
	createAtTime.value = null
	approveCompleteTime.value = null
	dealerLevel.value = null
    clickSearch();
};
const tableHeaderClassName = ({  }) => {};
const getDepositManagementCostCenterList = async ()=> {
	const data = await depositManagementCostCenterList()
	costCenterIdOptions.value = data.data.map((item:any) => {
		return {
			label: item.costCenterName,
			value: item.id
		}
	})
}
const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: ''
	}
	configControllerGetDeptTree(params).then((res) => {
		options.value = res.data;
	})
}
const cascaderHandleChange = (val:any) => {
	if(!val) {
		orgId.value = []
	}
	let obj = orgIdCascaderRef.value.getCheckedNodes()[0]
	if(obj) {
		listQuery.value.deptId = obj.data.id;
		listQuery.value.deptLevel = obj.data.level;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.deptLevel = deptLevel;
	}
}
const clickLookApprovalDetails = async(val:any) => {
	selectRow.value = val
	shenpiDialogVisible.value = true
	const params = {
		processId: val.processId,
	}
	const data = await shenpilishi(params)
	console.log('data11', data.data)
	if(data.data) {
		shenpiliuchengList.value = data.data
	} else {
		shenpiliuchengList.value = []
	}
}
const clickRefundFailedDialogVisible = () => {
	//  if="[1,14,17].some(item => userInfo.roleIds.includes(item)) ? true : false"
	if([1,14,17].some(item => userInfo.roleIds.includes(item)) ? true : false) {

		const params = {
			status:  ncStatusRadio.value,
			id: selectRow.value.id

		}
		confirmRefundStatus(params).then(res => {
			refundFailedDialogVisible.value = false
			listQuery.value.pageNum = 1;
			getDealerImprestExtractFetchPageList();
			ElMessage({
				message: '操作成功',
				type: 'success',
			})
		})
	} else {
		ElMessage({
			message: '暂无权限',
			type: 'warning',
		})
	}
	
}
onMounted(() => {
	getDealerImprestExtractFetchPageList();
	getDepositManagementCostCenterList()
	getConfigControllerGetDeptTree()
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getDealerImprestExtractFetchPageList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getDealerImprestExtractFetchPageList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getDealerImprestExtractFetchPageList();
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


const exportModalName = () => {
	let name = '';
	name += 'AMS经销商备用金提取申请单.xls';
	return name;
};
const router = useRouter();

const handleClick = (val: any) => {
	clickLookApprovalDetails(val)
	// router.push({
	// 	path: '/distributorManagement/AgencyIndex/Details',
	// 	query: {
	// 		processId: val.processId,
	// 		id: val.id
	// 	},
	// });
};
const handleClickStatus =(row:any) => {
	selectRow.value = row
	refundFailedDialogVisible.value = true
};
const clickPreviewUrl = (url:any) => {
	window.open(url)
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
:deep(.el-dialog__header.show-close) {
	border-bottom: 1px solid #dcdfe6;
}
:deep .el-tabs__item {
	font-size: 22px !important;
	font-weight: bold;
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
.el-link-style {
	color: #0091ff !important;
	text-align: left !important;
	font-size: 18px;
}
:deep .el-timeline-item__wrapper {
	padding-left: 40px !important;
}
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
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
.remark {
	margin-top: 10px;
	padding: 10px;
	height: 40px;
	background: rgba(255, 255, 255, 0.4);
	border-radius: 2px;
	border: 1px solid rgba(210, 210, 210, 0.4);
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
.dialog-centent {
	.row-cen {
		margin: 10px 0;
		font-size: 16px;
		.row-box {
			margin: 10px 0;
			font-size: 16px;
		}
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
