<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">采购订单</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="10"> </el-col>
				<el-col :span="14" align="right">
					<el-button class="m-1" @click="batch(1)">
						<img src="@/assets/purchase/confirm.png" alt="" class="h-20px w-20px" />
						接收确认
					</el-button>
					<el-button class="m-1" @click="batch(2)"> <img src="@/assets/purchase/cancel.png" alt="" class="h-20px w-20px" />取消确认 </el-button>
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="showExport = true">导出</el-button>
				</el-col>
			</el-row>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="单据状态">
							<el-select filterable v-model="searchData.documentStates" multiple collapse-tags class="w100" clearable placeholder="单据状态">
								<el-option v-for="item in documentStateEnum.enumOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="战区">
							<el-select v-model="searchData.regionId" class="w100" clearable placeholder="战区">
								<el-option v-for="item in region" :key="item.value" :label="item.deptName" :value="item.id" />
							</el-select>
						</el-form-item>
						<el-form-item label="营业部">
							<el-select v-model="searchData.deptId" class="w100" clearable filterable placeholder="营业部">
								<el-option v-for="item in departmentList" :key="item.id" :label="item.deptName" :value="item.id"> </el-option>
							</el-select>
						</el-form-item>
						<el-form-item label="营业部E站编号">
							<el-input v-model="searchData.virtuallyCode" class="w100" placeholder="营业部E站编号" clearable />
						</el-form-item>
						<el-form-item label="品牌">
							<el-select v-model="searchData.brand" class="w100" clearable placeholder="品牌" @change="brandChange">
								<el-option v-for="item in brandList" :key="item.brand" :label="item.brand" :value="item.brand" />
							</el-select>
						</el-form-item>
						<el-form-item label="设备规格" v-if="searchData.brand">
							<el-select v-model="searchData.devSpecification" class="w100" clearable placeholder="设备规格">
								<el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="省">
							<el-select filterable v-model="searchData.province" class="w100" clearable placeholder="省">
								<el-option v-for="item in map.provinceList" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="市">
							<el-select-v2 filterable :options="map.cityList" v-model="searchData.city" class="w100" clearable placeholder="市"> </el-select-v2>
						</el-form-item>
						<el-form-item label="区">
							<el-select-v2 :options="map.areaList" filterable v-model="searchData.area" class="w100" clearable placeholder="区"> </el-select-v2>
						</el-form-item>
						<el-form-item label="采购月份">
							<el-select-v2 multiple filterable :options="months" v-model="searchData.purchaseMonths" class="w100" clearable placeholder="采购月份">
								<!-- <el-option :value="item" v-for="item of months" :key="item" :label="item" /> -->
							</el-select-v2>
						</el-form-item>
						<el-form-item label="最晚到货时间">
							<el-date-picker
								v-model="searchData.latestArrivalShipRange"
								type="daterange"
								value-format="YYYY-MM-DD"
								clearable
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
						</el-form-item>
						<el-form-item label="验收时间">
							<el-date-picker
								v-model="searchData.acceptanceRange"
								type="daterange"
								clearable
								value-format="YYYY-MM-DD"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
						</el-form-item>
						<el-form-item label="是否逾期">
							<el-select v-model="searchData.overdue" class="w100" clearable placeholder="是否逾期">
								<el-option label="是" :value="1" />
								<el-option label="否" :value="2" />
							</el-select>
						</el-form-item>
						<el-form-item label="是否免罚">
							<el-select v-model="searchData.impunity" class="w100" placeholder="是否免罚">
								<el-option label="是" :value="1" />
								<el-option label="否" :value="2" />
								<el-option label="全部" value="" />
							</el-select>
						</el-form-item>
						<el-form-item label="结算状态">
							<el-select v-model="searchData.settlementState" class="w100" clearable placeholder="结算状态">
								<el-option v-for="item in settlementStatusEnum.enumOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="成本中心">
							<el-select multiple filterable v-model="searchData.costCenters" class="w100" clearable placeholder="成本中心">
								<el-option :value="item.pkMandept" v-for="item of costCenter" :key="item.pkMandept" :label="item.costCenterName" />
							</el-select>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="searchTable">查询</el-button>
						<el-button type="info" @click="reset">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</PageMain>
		<PageMain>
			<el-table
				border
				@selection-change="selectOrder"
				:data="order"
				style="width: 100%; overflow-x: auto; text-align: center"
				max-height="calc(100vh - 320px)"
			>
				<el-table-column
				show-overflow-tooltip fixed type="selection" width="55" />
				<el-table-column
				show-overflow-tooltip
					v-for="item of column"
					:key="item.prop"
					:prop="item.prop"
					:label="item.label"
					:min-width="item.minWidth"
					align="center"
					:fixed="item.fix ? item.fix : false"
				>
					<template #default="{ row, column }">
						<div v-if="column.property === 'actions' && (row.documentState === 0 || row.documentState === 7 || row.documentState === 9)">
							<el-popconfirm title="确认接收吗？" @confirm="opt(row, 1)">
								<template #reference>
									<span class="inline-flex items-center cursor-pointer">
										<img src="@/assets/purchase/confirm.png" alt="" class="h-20px w-20px" />
										接收确认
									</span>
								</template>
							</el-popconfirm>
							<el-popconfirm title="确认取消吗？" @confirm="opt(row, 2)" v-if="row.documentState !== 9">
								<template #reference>
									<span class="inline-flex items-start mx-2 cursor-pointer">
										<img src="@/assets/purchase/cancel.png" alt="" class="h-20px w-20px" />
										取消确认
									</span>
								</template>
							</el-popconfirm>
							<!-- <span class="inline-flex items-center cursor-pointer">
								<img src="@/assets/purchase/adjust.png" alt="" class="h-20px w-20px" />
								调整确认
							</span> -->
						</div>
						<div v-else>{{ isLine(row[column.property]) }}</div>
					</template>
				</el-table-column>
			</el-table>
			<div class="fenye">
				<div class="pagination-container">
					<el-pagination
						:current-page="searchData.pageNum"
						background
						:page-sizes="[10, 20, 30, 40, 100, 200]"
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
				name="AMS采购订单.xls"
				:query="searchData"
				:exportFuc="factoryOrderExport"
				:modelValue="showExport"
				@deleteVisible="showExport = false"
			>
			</ExportModal>
		</div>
	</div>
