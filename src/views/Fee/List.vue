<template>
	<div>
		<div class="flex justify-between page-header">
			<div class="title">费用结算</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="showExport = true">导出</el-button>
			</div>
		</div>
		<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
			<div class="drawer-body">
				<el-form class="form-box" label-position="top" label-width="auto">
					<el-form-item label="单据编号">
						<el-input v-model="listQuery.orderNum" class="w100" placeholder="单据编号" />
					</el-form-item>
					<el-form-item label="单据状态">
						<el-select clearable filterable v-model="listQuery.status" class="w100" placeholder="单据状态">
							<el-option label="待确认" :value="0" />
							<el-option label="待厂商确认" :value="1" />
							<el-option label="待发票上传" :value="2" />
							<el-option label="待付款" :value="3" />
							<el-option label="已完成" :value="4" />
						</el-select>
					</el-form-item>
					<el-form-item label="战区">
						<el-select clearable filterable v-model="listQuery.regionId" class="w100" placeholder="战区">
							<el-option v-for="item in region" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item label="月份">
						<el-date-picker value-format="YYYY-MM" v-model="listQuery.createMonth" type="month" class="w100" placeholder="月份" />
					</el-form-item>
					<el-form-item label="单据类型">
						<el-select @change="changeType" filterable v-model="listQuery.type" clearable class="w100" placeholder="单据类型">
							<el-option label="设备费用" :value="0" />
							<el-option label="E站费用" :value="1" />
						</el-select>
					</el-form-item>
					<el-form-item label="付款对象">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.payerAbbreviations"
							clearable
							class="w100"
							placeholder="付款对象"
						>
							<el-option v-for="item of payer" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
				</el-form>
				<div class="drawer-footer">
					<el-button type="primary" @click="search">查询</el-button>
					<el-button type="info" @click="reset">重置</el-button>
				</div>
			</div>
		</el-drawer>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="tableData"
				v-loading="loading"
				style="width: 100%"
				max-height="73vh"
			>
				<el-table-column
				show-overflow-tooltip prop="orderNo" label="单据编号" width="200" align="center">
					<template #default="scope">
						<span style="color: blue" class="underline cursor-pointer" @click="go(scope.row)">
							{{ scope.row.orderNo }}
						</span>
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="type" label="单据类型" min-width="120" align="center">
					<template #default="scope">
						{{ scope.row.type === 0 ? '设备费用' : 'E站费用' }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="status" label="单据状态" min-width="120" align="center">
					<template #default="scope">
						{{ orderStatus(scope.row.status) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="regionName" label="战区" min-width="120" align="center" />
				<el-table-column
				show-overflow-tooltip prop="payer" label="付款对象" min-width="110" align="center" />
				<el-table-column
				show-overflow-tooltip prop="manufacturerAck" label="厂商反馈结果" min-width="150" align="center">
					<template #default="scope">
						{{ scope.row.manufacturerAck === 0 ? '未确认' : '已确认' }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="adjustItem" label="调整项目" min-width="120" align="center" />
				<el-table-column
				show-overflow-tooltip prop="adjustAmount" label="调整金额" min-width="140" align="center" />
				<el-table-column
				show-overflow-tooltip prop="shouldPayFee" label="应结算金额" min-width="130" align="center" />
				<el-table-column
				show-overflow-tooltip prop="realPayFee" label="实际结算金额" min-width="170" align="center" />
				<el-table-column
				show-overflow-tooltip prop="createUserName" label="申请人" min-width="150" align="center" />
				<el-table-column
				show-overflow-tooltip prop="createAt" label="创建时间" min-width="200" align="center" />
				<el-table-column
				show-overflow-tooltip prop="settleAt" label="结算年月" min-width="150" align="center" />
				<el-table-column
				show-overflow-tooltip prop="costCenter" label="成本中心" min-width="160" align="center" />
				<el-table-column
				show-overflow-tooltip fixed="right" prop="" label="操作" min-width="180" align="center">
					<template #default="scope">
						<el-button type="primary" plain size="small" @click="go(scope.row)">查看明细</el-button>
						<el-button v-if="scope.row.operationFlag" type="primary" size="small" @click="opt(scope.row.id)">
							{{ scope.row.operationFlag === 1 ? '确认' : '已付款' }}
						</el-button>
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
					<button type="button" class="btn-prev" @click="handleCurrentChange(1)">
						<span>首页</span>
					</button>
				</el-pagination>
			</div>
		</PageMain>
		<!-- 导出 -->
		<ExportModal
			v-if="showExport"
			name="AMS费用结算单.xls"
			:query="listQuery"
			:exportFuc="feeListExportApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="设备费用结算">
import { fetchCascader } from '/@/api/cgsq';
import { fetchFeeListApi, fetchPayerByTypeApi, confirmFeeApi, feeListExportApi } from '/@/api/fee';
import { useFeeStore } from '/@/stores/fee';

const FeeStore = useFeeStore();

class Initialization {
	pageNum?: string | number = 1;
	pageSize?: string | number = 20;
	createMonth?: string | null = '';
	orderNum?: string | null = '';
	payerAbbreviations?: string[] | number[] = [];
	regionId?: string | number | undefined = undefined;
	status?: string | number | undefined = undefined;
	type?: string | number | undefined = undefined;
}

const drawerShow = ref(false);
const showExport = ref<boolean>(false);
const loading = ref(false);
const tableData = ref([]);
const listQuery = ref(new Initialization());
const region = ref<any>([]);
const total = ref<number>(0);
const payer = ref<any>([]);
const router = useRouter();

const changeType = async (type?: number) => {
	const { data } = await fetchPayerByTypeApi({ type });
	payer.value = data;
};
changeType();

const fetchRegion = async () => {
	const { data } = await fetchCascader([2]);
	region.value = data;
};
fetchRegion();

const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	fetchList();
};

const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	fetchList();
};

// 查询
const search = () => {
	listQuery.value.pageNum = 1;
	fetchList();
};

// 重置
const reset = () => {
	Object.assign(listQuery.value, new Initialization());
	fetchList();
};

const fetchList = async () => {
	loading.value = true;
	try {
		const data = await fetchFeeListApi(listQuery.value);
		tableData.value = data.data.rows;
		total.value = data.data.total;
		loading.value = false;
		drawerShow.value = false;
	} catch {
		loading.value = false;
	}
};

const badges = computed(() => {
	let nonEmptyCount = 0;
	for (const key in listQuery.value) {
		if (listQuery.value.hasOwnProperty(key)) {
			const value = listQuery.value[key];
			if (
				value !== null &&
				value !== undefined &&
				(Array.isArray(value) ? value.length > 0 : value !== '') &&
				key !== 'pageNum' &&
				key !== 'pageSize'
			) {
				nonEmptyCount++;
			}
		}
	}
	return nonEmptyCount;
});

const orderStatus = (type: number) => {
	switch (type) {
		case 0:
			return '待确认';
		case 1:
			return '待厂商确认';
		case 2:
			return '待发票上传';
		case 3:
			return '待付款';
		case 4:
			return '已完成';
	}
};

const go = (data: any) => {
	FeeStore.save(data);
	router.push({ path: `/fee/detail/${data.id}` });
};

const opt = async (id: number) => {
	await confirmFeeApi({ id });
	fetchList();
};

fetchList();
</script>

<style lang="scss" scoped>
:deep(.el-drawer.rtl) {
	height: calc(100% - 120px) !important;
	top: 120px !important;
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
	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
}

:deep(.daochu) {
	background-color: #c81415;
	border: 1px solid #c81415;
}
</style>
