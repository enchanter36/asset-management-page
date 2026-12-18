<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">调拨单</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<el-input
						v-model="searchKey"
						:placeholder="searchType == 5 ? '请输入调拨单' : searchType == 6 ? '请输入申请单号' : ''"
						class="input-with-select"
						clearable
					>
						<template #prepend>
							<el-select v-model="searchType" placeholder="搜索类型" class="prepend-select">
								<el-option label="调拨单" :value="5" />
								<el-option label="申请单号" :value="6" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="clickSearch()" />
						</template>
					</el-input>
					<!-- <el-select v-model="workOrderStatus" clearable class="m-1 select-width" placeholder="工单">
						<el-option v-for="item in workOrderStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
                    <el-input v-model="searchKey" class="input-width m-1" clearable placeholder="搜索调拨单或申请单号"/>
                    <el-button type="primary" class="m-1" @click="clickSearch()">查询</el-button>
                    <el-button type="info" class="m-1" @click="clickResetButton()">重置</el-button> -->
				</el-col>
				<el-col :span="6" align="right">
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
				<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
					<div class="drawer-body">
						<el-form class="form-box" label-position="top" label-width="auto">
							<el-form-item label="工单状态">
								<el-select v-model="workOrderStatus" clearable placeholder="工单状态">
									<el-option v-for="item in workOrderStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="调出仓库编号">
								<el-input v-model="listQuery.outVirtuallyCode" class="w100" placeholder="调出仓库编号" clearable />
							</el-form-item>
							<el-form-item label="调入仓库编号">
								<el-input v-model="listQuery.inVirtuallyCode" class="w100" placeholder="调入仓库编号" clearable />
							</el-form-item>
							<el-form-item label="调出组织">
								<el-cascader :options="depOptions" :props="props" :show-all-levels="false" v-model="listQuery.outDeptId" filterable clearable />
							</el-form-item>
							<el-form-item label="调入组织">
								<el-cascader :options="depOptions" :props="props" :show-all-levels="false" v-model="listQuery.inDeptId" filterable clearable />
							</el-form-item>
							<el-form-item label="E站主账号">
								<el-select-v2
									filterable
									v-model="listQuery.wmId"
									clearable
									class="w100"
									:options="options"
									:remote-method="getOptions"
									:loading="v2loading"
									placeholder="请输入电话或姓名"
									remote
								>
								</el-select-v2>
							</el-form-item>
						</el-form>
						<div class="drawer-footer">
							<el-button type="primary" @click="clickSearch()">查询</el-button>
							<el-button type="info" @click="clickResetButton('重置')">重置</el-button>
						</div>
					</div>
				</el-drawer>
			</el-row>
		</PageMain>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="tableData"
				v-loading="loading"
				style="width: 100%"
				max-height="calc(100vh - 320px)"
			>
				<el-table-column show-overflow-tooltip label="调拨单" width="210" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.orderNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.orderNo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="status" label="工单状态" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="requestOrderNo" label="申请单号" min-width="210" align="center" />
				<!-- <el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="180" align="center" /> -->
				<!-- <el-table-column show-overflow-tooltip prop="areaDeptName" label="战区" min-width="180" align="center" /> -->
				<!-- <el-table-column show-overflow-tooltip prop="partitionDeptName" label="大区" min-width="180" align="center" /> -->
				<el-table-column show-overflow-tooltip prop="assignTime" label="指派时间" min-width="180" align="center" />
				<el-table-column show-overflow-tooltip prop="finishTime" label="完工时间" min-width="180" align="center" />
				<el-table-column show-overflow-tooltip prop="outRegion" label="调出战区" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="outPartition" label="调出大区" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="outDepartment" label="调出营业部" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="outVirtuallyCode" label="调出仓库编号" min-width="200" align="center" />
				<el-table-column show-overflow-tooltip prop="outVirtuallyName" label="调出仓库名称" min-width="320" align="center" />
				<el-table-column show-overflow-tooltip prop="outAddress" label="调出地址（原起始地址）" min-width="320" align="center" />
				<el-table-column show-overflow-tooltip prop="outWarehouseUserName" label="调出仓管" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="outWarehouseUserPhone" label="调出仓管电话" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="inRegion" label="调入战区" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="inPartition" label="调入大区" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="inDepartment" label="调入营业部" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="inVirtuallyCode" label="调入仓库编号" min-width="200" align="center" />
				<el-table-column show-overflow-tooltip prop="inVirtuallyName" label="调入仓库名称" min-width="320" align="center" />
				<el-table-column show-overflow-tooltip prop="inAddress" label="调入地址（原目的地址）" min-width="320" align="center" />
				<el-table-column show-overflow-tooltip prop="inWarehouseUserName" label="调入仓管" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="inWarehouseUserPhone" label="调入仓管电话" min-width="160" align="center" />

				<el-table-column show-overflow-tooltip prop="startAddress" label="起始地址" min-width="320" align="center" />
				<el-table-column show-overflow-tooltip prop="endAddress" label="目的地址" min-width="320" align="center" />
				<el-table-column show-overflow-tooltip prop="receiverUserName" label="接收人" min-width="180" align="center" />
				<el-table-column show-overflow-tooltip prop="receiverUserPhone" label="接收人电话" min-width="180" align="center" />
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
			:query="query"
			:exportFuc="deviceAllocationListExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>

