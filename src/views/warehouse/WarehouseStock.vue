<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">E站库存</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
					<div class="drawer-body">
						<el-form class="form-box" label-position="top" label-width="auto">
							<el-form-item label="选择战区" v-if="userInfo.deptLevel==1||userInfo.deptLevel==2">
								<el-select v-model="searchData.regionId" class="w100" filterable clearable placeholder="请选择" @change="regionChange">
									<el-option v-for="item in region" :key="item.id" :label="item.deptName" :value="item.id"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="大区" v-if="searchData.regionId||userInfo.deptLevel==3">
								<el-select v-model="searchData.partitionId" class="w100" filterable clearable placeholder="请选择" @change="partitionChange">
									<el-option v-for="item in partition" :key="item.id" :label="item.deptName" :value="item.id"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="营业部" v-if="searchData.partitionId||userInfo.deptLevel==4">
								<el-select v-model="searchData.deptId" class="w100" filterable clearable placeholder="请选择">
									<el-option v-for="item in department" :key="item.id" :label="item.deptName" :value="item.id"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="E站类型">
								<el-select v-model="searchData.warehouseType" class="w100" clearable placeholder="请选择">
									<el-option label="E站A" value="E站A"></el-option>
									<el-option label="E站B" value="E站B"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="E站归属">
								<el-select v-model="searchData.belongTo" class="w100" filterable clearable placeholder="请选择">
									<el-option v-for="item in ascription" :key="item" :label="item" :value="item"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="设备属性">
								<el-select v-model="searchData.deviceType" class="w100" clearable placeholder="请选择">
									<el-option label="全新机" :value="0"></el-option>
									<el-option label="次新机" :value="1"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="品牌">
								<el-select v-model="searchData.brand" class="w100" clearable placeholder="请选择" @change="brandChange">
									<el-option v-for="item in brandOptions" :key="item.brand" :label="item.brand" :value="item.brand" />
								</el-select>
							</el-form-item>
							<el-form-item label="设备规格" v-if="searchData.brand">
								<el-select v-model="searchData.devSpecification" class="w100" filterable clearable placeholder="请选择">
									<el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
								</el-select>
							</el-form-item>
							<el-form-item label="入库时间">
								<el-date-picker
									v-model="range"
									type="daterange"
									range-separator="至"
									start-placeholder="开始日期"
									end-placeholder="结束日期"
									unlink-panels
									value-format="YYYY-MM-DD"
									@change="rangeChange"
								>
								</el-date-picker>
							</el-form-item>
							<el-form-item label="成本中心">
								<el-select v-model="searchData.costCompanyName" class="w100" filterable clearable placeholder="请选择">
									<el-option :value="item.costCenterName" v-for="item of costCenter" :key="item.pkMandept" :label="item.costCenterName" />
								</el-select>
							</el-form-item>
							<el-form-item label="是否锁定">
								<el-select v-model="searchData.isLock" class="w100" clearable placeholder="请选择">
									<el-option label="是" :value="1"></el-option>
									<el-option label="否" :value="0"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="是否逾期">
								<el-select v-model="searchData.hasOverdue" class="w100" clearable placeholder="请选择">
									<el-option label="是" :value="1"></el-option>
									<el-option label="否" :value="0"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="是否呆滞">
								<el-select v-model="searchData.hasIdle" class="w100" clearable placeholder="请选择">
									<el-option label="是" :value="1"></el-option>
									<el-option label="否" :value="0"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="E站编号">
								<el-input v-model="searchData.warehouseCode" class="input-with-select" clearable placeholder="E站编号">
									<template #append>
										<el-button class="inp" :icon="Search" />
									</template>
								</el-input>
							</el-form-item>
							<el-form-item label="E站名称">
								<el-input v-model="searchData.warehouseName" class="input-with-select" clearable placeholder="E站名称">
									<template #append>
										<el-button class="inp" :icon="Search" />
									</template>
								</el-input>
							</el-form-item>
							<el-form-item label="服务商名称">
								<el-input v-model="searchData.wmName" class="input-with-select" clearable placeholder="服务商名称">
									<template #append>
										<el-button class="inp" :icon="Search" />
									</template>
								</el-input>
							</el-form-item>
							<el-form-item label="服务商电话">
								<el-input v-model="searchData.wmMobile" class="input-with-select" clearable placeholder="服务商电话">
									<template #append>
										<el-button class="inp" :icon="Search" />
									</template>
								</el-input>
							</el-form-item>
							<el-form-item label="营业部E站编号">
								<el-input v-model="searchData.virtuallyCode" class="input-with-select" clearable placeholder="营业部E站编号">
									<template #append>
										<el-button class="inp" :icon="Search" />
									</template>
								</el-input>
							</el-form-item>
							<el-form-item label="营业部E站名称">
								<el-input v-model="searchData.virtuallyName" class="input-with-select" clearable placeholder="营业部E站名称">
									<template #append>
										<el-button class="inp" :icon="Search" />
									</template>
								</el-input>
							</el-form-item>
							<el-form-item label="设备条码">
								<el-input v-model="searchData.assetCode" class="input-with-select" clearable placeholder="设备条码">
									<template #append>
										<el-button class="inp" :icon="Search" />
									</template>
								</el-input>
							</el-form-item>
						</el-form>
						<div class="drawer-footer">
							<el-button type="primary" @click="selectBtn()">查询</el-button>
							<el-button type="info" @click="reset()">重置</el-button>
						</div>
					</div>
				</el-drawer>
			</div>
		</div>
		<PageMain>
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="tableData"
				style="width: 100%; overflow-x: auto; text-align: center"
				max-height="calc(100vh - 250px)"
				v-loading="tableLoading"
			>
				<el-table-column
				show-overflow-tooltip
					v-for="item in columns"
					:key="item.prop"
					:prop="item.prop"
					:label="item.label"
					:width="item.width"
					align="center"
					:fixed="item.prop == 'assetCode' ? 'left' : false"
					
				>
					<template #default="{ row }">
						<div>{{ isLine(row[item.prop]) }}</div>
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
			<!--      :exportFuc="deviceCleanPackingListExport"-->
			<ExportModal
				v-if="showExport"
				:name="exportName"
				:query="searchData"
				:export-fuc="exportListEDeviceStock"
				:modelValue="showExport"
				@deleteVisible="showExport = false"
			>
			</ExportModal>
		</div>
	</div>