</template>

<script setup lang="ts" name="厂商采购订单">
import AmsPurchasingOrderVo from '/@/views/PurchaseOrder/bo/AmsPurchasingOrderVo';
import { getDepartment, getOrder, factoryOrderExport, fetchCostCenterApi, factoryOptApi, fetchMapApi, getbrand } from '/@/api/equipment_procurement';
import BrandItem from '/@/views/PurchaseOrder/bo/BrandItem';
import DocumentStatusEnum from '/@/dictionaries/DocumentStatusEnum';
import SettlementStatusEnum from '/@/dictionaries/SettlementStatusEnum';
import { ElMessage } from 'element-plus';
import { newDaqulist } from '/@/api/cgsq';
import dayjs from 'dayjs';

class orderPo {
	//品牌
	brand: string | null = null;
	//部门id
	deptId: number | null = null;
	//设备规格
	devSpecification: string | null = null;
	//采购订单/采购申请号
	documentNo: string | null = null;
	//单据状态(0->待接收; 1->待发货; 2->已拒绝; 3->已发货; 4->待验收; 5->待转固; 6->已完成; 7->取消确认; 8->已取消; 9 ->待发货)
	documentStates: Array<number> = [0, 1, 3, 4, 5, 7];
	//单据类型
	documentType: string | null = null;
	overdue: number | null = null;
	//厂商
	manufacturer: string | null = null;
	//	结算状态(0->未开始; 1->待结算; 2->结算中; 3->已结算)
	settlementState: number | null = null;
	pageNum: number = 1;
	pageSize: number = 20;
	costCenters: Array<any> = [];
	purchaseMonths: Array<any> = [];
	type: number | null = null;
	keyStr: string | null = null;
	impunity: string | null | number = '';
	province?: string | null | number = null;
	city?: string | null | number = null;
	area?: string | null | number = null;
	virtuallyCode?: string | null | number = null;
	latestArrivalBeginDate?: string | null = null;
	latestArrivalEndDate?: string | null = null;
	latestArrivalShipRange?: string | null | [string] = null;
	acceptanceRange?: string | null | [string] = null;
	acceptanceBeginDate?: string | null = null;
	acceptanceEndDate?: string | null | [string] = null;
	regionId?: string | null = null;
}

