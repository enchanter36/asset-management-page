<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">调拨</div>
			<el-button v-if="[13].some(item => userInfo.roleIds.includes(item)) ? true : false"  type="primary" size="small" @click="clickCannibalizeApply">申请</el-button>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<!-- <el-input v-model="allocationNo" class="input-width m-1" clearable placeholder="请输入申请单号"/>
                    <el-button type="primary" class="m-1" @click="clickSearch()">查询</el-button>
                    <el-button type="info" class="m-1" @click="clickResetButton()">重置</el-button> -->
					<el-input v-model="allocationNo" :placeholder="'请输入申请单号'" clearable class="input-with-select">
						<template #prepend>
							<el-select v-model="selectType" placeholder="搜索类型" class="prepend-select">
								<el-option label="申请单号" value="1" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="clickSearch()" />
						</template>
					</el-input>
				</el-col>
				<el-col :span="6" align="right">
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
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
				max-height="65vh"
			>
				<el-table-column show-overflow-tooltip prop="allocationNo" label="申请单号" width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.allocationNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.allocationNo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="documentStatus" label="单据状态" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="exportRegion" label="调出大区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="exportPartitionName" label="调出分区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="exportDepartment" label="调出营业部" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="importRegion" label="调入大区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="importPartitionName" label="调入分区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="importDepartment" label="调入营业部" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="exportWarehouse" label="调出仓库" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="importWarehouse" label="调入仓库" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="createAt" label="申请日期" min-width="220" align="center" />
				<el-table-column show-overflow-tooltip prop="applicationsNum" label="申请数量" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="createBy" label="申请人" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="reason" label="申请原因" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip label="操作" align="center" min-width="130" fixed="right">
					<template #default="scope">
						<span class="look-button" @click="clickLook(scope.row)">查看</span>
						<span class="look-button ml-2" @click="cancelCannibalizeOrder(scope.row.id)">取消</span>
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
			:query="query"
			:exportFuc="allocationRequestsListExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<CannibalizeApply
			v-if="isVisibleCannibalizeApply"
			:isVisible="isVisibleCannibalizeApply"
			@deleteVisible="deleteVisibleCannibalizeApply"
		></CannibalizeApply>
	</div>
</template>
<script setup lang="ts" name="调拨">
import { useRouter } from 'vue-router';
import { Local } from '/@/utils/storage';
import { Search } from '@element-plus/icons-vue';
import { allocationRequestsList, allocationRequestsListExport, cancelCannibalizeOrderApi } from '/@/api/cannibalize';

const selectType = ref('1');
const userInfo = Local.get('userInfo');
const router = useRouter();
const CannibalizeApply = defineAsyncComponent(() => import('./components/cannibalizeApply.vue'));
const isVisibleCannibalizeApply = ref(false);
const loading = ref(false);
const allocationNo = ref();
const query = ref({
	allocationNo: allocationNo.value,
});
const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	allocationNo: allocationNo.value,
});

const cancelCannibalizeOrder = async (id: number) => {
	try {
		await cancelCannibalizeOrderApi(id);
		getStockUpRequisitionList();
	} catch {
		/* empty */
	}
};

const getStockUpRequisitionList = async () => {
	loading.value = true;
	const data = await allocationRequestsList(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	(listQuery.value.allocationNo = allocationNo.value), getStockUpRequisitionList();
};
const clickResetButton = () => {
	allocationNo.value = '';
	clickSearch();
};
const deleteVisibleCannibalizeApply = () => {
	getStockUpRequisitionList();

	isVisibleCannibalizeApply.value = false;
};
const clickLook = (val: any) => {
	router.push({
		path: '/cannibalize/index/details',
		query: { id: val.id, processId: val.processId },
	});
	// router.push({
	//     path: '/cannibalize/details',
	//     query: {row: JSON.stringify(val)}
	// });
};
onMounted(() => {
	getStockUpRequisitionList();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getStockUpRequisitionList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getStockUpRequisitionList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getStockUpRequisitionList();
};
const clickCannibalizeApply = () => {
	isVisibleCannibalizeApply.value = true;
};
const clickExport = () => {
	query.value.allocationNo = allocationNo.value;
	showExport.value = true;
};
const exportModalName = () => {
	let name = '';
	name += (userInfo.regionName ? userInfo.regionName : userInfo.deptName) + '调拨明细.xls';
	return name;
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

	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
}
.look-button {
	color: #0091ff;
	cursor: pointer;
}
</style>
