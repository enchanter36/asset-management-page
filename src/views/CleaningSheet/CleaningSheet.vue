<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">清洁包装工单</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<el-input style="max-width: 400px" class="input-with-select" v-model="searchData.searchKey" clearable>
						<template #prepend>
							<el-select placeholder="搜索类型" v-model="searchData.searchType" class="prepend-select">
								<el-option label="清洁包装工单" :value="10" />
								<el-option label="申请单号" :value="12" />
								<el-option label="设备条码" :value="2" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="selectBtn()" />
						</template>
					</el-input>
				</el-col>
				<el-col :span="6" align="right">
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
			</el-row>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="工单状态">
							<el-select v-model="searchData.workOrderStatus" class="w100" clearable placeholder="工单状态">
								<el-option label="未指派" :value="0" />
								<el-option label="已指派" :value="1" />
								<el-option label="销案申请" :value="6" />
								<el-option label="销案驳回" :value="7" />
								<el-option label="销案" :value="5" />
								<el-option label="完工申请" :value="8" />
								<el-option label="完工结案" :value="4" />
							</el-select>
						</el-form-item>
						<el-form-item label="厂商">
							<el-select v-model="searchData.manufacturer" class="w100" clearable placeholder="厂商">
								<el-option v-for="item in manufacturerOptions" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="品牌">
							<el-select v-model="searchData.brand" class="w100" clearable placeholder="品牌" @change="brandChange">
								<el-option v-for="item in brandList" :key="item.brand" :label="item.brand" :value="item.brand" />
							</el-select>
						</el-form-item>
						<el-form-item label="型号" v-if="searchData.brand">
							<el-select v-model="searchData.devSpecification" class="w100" clearable placeholder="型号">
								<el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="selectBtn()">查询</el-button>
						<el-button type="info" @click="reset()">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</PageMain>
		<PageMain>
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="tableData"
				style="width: 100%; overflow-x: auto; text-align: center"
				max-height="calc(100vh - 320px)"
				v-loading="tableLoading"
			>
				<el-table-column
				show-overflow-tooltip prop="orderNo" label="清洁包装工单" width="180" align="center" >
					<template #default="{ row }">
						<div class="link" @click="toDetail(row)">{{ row.orderNo }}</div>
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="status" label="工单状态" width="110" align="center">
					<template #default="{ row }">
						{{ isLine(row.status) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="checkOrderNo" label="申请单号" width="180" align="center" >
					<template #default="{ row }">
						{{ isLine(row.checkOrderNo) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="manufacturer" label="厂商" width="130" align="center" >
					<template #default="{ row }">
						{{ isLine(row.manufacturer) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="brand" label="品牌" width="120" align="center" >
					<template #default="{ row }">
						{{ isLine(row.brand) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="devSpecification" width="180" label="型号" align="center" >
					<template #default="{ row }">
						{{ isLine(row.devSpecification) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="assetCode" width="170" label="设备条码" align="center" >
					<template #default="{ row }">
						{{ isLine(row.assetCode) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="finishTime" label="完工时间" width="170" align="center" >
					<template #default="{ row }">
						{{ isLine(row.finishTime) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="region" label="战区" width="130" align="center" >
					<template #default="{ row }">
						{{ isLine(row.region) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="partition" label="大区" width="160" align="center" >
					<template #default="{ row }">
						{{ isLine(row.partition) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="deptName" label="营业部" width="130" align="center" >
					<template #default="{ row }">
						{{ isLine(row.deptName) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="fee" label="工单费用" width="120" align="center" >
					<template #default="{ row }">
						{{ isLine(row.fee) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="settleStatus" label="结算状态" width="120" align="center" >
					<template #default="{ row }">
						{{ isLine(row.settleStatus) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="createTime" label="创建时间" width="170" align="center" >
					<template #default="{ row }">
						{{ isLine(row.createTime) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="warehouseVirtuallyCode" label="虚拟仓库编号" width="170" align="center" >
					<template #default="{ row }">
						{{ isLine(row.warehouseVirtuallyCode) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="warehouseName" label="仓库名称" width="170" align="center" >
					<template #default="{ row }">
						{{ isLine(row.warehouseName) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="warehouseAddress" label="仓库地址" width="200" align="center" >
					<template #default="{ row }">
						{{ isLine(row.warehouseAddress) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="assignTime" label="指派时间" width="170" align="center" >
					<template #default="{ row }">
						{{ isLine(row.assignTime) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="province" label="省" width="130" align="center" >
					<template #default="{ row }">
						{{ isLine(row.province) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="city" label="市" width="130" align="center" >
					<template #default="{ row }">
						{{ isLine(row.city) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="area" label="区" width="130" align="center" >
					<template #default="{ row }">
						{{ isLine(row.area) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="needFinishTime" label="需完工时间" width="170" align="center" >
					<template #default="{ row }">
						{{ isLine(row.needFinishTime) }}
					</template>
				</el-table-column>
			</el-table>
			<div class="fenye">
				<div class="pagination-container">
					<el-pagination
						:current-page="searchData.pageNum"
						background
						:page-sizes="[10, 20, 30, 40]"
						prev-text="上一页"
						next-text="下一页"
						:page-size="searchData.pageSize"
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
			</div>
		</PageMain>
		<div>
			<ExportModal
				v-if="showExport"
				:name="exportName"
				:query="searchData"
				:exportFuc="deviceCleanPackingListExport"
				:modelValue="showExport"
				@deleteVisible="showExport = false"
			>
			</ExportModal>
		</div>
	</div>
</template>

<script setup lang="ts" name="清洁包装工单">
import BrandItem from '/@/views/PurchaseOrder/bo/BrandItem';
import { getbrand, getManufacturer } from '/@/api/equipment_procurement';
import { deviceCleanPackingList, deviceCleanPackingListExport } from '/@/api/cgsq';
import ListEchoQueryParam from '/@/pojo/ListEchoQueryParam';
import { useRouter } from 'vue-router';
import { Search } from '@element-plus/icons-vue';

const drawerShow = ref(false);
const badges = computed(() => {
	let count = 0;
	if (searchData.value.workOrderStatus || searchData.value.workOrderStatus === 0) count++;
	if (searchData.value.manufacturer) count++;
	if (searchData.value.brand) count++;
	if (searchData.value.devSpecification) count++;
	return count ? count : '';
});
const searchData = ref<ListEchoQueryParam>(new ListEchoQueryParam(10));
const tableData = ref<Array<any>>([]);
const showExport = ref<boolean>(false);
const exportName = ref<string>('');
const loading = ref<boolean>(false);
const total = ref<number>(0);
//厂商
const manufacturerOptions = ref([]);
//品牌
const brandList = ref<Array<BrandItem>>([]);
//型号
const modelList = ref<Array<string>>([]);
const tableLoading = ref<boolean>(false);
onMounted(async () => {
	getManufacturers();
	const { data } = await getbrand();
	brandList.value = data;
	brandList.value.forEach((item) => {
		if (item.brand == searchData.value.brand) {
			modelList.value = item.specifications;
		}
	});
	selectApi();
});
// watch(()=>searchData,()=>{
//   selectApi()
// },{deep:true})
const getManufacturers = async () => {
	const { data } = await getManufacturer();
	manufacturerOptions.value = data;
};
const selectApi = () => {
	tableLoading.value = true;
	deviceCleanPackingList(searchData.value).then((res) => {
		if (res.data) {
			tableData.value = res.data.rows;
			total.value = res.data.total;
		}
		tableLoading.value = false;
	});
};
const selectBtn = () => {
	searchData.value.pageNum = 1;
	selectApi();
	drawerShow.value = false;
};
const reset = () => {
	searchData.value = new ListEchoQueryParam(10);
	selectApi();
};
const clickExport = () => {
	exportName.value = '今麦郎' + new Date().getFullYear() + '清洁包装单.xls';
	showExport.value = true;
};
const brandChange = (e: any) => {
	console.log(e);
	const arr = brandList.value.filter((x: BrandItem) => {
		return x.brand == e;
	});
	if (arr.length > 0) {
		modelList.value = arr[0].specifications;
	}
	searchData.value.devSpecification = null;
};
const handleSizeChange = (x: number) => {
	searchData.value.pageSize = x;
	selectApi();
};
const handleCurrentChange = (x: number) => {
	searchData.value.pageNum = x;
	selectApi();
};
const firstPage = () => {
	searchData.value.pageNum = 1;
	selectApi();
};
const isLine = (x: any) => {
	if (x == null || x == '') {
		return '-';
	} else {
		return x;
	}
};
const router = useRouter();
const toDetail = (row: any) => {
	router.push({
		path: '/Tickets/clean-detail',
		query: {
			id: row.id,
		},
	});
};
</script>

<style scoped lang="scss">
.pagination-container {
	display: flex;
	justify-content: center;
	align-content: center;
	margin-top: 20px;
}
.input-width {
	width: 240px;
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
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