const drawerShow = ref(false);
const badges = computed(() => {
	let count = 0;
	if (searchData.value.documentStates && searchData.value.documentStates.length > 0) count++;
	if (searchData.value.regionId) count++;
	if (searchData.value.deptId) count++;
	if (searchData.value.virtuallyCode) count++;
	if (searchData.value.brand) count++;
	if (searchData.value.devSpecification) count++;
	if (searchData.value.province) count++;
	if (searchData.value.city) count++;
	if (searchData.value.area) count++;
	if (searchData.value.purchaseMonths && searchData.value.purchaseMonths.length > 0) count++;
	if (searchData.value.latestArrivalShipRange) count++;
	if (searchData.value.acceptanceRange) count++;
	if (searchData.value.overdue) count++;
	if (searchData.value.impunity) count++;
	if (searchData.value.settlementState || searchData.value.settlementState === 0) count++;
	if (searchData.value.costCenters && searchData.value.costCenters.length > 0) count++;
	return count ? count : '';
});
//字典
const documentStateEnum = DocumentStatusEnum;
const settlementStatusEnum = SettlementStatusEnum;
//厂商
const manufacturerOptions = ref([]);
//品牌
const brandList = ref<Array<BrandItem>>([]);
//型号
const modelList = ref<Array<string>>([]);
//导出表格名称
const searchData = ref<orderPo>(new orderPo());
const showExport = ref<boolean>(false);
const loading = ref<boolean>(false);
const total = ref<number>(0);
const map = ref<any>({});
const departmentList = ref<Array<any>>([]);
const costCenter = ref<any>([]);
const order = ref<any>([]);
const region = ref<any>([]);
const multipleSelection = ref<any[]>([]);
const column = [
	{ prop: 'orderNum', label: '采购订单号', minWidth: '180', fix: true },
	{ prop: 'purchaseMonth', label: '下单月份', minWidth: '100' },
	{ prop: 'documentStateName', label: '订单状态', minWidth: '120' },
	{ prop: 'latestArrival', label: '最晚到货日期', minWidth: '180' },
	{ prop: 'virtuallyCode', label: '营业部E站编号', minWidth: '180' },
	{ prop: 'warehouseName', label: '营业部E站名称', minWidth: '150' },
	{ prop: 'warehouseAddress', label: 'E站地址', minWidth: '200' },
	{ prop: 'consignee', label: '收货人', minWidth: '150' },
	{ prop: 'consigneeMobile', label: '收货人电话', minWidth: '180' },
	{ prop: 'brand', label: '品牌', minWidth: '120' },
	{ prop: 'devSpecification', label: '设备规格', minWidth: '180' },
	{ prop: 'documentType', label: '申请类型', minWidth: '100' },
	{ prop: 'productionMode', label: '生产方式', minWidth: '100' },
	{ prop: 'paymentMethod', label: '付款方式', minWidth: '100' },
	{ prop: 'createAt', label: '订单日期', minWidth: '180' },
	{ prop: 'actualArrival', label: '到货日期', minWidth: '180' },
	{ prop: 'acceptanceTime', label: '验收日期', minWidth: '180' },
	{ prop: 'manufacturer', label: '厂商', minWidth: '180' },
	{ prop: 'manufacturerCode', label: '厂商编码', minWidth: '180' },
	{ prop: 'regionName', label: '战区', minWidth: '180' },
	{ prop: 'deptName', label: '营业部', minWidth: '180' },
	{ prop: 'costCenterName', label: '成本中心', minWidth: '200' },
	{ prop: 'hasOverdue', label: '是否逾期', minWidth: '100' },
	{ prop: 'impunityName', label: '是否免罚', minWidth: '100' },
	{ prop: 'impunityReason', label: '免罚原因', minWidth: '180' },
	{ prop: 'settlementStateName', label: '结算状态', minWidth: '100' },
	{ prop: 'applicationsNum', label: '采购数量', minWidth: '100' },
	{ prop: 'purchasePrice', label: '采购金额(含税)', minWidth: '150' },
	{ prop: 'taxRate', label: '税率', minWidth: '100' },
	{ prop: 'forfeit', label: '罚款金额', minWidth: '100' },
	{ prop: 'penaltyAmount', label: '免罚金额', minWidth: '100' },
	{ prop: 'forwardAmount', label: '转寄金额', minWidth: '100' },
	{ prop: 'settlementAmount', label: '结算金额(含税)', minWidth: '150' },
	{ prop: 'actions', label: '操作', fix: 'right', minWidth: '240' },
];