</template>

<script setup lang="ts" name="E站库存">
import { deviceCleanPackingList, newDaqulist } from '/@/api/cgsq';
import ListEchoQueryParam from '/@/pojo/ListEchoQueryParam';
import StockBo from '/@/views/warehouse/bo/StockBo';
import { getBelongToDic, getListEDeviceStock, exportListEDeviceStock } from '/@/api/WareHouse';
import { Search } from '@element-plus/icons-vue';
import { configControllerGetSubdivision } from '/@/api/assetList';
import { fetchCostCenterApi, getbrand } from '/@/api/equipment_procurement';
import BrandItem from '/@/views/PurchaseOrder/bo/BrandItem';
import {Local} from "/@/utils/storage";

const drawerShow = ref(false);
const tableData = ref<Array<any>>([]);
const showExport = ref<boolean>(false);
const exportName = ref<string>('');
const costCenter = ref<any>([]);
const loading = ref<boolean>(false);
const total = ref<number>(0);
const tableLoading = ref<boolean>(false);
const searchData = ref<StockBo>(new StockBo());
const region = ref<Array<any>>([]);
const userInfo = Local.get('userInfo');
const partition = ref<Array<any>>([]);
const department = ref<Array<any>>([]);
const ascription = ref<Array<any>>([]);
//品牌
const brandOptions = ref<Array<any>>([]);
//型号
const modelList = ref<Array<string>>([]);
const range = ref([]);
const badges = computed(() => {
	let count = 0;
	if (searchData.value.regionId) count++;
	if (searchData.value.partitionId) count++;
	if (searchData.value.deptId) count++;
	if (searchData.value.warehouseType) count++;
	if (searchData.value.belongTo) count++;
	if (searchData.value.deviceType || searchData.value.deviceType === 0) count++;
	if (searchData.value.brand) count++;
	if (searchData.value.devSpecification) count++;
	if (range.value && range.value.length > 0) count++;
	if (searchData.value.costCompanyName) count++;
	if (searchData.value.isLock || searchData.value.isLock === 0) count++;
	if (searchData.value.hasOverdue || searchData.value.hasOverdue === 0) count++;
	if (searchData.value.hasIdle || searchData.value.hasIdle === 0) count++;
	if (searchData.value.warehouseCode) count++;
	if (searchData.value.warehouseName) count++;
	if (searchData.value.wmName) count++;
	if (searchData.value.wmMobile) count++;
	if (searchData.value.virtuallyCode) count++;
	if (searchData.value.virtuallyName) count++;
	if (searchData.value.assetCode) count++;
	return count ? count : '';
});
const columns = reactive([
	{ prop: 'assetCode', label: '设备条码', width: 150 },
	{ prop: 'deviceType', label: '设备属性', width: 120 },
	{ prop: 'brand', label: '品牌', width: 110 },
	{ prop: 'devSpecification', label: '设备规格', width: 150 },
	{ prop: 'manufacturerName', label: '厂商', width: 110 },
	{ prop: 'isLock', label: '是否锁定', width: 110 },
	{ prop: 'inStockTime', label: '入库时间', width: 160 },
	{ prop: 'inStoreDays', label: '在库时长(天)', width: 140 },
	{ prop: 'hasOverdue', label: '是否逾期', width: 110 },
	{ prop: 'hasIdle', label: '是否呆滞', width: 110 },
	{ prop: 'virtuallyCode', label: '营业部E站编号', width: 170 },
	{ prop: 'virtuallyName', label: '营业部E站名称', width: 210 },
	{ prop: 'warehouseCode', label: 'E站编号', width: 170 },
	{ prop: 'warehouseName', label: 'E站名称', width: 180 },
	{ prop: 'warehouseType', label: 'E站类型', width: 150 },
	{ prop: 'belongTo', label: 'E站归属', width: 130 },
	{ prop: 'wmName', label: '服务商名称', width: 180 },
	{ prop: 'wmMobile', label: '服务商电话', width: 170 },
	{ prop: 'regionName', label: '战区', width: 150 },
	{ prop: 'partitionName', label: '大区', width: 170 },
	{ prop: 'deptName', label: '营业部', width: 170 },
	{ prop: 'costCompanyName', label: '成本中心', width: 170 },
	{ prop: 'netValue', label: '资产净值', width: 150 },
]);

