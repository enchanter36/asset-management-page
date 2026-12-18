<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title flex align-content">
				<div>回库检测</div>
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
							<el-input :suffix-icon="Search" v-model="listQuery.checkNo" class="w100" placeholder="请输入回库检测单号" clearable />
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
								v-model="listQuery.requireCompleteTime"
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

				<el-table-column show-overflow-tooltip prop="checkNo" label="回库检测单号" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.checkNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.checkNo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="status" label="单据状态" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.status == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.status }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCode" label="设备编号" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.assetCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.brand }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="devSpecification" label="规格型号" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceAge" label="设备年限" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceAge == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.deviceAge }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="checkResult" label="检测结果" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.checkResult == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.checkResult }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" min-width="160" align="center">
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
                <el-table-column show-overflow-tooltip prop="checkUserName" label="检测人" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.checkUserName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.checkUserName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createAt }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="completeTime" label="完成时间" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.completeTime == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.completeTime }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="repairOrderNo" label="维修单号" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.repairOrderNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.repairOrderNo }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="renovateOrderNo" label="计次翻新单号" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.renovateOrderNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.renovateOrderNo }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="cleanPackingOrderNo" label="清洁包装单号" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.cleanPackingOrderNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.cleanPackingOrderNo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deptName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.deptName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="240" align="center">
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
			:exportFuc="DeviceReturnCheckExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		
		
	</div>
</template>
<script setup lang="ts" name="回库检测">
import {
	DeviceReturnCheckPageList,
	DeviceReturnCheckExport,
} from '/@/api/ReturnWarehouse';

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
const orgId = ref<Array<number>>([]);
interface options {
	value: number | string | null;
	label: number | string | null;
	level: number | string | null;
}

const badges = computed(() => {
	let count = 0;

	if (listQuery.value.assetCode) count++;
	if (listQuery.value.checkNo) count++;
	if (listQuery.value.belongToList.length > 0) count++;
	if (listQuery.value.virtuallyCodes.length > 0) count++;
	if (listQuery.value.statusList.length > 0) count++;
	if (listQuery.value.createAt) count++;
	if (listQuery.value.requireCompleteTime) count++;
	if (orgId.value && orgId.value.length > 0) count++;

	return count ? count : '';
});
const drawerShow = ref(false);

const userInfo = Local.get('userInfo');
const loading = ref(false);

const statusListOptions = ref([
	{
		value: 0,
		label: '待检测',
	},
	{
		value: 1,
		label: '已完成',
	},
	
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
	checkNo: null,
	belongToList: [],
	virtuallyCodes: [],
	statusList: [0],
	createAt: null,
	requireCompleteTime: null,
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
// 获取列表
const getDeviceReturnCheckPageList = async () => {
	loading.value = true;
	const data = await DeviceReturnCheckPageList(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};
// 筛选
const clickSearch = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.createAtBegin = listQuery.value.createAt ? listQuery.value.createAt[0] : null
	listQuery.value.createAtEnd = listQuery.value.createAt ? listQuery.value.createAt[1] : null
	listQuery.value.requireCompleteTimeBegin = listQuery.value.requireCompleteTime ? listQuery.value.requireCompleteTime[1] : null
	listQuery.value.requireCompleteTimeEnd = listQuery.value.requireCompleteTime ? listQuery.value.requireCompleteTime[1] : null
	if (orgId.value.length > 0) {
		listQuery.value.deptId = orgId.value[orgId.value.length - 1];
	} else {
		listQuery.value.deptId = deptId;
	}
	getDeviceReturnCheckPageList();
	drawerShow.value = false;
};
// 重置
const clickResetButton = () => {
	orgId.value = []
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
		assetCode: null,
		checkNo: null,
		belongToList: [],
		virtuallyCodes: [],
		statusList: [0],
		createAt: null,
		requireCompleteTime: null,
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
		// listQuery.value.yearNumber = editdata.serialNumber;
	}

	// orders.value.id = route.query.id;
});
onMounted(() => {
	getBelongToDics();
	getConfigControllerGetDeptTree();
	getDeviceReturnCheckPageList();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getDeviceReturnCheckPageList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getDeviceReturnCheckPageList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getDeviceReturnCheckPageList();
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
	name += 'AMS回库检测.xls';
	return name;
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