const isLine = (x: any) => {
	if (x == null || x == '') {
		return '-';
	} else {
		return x;
	}
};

const selectOrder = (val: any[]) => {
	multipleSelection.value = val
		.filter((item) => item.documentState === 0 || item.documentState === 7 || item.documentState === 9)
		.map((item: any) => ({
			manufacturerCode: item.manufacturerCode,
			orderNum: item.orderNum,
		}));
};

const batch = (type: number) => {
	if (multipleSelection.value.length === 0) {
		ElMessage.error('当前暂无待确认、调整确认、取消确认的采购订单');
		return;
	}
	multipleSelection.value.forEach((item, index) => {
		index === multipleSelection.value.length - 1 ? opt(item, type, true) : opt(item, type, false);
	});
};

const fetchDepartment = async () => {
	const { data: data1 } = await getDepartment();
	departmentList.value = data1;
};
fetchDepartment();

brandList.value.forEach((item) => {
	if (item.brand == searchData.value.brand) {
		modelList.value = item.specifications;
	}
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

const selectApi = async () => {
	loading.value = true;
	const { data } = await getOrder(searchData.value);
	order.value = data.rows;
	total.value = data.total;
	loading.value = false;
};
selectApi();

const selectBtn = async () => {
	searchData.value.pageNum = 1;
	await selectApi();
};

const months: any = computed(() => {
	const startYear = 2024;
	const endYear = new Date().getFullYear() + 1;
	const monthsOptions = [];
	for (let year = startYear; year <= endYear; year++) {
		for (let month = 1; month <= 12; month++) {
			const formattedMonth = `${year}-${month.toString().padStart(2, '0')}`;
			monthsOptions.push({ value: formattedMonth, label: formattedMonth });
		}
	}
	const index = monthsOptions.findIndex((obj) => obj.label === dayjs().format('YYYY-MM'));
	if (index !== -1) {
		monthsOptions.splice(index, 1);
		monthsOptions.unshift({ value: dayjs().format('YYYY-MM'), label: dayjs().format('YYYY-MM') });
	}
	return monthsOptions;
});

const reset = () => {
	searchData.value = new orderPo();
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

const opt = async (row: any, state: number, needRefresh = true) => {
	const { data, success, message } = await factoryOptApi({
		manufacturerCode: row.manufacturerCode,
		state,
		orderNum: row.orderNum,
	});
	if (success && needRefresh) {
		ElMessage.success(message);
		selectBtn();
	}
};

const fetchDq = async () => {
	const { data } = await newDaqulist();
	region.value = data;
};
fetchDq();

const fetchBrand = async () => {
	const { data } = await getbrand();
	brandList.value = data;
};
fetchBrand();

const fetchMap = async () => {
	const { data } = await fetchMapApi();
	data.areaList = data.areaList.map((item: any) => ({ value: item, label: item }));
	data.cityList = data.cityList.map((item: any) => ({ value: item, label: item }));
	map.value = data;
};
fetchMap();

const searchTable = () => {
	if (searchData.value.acceptanceRange && searchData.value.acceptanceRange.length > 1) {
		searchData.value.acceptanceBeginDate = searchData.value.acceptanceRange[0];
		searchData.value.acceptanceEndDate = searchData.value.acceptanceRange[1];
	}
	if (searchData.value.latestArrivalShipRange && searchData.value.latestArrivalShipRange.length > 1) {
		searchData.value.latestArrivalBeginDate = searchData.value.latestArrivalShipRange[0];
		searchData.value.latestArrivalEndDate = searchData.value.latestArrivalShipRange[1];
	}
	selectBtn();
	drawerShow.value = false;
};
</script>

<style scoped lang="scss">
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