<script setup lang="ts" name="调拨单">
import { deviceAllocationList, deviceAllocationListExport } from '/@/api/cgsq';
import { Search } from '@element-plus/icons-vue';
import { getWarehouseAdminList } from '/@/api/WareHouse';
import { CascaderProps } from 'element-plus';
import { configControllerGetDeptTree } from '/@/api/common';

const searchType = ref(5);
const route = useRoute();
const drawerShow = ref(false);
const badges = computed(() => {
	let count = 0;
	if (workOrderStatus.value) count++;
	if (listQuery.value.wmId) count++;
	if (listQuery.value.inDeptId && listQuery.value.inDeptId.length !== 0) count++;
	if (listQuery.value.outDeptId && listQuery.value.outDeptId.length !== 0) count++;
	if (listQuery.value.inVirtuallyCode) count++;
	if (listQuery.value.outVirtuallyCode) count++;
	return count ? count : '';
});
const loading = ref(false);
const workOrderStatusOptions = ref([
	{
		value: 1,
		label: '已指派',
	},
	{
		value: 2,
		label: '延期确认',
	},
	{
		value: 3,
		label: '单据取消(收工)',
	},
	{
		value: 4,
		label: '完工结案',
	},
	{
		value: 5,
		label: '销案',
	},
]);
const workOrderStatus = ref();
const searchKey = ref();
const query = ref({
	workOrderStatus: workOrderStatus.value,
	searchKey: searchKey.value,
	searchType: searchType.value,
});
const showExport = ref<boolean>(false);
const tableData = ref([]);
const depOptions = ref<any>([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	workOrderStatus: workOrderStatus.value,
	searchKey: searchKey.value,
	searchType: searchType.value,
	settlementNo: '',
	wmId: '',
	outVirtuallyCode: '',
	inVirtuallyCode: '',
	outDeptId: [],
	outDeptLevel: '',
	inDeptId: [],
	inDeptLevel: '',
});
const props: CascaderProps = {
	checkStrictly: true,
	children: 'childrenVos',
	label: 'deptName',
	value: 'id',
};

watch(
	() => route,
	() => {
		if (route.query.settlementNo) {
			listQuery.value.settlementNo = route.query.settlementNo as string;
		}
	},
	{
		immediate: true,
	}
);

configControllerGetDeptTree().then((res) => {
	if (res.data) {
		depOptions.value = res.data;
	}
});

const findLevelByValue = (arr: any[], targetValue: string) => {
	for (const item of arr) {
		if (item.id === targetValue) {
			return item.level;
		}
		if (item.childrenVos && item.childrenVos.length > 0) {
			const foundLevel = findLevelByValue(item.childrenVos, targetValue);
			if (foundLevel) {
				return foundLevel;
			}
		}
	}
	return undefined;
};

const getDeviceAllocationList = async () => {
	loading.value = true;
	const { cloned } = useCloned(listQuery.value) as any;
	if (cloned.value.outDeptId.length > 0) {
		cloned.value.outDeptId = cloned.value.outDeptId[cloned.value.outDeptId.length - 1];
	} else {
		cloned.value.outDeptId = null;
	}
	if (cloned.value.inDeptId.length > 0) {
		cloned.value.inDeptId = cloned.value.inDeptId[cloned.value.inDeptId.length - 1];
	} else {
		cloned.value.inDeptId = null;
	}
	if (cloned.value.outDeptId) cloned.value.outDeptLevel = findLevelByValue(depOptions.value, cloned.value.outDeptId);
	if (cloned.value.inDeptId) cloned.value.inDeptLevel = findLevelByValue(depOptions.value, cloned.value.inDeptId);
	const data = await deviceAllocationList(cloned.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
	drawerShow.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.workOrderStatus = workOrderStatus.value;
	listQuery.value.searchKey = searchKey.value;
	listQuery.value.searchType = searchType.value;
	getDeviceAllocationList();
};
const clickResetButton = (val: any) => {
	workOrderStatus.value = '';
	searchKey.value = null;
	searchType.value = 5;
	listQuery.value.wmId = '';
	if (val === '重置') {
		listQuery.value.outVirtuallyCode = '';
		listQuery.value.inVirtuallyCode = '';
		listQuery.value.outDeptId = [];
		listQuery.value.outDeptLevel = '';
		listQuery.value.inDeptId = [];
		listQuery.value.inDeptLevel = '';
		clickSearch();
	}
};

getDeviceAllocationList();
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getDeviceAllocationList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getDeviceAllocationList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getDeviceAllocationList();
};

const clickExport = () => {
	showExport.value = true;
	(query.value.workOrderStatus = workOrderStatus.value), (query.value.searchKey = searchKey.value);
	query.value.searchType = searchType.value;
};
const exportModalName = () => {
	let name = '';
	name += '调拨单列表.xls';
	return name;
};
const options = ref([]);
const localOptions = ref([]);
const v2loading = ref(false);
onMounted(() => {
	getOptions(listQuery.value.wmId);
});
const getOptions = (searchKey: string | null) => {
	v2loading.value = true;
	getWarehouseAdminList(searchKey).then((res) => {
		if (res.success) {
			options.value = res.data.map((i) => {
				return { label: i.name, value: i.id };
			});
			localOptions.value = [...options.value];
		}
		v2loading.value = false;
	});
};
</script>
<style lang="scss" scoped>
.page-header {
	padding: 20px 20px 0 20px;
	font-size: 28px;
	font-weight: bold;
	display: flex;
	align-items: center;
	.title {
		font-size: 22px;
		font-weight: bold;
		margin-right: 10px;
	}
}
.input-width {
	width: 200px;
}
.page-centent {
	text-align: center;

	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
}
</style>
