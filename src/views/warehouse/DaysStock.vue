<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">库存天数</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
					<div class="drawer-body">
						<el-form class="form-box" label-position="top" label-width="auto">
                            <el-form-item>
								<el-date-picker
									v-model="range"
									type="daterange"
									range-separator="至"
									start-placeholder="开始日期"
									end-placeholder="结束日期"
									unlink-panels
									:clearable="false"
									value-format="YYYY-MM-DD"
									@change="rangeChange"
								>
								</el-date-picker>
							</el-form-item>
                            <el-form-item >
                                <div class="totalDays-box">
                                    <span>{{ '在库总时长 ' }}</span> 
                                <el-input
                                    v-model="searchData.totalDays"
                                    class="totalDays-input"
                                    type="number"
                                    oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')"
                                    maxlength="6"
                                    >
                                    <template #prepend>
                                        <el-select v-model="searchData.comparisonOperator" class="totalDays-select">
                                        <el-option label=">" value="1" />
                                        <el-option label="≥" value="2" />
                                        </el-select>
                                    </template>
                                    <template #append>
                                        天
                                    </template>
                                </el-input>
                                </div>
							</el-form-item>
							<el-form-item >
                                <div class="totalDays-box">
                                    <span>{{ '计费天数 ' }}</span> 
                                <el-input
                                    v-model="searchData.feeDays"
                                    class="totalDays-input"
                                    type="number"
                                    oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')"
                                    maxlength="6"
                                    >
                                    <template #prepend>
                                        <el-select v-model="searchData.feeDaysType" class="totalDays-select">
                                        <el-option label="≥" value="1" />
                                        </el-select>
                                    </template>
                                    <template #append>
                                        天
                                    </template>
                                </el-input>
                                </div>
							</el-form-item>
							<el-form-item  v-if="userInfo.deptLevel==1||userInfo.deptLevel==2">
								<el-select v-model="regionId" class="w100" filterable clearable placeholder="请选择战区" @change="regionChange">
									<el-option v-for="item in region" :key="item.id" :label="item.deptName" :value="item.id"></el-option>
								</el-select>
							</el-form-item>
							
							
							<el-form-item >
								<el-select v-model="searchData.warehouseType" class="w100" clearable placeholder="请选择E站类型">
									<el-option label="E站A" value="E站A"></el-option>
									<el-option label="E站B" value="E站B"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item >
								<el-select v-model="searchData.warehouseBelongToList" class="w100" filterable clearable placeholder="请选择E站归属" multiple collapse-tags collapse-tags-tooltip>
									<el-option v-for="item in ascription" :key="item" :label="item" :value="item"></el-option>
								</el-select>
							</el-form-item>
							
							<el-form-item >
								<el-select v-model="searchData.specificationList" class="w100" filterable clearable placeholder="请选择设备规格" multiple collapse-tags collapse-tags-tooltip>
									<el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
								</el-select>
							</el-form-item>
							
						
							
							
							<el-form-item >
								<el-input v-model="searchData.warehouseCode" class="input-with-select" clearable placeholder="请输入E站编号">
									<template #append>
										<el-button class="inp" :icon="Search" />
									</template>
								</el-input>
							</el-form-item>
							
							<el-form-item>
								<el-input v-model="searchData.assetCode" class="input-with-select" clearable placeholder="请输入设备条码">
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
                <el-table-column show-overflow-tooltip type="index" fixed :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column
				show-overflow-tooltip
					v-for="item in columns"
					:key="item.prop"
					:prop="item.prop"
					:label="item.label"
					:width="item.width"
					align="center"
					:fixed="(item.prop == 'assetCode' || item.prop == 'specification' || item.prop == 'regionName' || item.prop == 'warehouseCode') ? 'left' : false"
					
				>
					<template #default="{ row }">
						{{ isLine(row[item.prop]) }}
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
				:export-fuc="inStockDaysExport"
				:modelValue="showExport"
				@deleteVisible="showExport = false"
			>
			</ExportModal>
		</div>
	</div>
</template>

<script setup lang="ts" name="库存天数">
import { newDaqulist } from '/@/api/cgsq';
import StockBo from '/@/views/warehouse/bo/DaysStock';
import { getBelongToDic, inStockDaysFetchList, inStockDaysExport } from '/@/api/WareHouse';
import { Search } from '@element-plus/icons-vue';
import { getSpecification } from '/@/api/equipment_procurement';
import {Local} from "/@/utils/storage";
import dayjs from 'dayjs';
const regionId = ref()
const drawerShow = ref(false);
const tableData = ref<Array<any>>([]);
const showExport = ref<boolean>(false);
const exportName = ref<string>('');
const total = ref<number>(0);
const tableLoading = ref<boolean>(false);
const searchData = ref<StockBo>(new StockBo());
const region = ref<Array<any>>([]);
const userInfo = Local.get('userInfo');
const ascription = ref<Array<any>>([]);