onMounted(() => {
	//获取战区下拉
	newDaqulist().then((res) => {
		if (res.data) {
			region.value = res.data;
		}
	});
	//获取E站归属下拉
	getBelongToDic().then((res) => {
		if (res.data) {
			ascription.value = res.data;
		}
	});
	//获取品牌下拉
	getbrand().then((res) => {
		if (res.data) {
			brandOptions.value = res.data;
		}
	});
	//获取成本中心下拉
	fetchCostCenterApi().then((res) => {
		if (res.data) {
			costCenter.value = res.data;
		}
	});
  if(userInfo.deptLevel==3){
    regionChange(userInfo.deptId)
  }else if(userInfo.deptLevel==4){
    partitionChange(userInfo.deptId)
  }
	selectBtn();
});
const selectApi = () => {
	tableLoading.value = true;
	getListEDeviceStock(searchData.value).then((res) => {
		if (res.data) {
			tableData.value = res.data.rows;
			total.value = res.data.total;
			drawerShow.value = false;
		}
		tableLoading.value = false;
	});
};
const selectBtn = () => {
	searchData.value.pageNum = 1;
	selectApi();
};
const reset = () => {
	range.value = [];
	searchData.value = new StockBo();
	selectApi();
};
const clickExport = () => {
	exportName.value = 'AMS-E站库存.xls';
	showExport.value = true;
};
const firstPage = () => {
	searchData.value.pageNum = 1;
	selectApi();
};
const handleSizeChange = (x: number) => {
	searchData.value.pageSize = x;
	selectApi();
};
const handleCurrentChange = (x: number) => {
	searchData.value.pageNum = x;
	selectApi();
};
const isLine = (x: any) => {
	if (x == null || x == '') {
		return '-';
	} else {
		return x;
	}
};
const regionChange = (e: any) => {
	if (e) {
		configControllerGetSubdivision({ id: e }).then((res) => {
			if (res.data) {
				partition.value = res.data;
			}
		});
	} else {
		searchData.value.partitionId = null;
		searchData.value.deptId = null;
	}
};
const partitionChange = (e: any) => {
	if (e) {
		configControllerGetSubdivision({ id: e }).then((res) => {
			console.log('res', res);
			if (res.data) {
				department.value = res.data;
			}
		});
	} else {
		searchData.value.deptId = null;
	}
};
const brandChange = (e: any) => {
	console.log(e);
	const arr = brandOptions.value.filter((x: BrandItem) => {
		return x.brand == e;
	});
	if (arr.length > 0) {
		modelList.value = arr[0].specifications;
	}
	searchData.value.devSpecification = null;
};
const rangeChange = (e: any) => {
	console.log(e);
	if (e && e.length > 0) {
		searchData.value.inStockTimeBegin = e[0];
		searchData.value.inStockTimeEnd = e[1];
	} else {
		searchData.value.inStockTimeBegin = null;
		searchData.value.inStockTimeEnd = null;
	}
};
</script>

<style scoped lang="scss">
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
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
	justify-content: space-between;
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
.inp {
	border-top-left-radius: 0 !important;
	border-bottom-left-radius: 0 !important;
	cursor: auto;
}
</style>
