<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">采购订单</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<!-- <el-input style="max-width: 400px" class="input-with-select" v-model="searchData.keyStr" clearable>
						<template #prepend>
							<el-select placeholder="搜索类型" v-model="searchData.type" class="prepend-select">
								<el-option label="采购订单号" :value="0" />
								<el-option label="采购申请号" :value="1" />
								<el-option label="设备条码" :value="2" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="selectBtn()" />
						</template>
					</el-input> -->
				</el-col>
				<el-col :span="6" align="right">
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
			</el-row>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="20%" class="drawer-box" :modal="false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="单号">
							<el-input class="w100 search-type" v-model="searchData.keyStr" clearable>
								<template #prepend>
									<el-select placeholder="搜索类型" v-model="searchData.type" class="!w-full">
										<el-option label="采购订单号" :value="0" />
										<el-option label="采购申请号" :value="1" />
										<el-option label="设备条码" :value="2" />
									</el-select>
								</template>
								<!-- <template #append>
									<el-button class="input-search" :icon="Search" @click="selectBtn()" />
								</template> -->
							</el-input>
						</el-form-item>
						<el-form-item label="单据状态">
							<el-select v-model="searchData.documentStates" multiple collapse-tags class="w100" clearable placeholder="单据状态">
								<el-option v-for="item in documentStateEnum.enumOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="结算状态">
							<el-select v-model="searchData.settlementState" class="w100" clearable placeholder="结算状态">
								<el-option v-for="item in settlementStatusEnum.enumOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>

						<!--					<el-select v-model="searchData.documentType" class="m-1 select-width" clearable placeholder="单据类型">-->
						<!--						<el-option label="正式订单" value="正式订单"></el-option>-->
						<!--						<el-option label="预约订单" value="预约订单"></el-option>-->
						<!--					</el-select>-->
						<!-- <el-form-item label="营业部">
							<el-select v-model="searchData.deptId" class="w100" clearable filterable placeholder="营业部">
								<el-option v-for="item in departmentList" :key="item.id" :label="item.deptName" :value="item.id"> </el-option>
							</el-select>
						</el-form-item> -->
						<el-form-item label="厂商">
							<el-select v-model="searchData.manufacturer" class="w100" clearable placeholder="厂商">
								<el-option v-for="item in manufacturerOptions" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="品牌">
							<el-select v-model="searchData.brand" class="w100" clearable placeholder="品牌">
								<el-option v-for="item in brandList" :key="item.brand" :label="item.brand" :value="item.brand" />
							</el-select>
						</el-form-item>
						<el-form-item label="设备规格">
							<el-select v-model="searchData.devSpecification" class="w100" clearable placeholder="设备规格">
								<el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="版本">
							<el-input :suffix-icon="Search" v-model="searchData.version" class="w100" placeholder="版本" />
						</el-form-item>
						<el-form-item label="是否逾期">
							<el-select v-model="searchData.overdue" class="w100" clearable placeholder="是否逾期">
								<el-option label="是" :value="1" />
								<el-option label="否" :value="2" />
							</el-select>
						</el-form-item>
						<el-form-item label="采购月份">
							<el-select multiple filterable v-model="searchData.purchaseMonths" class="w100" clearable placeholder="采购月份" collapse-tags>
								<el-option :value="item" v-for="item of monthsOptions" :key="item" :label="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="成本中心">
							<el-select multiple filterable v-model="searchData.costCenters" class="w100" clearable placeholder="成本中心">
								<el-option :value="item.pkMandept" v-for="item of costCenter" :key="item.pkMandept" :label="item.costCenterName" />
							</el-select>
						</el-form-item>
						<el-form-item label="战区">
							<el-select
								@change="
									() => {
										if (searchData.regionId) {
											fetchArea();
										} else {
											area = [];
											dept = [];
										}
									}
								"
								clearable
								filterable
								v-model="searchData.regionId"
								class="w100"
								placeholder="战区"
							>
								<el-option v-for="item in region" :key="item.id" :label="item.deptName" :value="item.id" />
							</el-select>
						</el-form-item>
						<el-form-item label="大区">
							<el-select
								@change="
									() => {
										if (searchData.partitionId) {
											fetchDept();
										} else {
											dept = [];
										}
									}
								"
								filterable
								v-model="searchData.partitionId"
								clearable
								class="w100"
								placeholder="大区"
							>
								<el-option v-for="item in area" :key="item.id" :label="item.deptName" :value="item.id" />
							</el-select>
						</el-form-item>
						<el-form-item label="营业部">
							<el-select filterable v-model="searchData.deptId" clearable class="w100" placeholder="营业部">
								<el-option v-for="item in dept" :key="item.id" :label="item.deptName" :value="item.id" />
							</el-select>
						</el-form-item>
						<el-form-item label="采购年份">
							<el-select v-model="searchData.purchaseYear" filterable class="w100" clearable placeholder="采购年份">
								<el-option v-for="item in yearArray" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="订单日期">
							<el-date-picker
								v-model="searchData.createRange"
								type="daterange"
								range-separator="至"
								:disabled-date="disableCurrent"
								start-placeholder="开始日期"
								end-placeholder="结束日期"
								unlink-panels
								value-format="YYYY-MM-DD"
								@change="rangeChange($event, 'create')"
							>
							</el-date-picker>
						</el-form-item>
						<el-form-item label="最晚到货日期">
							<el-date-picker
								v-model="searchData.latestArrivalRange"
								type="daterange"
								range-separator="至"
								start-placeholder="开始日期"
								end-placeholder="结束日期"
								unlink-panels
								value-format="YYYY-MM-DD"
								@change="rangeChange($event, 'latestArrival')"
							>
							</el-date-picker>
						</el-form-item>
						<el-form-item label="验收日期">
							<el-date-picker
								v-model="searchData.acceptanceRange"
								type="daterange"
								range-separator="至"
								start-placeholder="开始日期"
								end-placeholder="结束日期"
								unlink-panels
								value-format="YYYY-MM-DD"
								@change="rangeChange($event, 'acceptance')"
							>
							</el-date-picker>
						</el-form-item>
						<el-form-item label="转固日期">
							<el-date-picker
								v-model="searchData.fixRange"
								type="daterange"
								range-separator="至"
								start-placeholder="开始日期"
								end-placeholder="结束日期"
								unlink-panels
								value-format="YYYY-MM-DD"
								@change="rangeChange($event, 'fix')"
							>
							</el-date-picker>
						</el-form-item>
						<el-form-item label="E站类型">
							<el-select filterable v-model="searchData.warehouseType" clearable class="w100" placeholder="E站类型">
								<el-option v-for="item in shopInfo?.types" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="E站归属">
							<el-select filterable v-model="searchData.belongTo" clearable class="w100" placeholder="E站归属">
								<el-option v-for="item in shopInfo?.belongTos" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="营业部E站编号">
							<el-input :suffix-icon="Search" v-model="searchData.virtuallyCode" class="w100" placeholder="营业部E站编号" />
						</el-form-item>
						<el-form-item label="营业部E站名称">
							<el-input :suffix-icon="Search" v-model="searchData.virtuallyName" class="w100" placeholder="营业部E站名称" />
						</el-form-item>
						<el-form-item label="服务商">
							<el-input :suffix-icon="Search" v-model="searchData.serviceProvider" class="w100" placeholder="服务商" />
						</el-form-item>
						<el-form-item label="费用结算单号">
							<el-input :suffix-icon="Search" v-model="searchData.settlementNo" class="w100" placeholder="费用结算单号" />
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
			>
				<el-table-column show-overflow-tooltip prop="orderNum" label="采购订单号" width="180" align="center">
					<template #default="{ row }">
						<div class="link" @click="toDetail(row)">{{ row.orderNum }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="documentStateName" label="单据状态" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.documentStateName) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementStateName" label="结算状态" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.settlementStateName) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementNo" label="费用结算单号" width="150" align="center">
					<template #default="{ row }">
						{{ isLine(row.settlementNo) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementStateName" label="采购月份" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.purchaseMonth) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="purchasePrice" label="采购金额(含税)" width="160" align="center">
					<template #default="{ row }">
						{{ isLine(row.purchasePrice) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="purchasePrice" label="税率" width="80" align="center">
					<template #default="{ row }">
						{{ isLine(row.taxRate) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="forfeit" label="罚款金额" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.forfeit) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="penaltyAmount" label="免罚金额" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.penaltyAmount) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="forwardAmount" label="转寄金额" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.forwardAmount) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementAmount" label="结算金额(含税)" width="160" align="center">
					<template #default="{ row }">
						{{ isLine(row.settlementAmount) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="costCenterName" label="成本中心" width="150" align="center">
					<template #default="{ row }">
						{{ isLine(row.costCenterName) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="regionName" label="战区" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.regionName) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deptName" label="营业部" width="130" align="center">
					<template #default="{ row }">
						{{ isLine(row.deptName) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" width="150" align="center">
					<template #default="{ row }">
						{{ isLine(row.assetCode) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" width="100" align="center">
					<template #default="{ row }">
						{{ isLine(row.manufacturer) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="brand" label="品牌" width="100" align="center">
					<template #default="{ row }">
						{{ isLine(row.brand) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" width="160" align="center">
					<template #default="{ row }">
						{{ isLine(row.devSpecification) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="version" label="版本" width="120" align="center">
					<template #default="{ row }"> {{ isLine(row.version) }} </template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="requisitionNo" label="采购申请单号" width="170" align="center">
					<template #default="{ row }">
						{{ isLine(row.requisitionNo) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="订单日期" width="170" align="center">
					<template #default="{ row }">
						{{ isLine(row.createAt) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="documentType" label="采购申请单据类型" width="180" align="center">
					<template #default="{ row }">
						{{ isLine(row.documentType) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="purchaseYear" label="采购年份" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.purchaseYear) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="latestArrival" label="最晚到货日期" width="170" align="center">
					<template #default="{ row }">
						{{ isLine(row.latestArrival) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="actualArrival" label="实际到货日期" width="170" align="center">
					<template #default="{ row }">
						{{ isLine(row.actualArrival) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="actualDaysOverdue" label="实际逾期天数" width="150" align="center">
					<template #default="{ row }">
						{{ isLine(row.actualDaysOverdue) }}
					</template>
				</el-table-column>
				<!--        <el-table-column
				show-overflow-tooltip prop="deferredDays" label="延期天数" width="100" align="center"></el-table-column>-->
				<el-table-column show-overflow-tooltip prop="impunityName" label="是否免罚" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.impunityName) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="impunityName" label="免罚原因" width="120" align="center">
					<template #default="{ row }">
						{{ isLine(row.impunityName) }}
					</template>
				</el-table-column>
				<!-- <el-table-column
				show-overflow-tooltip prop="forfeit" label="应扣罚金额" width="130" align="center" >
					<template #default="{ row }">
						{{ isLine(row.forfeit) }}
					</template>
				</el-table-column> -->
				<el-table-column show-overflow-tooltip prop="" label="营业部E站编号" width="160" align="center">
					<template #default="{ row }"> {{ isLine(row.virtuallyCode) }} </template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseName" label="营业部E站名称" width="200" align="center">
					<template #default="{ row }">
						<span @click="handleClickWarehouseName(row.entityWarehouseId)" class="blue-link"> {{ isLine(row.warehouseName) }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseAddress" label="E站地址" width="180" align="center">
					<template #default="{ row }">
						{{ isLine(row.warehouseAddress) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseType" label="E站类型" width="110" align="center">
					<template #default="{ row }">
						{{ isLine(row.warehouseType) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="" label="E站归属" width="110" align="center">
					<template #default="{ row }">
						{{ isLine(row.belongTo) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="consignee" label="收货人" width="100" align="center">
					<template #default="{ row }">
						{{ isLine(row.consignee) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="consigneeMobile" label="收货电话" width="130" align="center">
					<template #default="{ row }">
						{{ isLine(row.consigneeMobile) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="stockInNo" label="入库单" width="200" align="center">
					<template #default="{ row }">
						{{ isLine(row.stockInNo) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="acceptanceTime" label="验收日期" width="170" align="center">
					<template #default="{ row }">
						{{ isLine(row.acceptanceTime) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="hardeningTime" label="转固日期" width="170" align="center">
					<template #default="{ row }">
						{{ isLine(row.hardeningTime) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="assetNum" label="资产号" width="130" align="center">
					<template #default="{ row }">
						{{ isLine(row.assetNum) }}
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
				:exportFuc="orderExport"
				:modelValue="showExport"
				@deleteVisible="showExport = false"
			>
			</ExportModal>
		</div>
	</div>
</template>

<script setup lang="ts" name="旧采购订单">
import PurchaseOrderPo from '/@/views/PurchaseOrder/bo/PurchaseOrderPo';
import AmsPurchasingOrderVo from '/@/views/PurchaseOrder/bo/AmsPurchasingOrderVo';

import {
	getbrand,
	getDepartment,
	getManufacturer,
	getOrder,
	orderExport,
	fetchCostCenterApi,
	purchasingOrderPurchaseMonths,
	getSpecification,
} from '/@/api/equipment_procurement';
import BrandItem from '/@/views/PurchaseOrder/bo/BrandItem';
import DocumentStatusEnum from '/@/dictionaries/DocumentStatusEnum';
import SettlementStatusEnum from '/@/dictionaries/SettlementStatusEnum';
import { useRouter } from 'vue-router';
import { Search } from '@element-plus/icons-vue';
import { fetchSingleCascader, fetchEshopInfoApi } from '/@/api/cgsq';

const drawerShow = ref(false);
//字典
const documentStateEnum = DocumentStatusEnum;
const settlementStatusEnum = SettlementStatusEnum;
const shopInfo = ref<any>({});
//厂商
const manufacturerOptions = ref([]);
//品牌
const brandList = ref<Array<BrandItem>>([]);
//型号
const modelList = ref<Array<string>>([]);
// 获取采购月份
const monthsOptions = ref<Array<string>>([]);
//导出表格名称
const exportName = ref<string>('');
const tableData = ref<Array<AmsPurchasingOrderVo>>([]);
const searchData = ref<PurchaseOrderPo>(new PurchaseOrderPo());
const showExport = ref<boolean>(false);
const loading = ref<boolean>(false);
const total = ref<number>(0);
const route = useRoute();
const departmentList = ref<Array<any>>([]);
const costCenter = ref<any>([]);
const area = ref<any>([]);
const dept = ref<any>([]);
const region = ref<any>([]);

watch(
	() => route,
	() => {
		if (route.query.settlementNo) {
			searchData.value.settlementNo = route.query.settlementNo as string;
		}
	},
	{
		immediate: true,
	}
);

const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 7 * 24 * 60 * 60 * 1000;
};

const generateYearArray = (startYear: number) => {
	const result = [];
	const currentYear = new Date().getFullYear();
	for (let year = startYear; year <= currentYear + 1; year++) {
		result.push(String(year));
	}
	return result;
};

const yearArray = generateYearArray(2024);

const isLine = (x: any) => {
	if (x == null || x == '') {
		return '-';
	} else {
		return x;
	}
};

const fetchArea = async () => {
	const { data } = await fetchSingleCascader({ id: searchData.value.regionId });
	area.value = data;
};

const fetchRegion = async () => {
	const { data } = await fetchSingleCascader({ id: 2 });
	region.value = data;
};
fetchRegion();

const fetchDept = async () => {
	const { data } = await fetchSingleCascader({ id: searchData.value.partitionId });
	dept.value = data;
};

const fetchEshopInfo = async () => {
	const { data } = await fetchEshopInfoApi();
	const outputObject = {};
	for (const key in data) {
		if (data.hasOwnProperty(key)) {
			outputObject[key] = data[key].map((item: any) => ({ label: item, value: item }));
		}
	}
	shopInfo.value = outputObject;
};
fetchEshopInfo();

onMounted(async () => {
	if (history.state && history.state.id) {
		console.log('采购明细接收参数', JSON.parse(history.state.id));
		// searchData.value.documentType=JSON.parse(history.state.id).documentType
		searchData.value.manufacturer = JSON.parse(history.state.id).manufacturer;
		searchData.value.brand = JSON.parse(history.state.id).brand;
		searchData.value.devSpecification = JSON.parse(history.state.id).devSpecification;
		searchData.value.deptId = +JSON.parse(history.state.id).deptId;
		departmentList.value.push({
			id: +JSON.parse(history.state.id).deptId,
			deptName: JSON.parse(history.state.id).deptName,
		});
		console.log('采购明细接收参数2', route.query.shenqinghao);
		if (typeof route.query.shenqinghao == 'string') {
			searchData.value.documentStates = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
			searchData.value.type = 1;
			searchData.value.keyStr = route.query.shenqinghao;
		}
	}
	await selectBtn();
	await getManufacturers();
	const { data } = await getbrand();
	const { data: data1 } = await getDepartment();
	departmentList.value = data1;
	brandList.value = data;
	const { data: spec } = await getSpecification();
	modelList.value = spec
	getpurchasingOrderPurchaseMonths();
});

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
const fetchCostCenter = async () => {
	const { data } = await fetchCostCenterApi();
	costCenter.value = data;
};
fetchCostCenter();
const getManufacturers = async () => {
	const { data } = await getManufacturer();
	manufacturerOptions.value = data;
};
const selectApi = async () => {
	loading.value = true;
	const { data } = await getOrder(searchData.value);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
};
const selectBtn = async () => {
	searchData.value.pageNum = 1;
	await selectApi();
	drawerShow.value = false;
};

const badges = computed(() => {
	let nonEmptyCount = 0;
	for (const key in searchData.value) {
		if (searchData.value.hasOwnProperty(key)) {
			const value = searchData.value[key];
			if (
				value !== null &&
				value !== undefined &&
				(Array.isArray(value) ? value.length > 0 : value !== '') &&
				key !== 'pageNum' &&
				key !== 'pageSize' &&
				key !== 'type'
			) {
				nonEmptyCount++;
			}
		}
	}
	return nonEmptyCount;
});

const months: any = computed(() => {
	// const monthsOptions = tableData.value
	// 	.map((item: any) => ({
	// 		name: item.purchaseMonth,
	// 	}))
	// 	.filter((item, index, self) => {
	// 		return self.findIndex((obj) => obj.name === item.name) === index;
	// 	});
	// return monthsOptions;
	// purchasingOrderPurchaseMonths().then(res => {
	// })
});
const getpurchasingOrderPurchaseMonths = () => {
	purchasingOrderPurchaseMonths().then((res: any) => {
		monthsOptions.value = res.data;
	});
};
const reset = () => {
	searchData.value = new PurchaseOrderPo();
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
const firstPage = () => {
	searchData.value.pageNum = 1;
	selectApi();
};
const clickExport = () => {
	exportName.value = '今麦郎' + new Date().getFullYear() + '采购订单.xls';
	showExport.value = true;
};
const router = useRouter();
const toDetail = (row: AmsPurchasingOrderVo) => {
	localStorage.setItem('invoiceItem', JSON.stringify(row));
	router.push({
		path: '/equipment_procurement/purchase-detail',
		query: {
			id: row.id,
			assetCode: row.assetCode,
			orderNum: row.orderNum,
		},
	});
};

const rangeChange = (e: any, type: string) => {
	if (e && e.length > 0) {
		searchData.value[type + 'BeginDate'] = e[0];
		searchData.value[type + 'EndDate'] = e[1];
	} else {
		searchData.value[type + 'BeginDate'] = null;
		searchData.value[type + 'EndDate'] = null;
	}
};

// 点击仓库跳转e站查询
const handleClickWarehouseName = (entityWarehouseId: any) => {
	router.push({
		path: '/EStation/warehouse',
		query: {
			entityWarehouseId: entityWarehouseId,
		},
		// state: { id: JSON.stringify(row) },
	});
};
</script>

<style scoped lang="scss">
:deep(.search-type .el-input-group__prepend) {
	width: 40%;
	padding: 0;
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
	width: 240px;
}
.pagination-container {
	display: flex;
	justify-content: center;
	align-content: center;
	margin-top: 20px;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