//型号
const modelList = ref<Array<string>>([]);
const range = ref([dayjs().subtract(1, 'month').date(20).format('YYYY-MM-DD'), dayjs().date(19).format('YYYY-MM-DD')]);
const badges = computed(() => {
	let count = 0;
	if (searchData.value.deptId) count++;
	if (searchData.value.specificationList.length > 0) count++;
    if (searchData.value.totalDays || searchData.value.totalDays == 0) count++;
    if (searchData.value.warehouseBelongToList.length > 0) count++;
    if (searchData.value.warehouseCode) count++;
    if (searchData.value.warehouseType) count++;
    // if (regionId.value) count++;
    if (range.value && range.value.length > 0) count++;
    if (searchData.value.assetCode) count++;
	if (searchData.value.feeDays || searchData.value.feeDays == 0) count++;
	
	
	return count ? count : '';
});
const columns = reactive([
	{ prop: 'assetCode', label: '设备条码', width: 180 },
	{ prop: 'specification', label: '设备规格', width: 150 },
    { prop: 'regionName', label: '战区', width: 150 },
    { prop: 'warehouseCode', label: 'E站编号', width: 170 },
	{ prop: 'warehouseName', label: 'E站名称', width: 180 },
	{ prop: 'warehouseType', label: 'E站类型', width: 150 },
    { prop: 'warehouseBelongTo', label: 'E站归属', width: 130 },
    { prop: 'serviceProvider', label: '服务商', width: 180 },
	{ prop: 'serviceProviderPhone', label: '服务商电话', width: 170 },
    { prop: 'totalDays', label: '在库总时长(天)', width: 160 },
    { prop: 'periodDays', label: '选择期间内在库时长(天)', width: 240 },
	{ prop: 'billingDays', label: '计费天数', width: 150 },
	{ prop: 'taxIncludedFee', label: '含税费用(元)', width: 150 },
    { prop: 'stockInTime', label: '入库时间', width: 240 },
    { prop: 'stockOutTime', label: '出库时间', width: 240 },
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
	//获取型号下拉
	getSpecification().then((res) => {
		if (res.data) {
			modelList.value = res.data;
		}
	});
	
    
	selectBtn();
});
const selectApi = () => {
	tableLoading.value = true;
	inStockDaysFetchList(searchData.value).then((res) => {
		if (res.data) {
			tableData.value = res.data.records;
			total.value = res.data.total;
			drawerShow.value = false;
		}
		tableLoading.value = false;
	});
};
const selectBtn = () => {
	searchData.value.pageNum = 1;
    searchData.value.dateStart = range.value[0];
	searchData.value.dateEnd = range.value[1];
	selectApi();
};
const reset = () => {
	range.value = [dayjs().subtract(1, 'month').date(20).format('YYYY-MM-DD'), dayjs().date(20).format('YYYY-MM-DD')];
    regionId.value = null
	searchData.value = new StockBo();
    searchData.value.dateStart = range.value[0];
	searchData.value.dateEnd = range.value[1];
	selectApi();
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
        exportName.value = 'AMS-库存天数.xls';
		showExport.value = true;
	}
	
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
	if (x === null || x === '' || x === undefined) {
		return '-';
	} else {
		return String(x);
	}
};


const rangeChange = (e: any) => {
	console.log(e);
	if (e && e.length > 0) {
		searchData.value.dateStart = e[0];
		searchData.value.dateEnd = e[1];
	} else {
		searchData.value.dateStart = null;
		searchData.value.dateEnd = null;
	}
};
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = searchData.value.pageNum;
	const pageSize = searchData.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const regionChange = async (e: any) => {
	if (e) {
		searchData.value.deptId = e;
		searchData.value.level = region.value.filter((item: any) => item.id === e)[0].level;
	} else {
		searchData.value.deptId = null;
		searchData.value.level = null
		
	}
	
};
</script>

<style scoped lang="scss">
:deep .drawer-box {

    width: 17% !important;
}
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
:deep .drawer-body .form-box .totalDays-input .el-select--large {
    width: 60px !important;
}
.totalDays-box {
    width: 100%;
    display: flex;
    justify-content: space-between;
    .totalDays-input {
        width: 200px !important;
    }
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
