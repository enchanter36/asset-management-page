<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">退机申请</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<el-input style="max-width: 400px" class="input-with-select" v-model="inp" clearable>
						<template #prepend>
							<el-select v-model="selectType" placeholder="搜索类型" class="prepend-select">
								<el-option label="退机申请单号" value="serialNumber" />
								<el-option label="设备条码" value="assetCode" />
								<el-option label="客户编码" value="customerCode" />
								<el-option label="押金收据号" value="depositNumber" />
								<el-option label="客户名称" value="customerName" />
								<el-option label="申请人" value="applyName" />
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
						<el-form-item label="单据状态">
							<el-select v-model="searchData.status" clearable placeholder="单据状态">
								<el-option v-for="item in returnRequestStatusEnum.enumOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="营业部E站编号">
							<el-input v-model="searchData.warehouseVirtuallyCode" class="w100" placeholder="营业部E站编号" clearable />
						</el-form-item>
						<el-form-item label="营业部E站名称">
							<el-input v-model="searchData.warehouseVirtuallyName" class="w100" placeholder="营业部E站名称" clearable />
						</el-form-item>
						<el-form-item label="组织">
							<el-cascader :options="options" :props="props" :show-all-levels="false" v-model="orgId" filterable clearable />
						</el-form-item>
						<el-form-item label="厂商">
							<el-select v-model="searchData.manufacturerName" clearable placeholder="厂商">
								<el-option v-for="item in manufacturerOptions" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="品牌">
							<el-select v-model="searchData.brand" clearable placeholder="品牌">
								<el-option v-for="item in brandOptions" :key="item.brand" :label="item.brand" :value="item.brand" />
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
			>
				<el-table-column show-overflow-tooltip prop="serialNumber" label="退机申请单号" min-width="220" align="center">
					<template #default="{ row }">
						<div class="link" @click="toDetail(row)">{{ row.serialNumber }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="status" label="单据状态" min-width="160" align="center">
					<template #default="{ row }">
						<div>{{ returnRequestStatusEnum.Status[row.status] }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="sourceType" label="申请来源" min-width="140" align="center">
					<template #default="{ row }">
						<div v-if="row.sourceType == 0">今麦郎-店主版</div>
						<div v-else-if="row.sourceType == 1">今麦郎-管理版</div>
						<div v-else-if="row.sourceType == 2">勤策</div>
						<div v-else-if="row.sourceType == 3">网点通</div>
					</template>
				</el-table-column>
				<!--        <el-table-column
				show-overflow-tooltip prop="depositType" label="退押状态" min-width="100" align="center">-->
				<!--          <template #default="{row}">-->
				<!--            <span v-if="row.depositType==0">全押</span>-->
				<!--            <span v-else-if="row.depositType==1">减押</span>-->
				<!--            <span v-else-if="row.depositType==2">免减押</span>-->
				<!--          </template>-->
				<!--        </el-table-column>-->
				<el-table-column show-overflow-tooltip prop="reason" label="退机原因" min-width="140" align="center">
					<template #default="{ row }">
						<div>{{ returnRequestReasonEnum.Status[row.reason] }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="manufacturerName" label="厂商" min-width="100" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceBrand" label="品牌" min-width="100" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceModel" label="设备规格" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceType" label="设备属性" min-width="120" align="center">
					<template #default="{ row }">
						{{ row.deviceType == 0 ? '全新机' : row.deviceType == 1 ? '次新机' : '—' }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" min-width="180" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseVirtuallyCode" label="营业部E站编号" min-width="170" align="center" />
				<el-table-column show-overflow-tooltip prop="warehouseVirtuallyName" label="营业部E站名称" min-width="170" align="center" />
				<el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="applyName" label="申请人" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="applyTime" label="申请时间" min-width="220" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="customerCode" label="客户编码" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="customerName" label="客户名称" min-width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="customerAddress" label="客户地址" min-width="230" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="contractName" label="签约人" min-width="100" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="contractPhone" label="签约人电话" min-width="200" align="center"></el-table-column>
				<!--        <el-table-column
				show-overflow-tooltip prop="cardNumberName" label="退押账户姓名" min-width="150" align="center" ></el-table-column>-->
				<!--        <el-table-column
				show-overflow-tooltip prop="cardNumber" label="退押账号" min-width="120" align="center" ></el-table-column>-->
				<el-table-column show-overflow-tooltip prop="depositAmount" label="押金金额" min-width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="depositNumber" label="押金收据号" min-width="150" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip label="退押金额" min-width="130" align="center">
					<template #default="{ row }">
						<div>{{ row.depositType == 0 ? row.depositAmount : row.depositType == 2 ? 0 : '' }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositType" label="是否全额退押" min-width="150" align="center">
					<template #default="{ row }">
						<div v-if="row.depositType == 0">是</div>
						<div v-else-if="row.depositType == 2">否</div>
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
						<button type="button" class="btn-prev" @click="selectBtn">
							<span>首页</span>
						</button>
					</el-pagination>
				</div>
			</div>
		</PageMain>

		<ExportModal
			v-if="showExport"
			:name="exportName"
			:query="query"
			:exportFuc="applyExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
	</div>
</template>

<script setup lang="ts" name="退机申请">
import AdvertisingPo from '/@/views/AdvertisingApplication/bo/AdvertisingPo';
import { applyExport, returnFetchDetailList } from '/@/api/relocation';
import { getbrand, getManufacturer } from '/@/api/equipment_procurement';
import { useRouter } from 'vue-router';
import ReturnRequestStatusEnum from '/@/dictionaries/ReturnRequestStatusEnum';
import ReturnRequestReasonEnum from '/@/dictionaries/ReturnRequestReasonEnum';
import { Search } from '@element-plus/icons-vue';
import { CascaderProps } from 'element-plus';
import { configControllerGetDeptTree } from '/@/api/common';

const drawerShow = ref(false);
const selectType = ref<string | null>(null);
const badges = computed(() => {
	let count = 0;
	if (searchData.value.status) count++;
	if (searchData.value.manufacturerName) count++;
	if (searchData.value.brand) count++;
	if (searchData.value.warehouseVirtuallyCode) count++;
	if (searchData.value.warehouseVirtuallyName) count++;
	if (orgId.value && orgId.value.length !== 0) count++;
	return count ? count : '';
});
const router = useRouter();
const inp = ref(null);
const tableData = ref([]);
const orgId = ref<Array<number>>([]);
const options = ref<any>([]);
//厂商
const manufacturerOptions = ref([]);
//品牌
const brandOptions = ref<any>([]);
const searchData = ref<AdvertisingPo | any>(new AdvertisingPo());
const showExport = ref<boolean>(false);
const total = ref<number>(0);
const exportName = ref<string>('');
const query = ref<any>();
const returnRequestStatusEnum = ReturnRequestStatusEnum;
const returnRequestReasonEnum = ReturnRequestReasonEnum;
const props: CascaderProps = {
	checkStrictly: true,
	children: 'childrenVos',
	label: 'deptName',
	value: 'id',
};

onMounted(async () => {
	selectBtn();
	getManufacturers();
	const { data } = await getbrand();
	brandOptions.value = data;
	configControllerGetDeptTree().then((res) => {
		if (res.data) {
			options.value = res.data;
		}
	});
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

const selectApi = async () => {
	searchData.value = Object.assign(searchData.value, {
		serialNumber: '',
		assetCode: '',
		customerCode: '',
		customerName: '',
		applyName: '',
		depositNumber: '',
	});
	if (orgId.value && orgId.value.length > 0) {
		searchData.value.deptId = orgId.value[orgId.value.length - 1];
	} else {
		searchData.value.deptId = null;
	}
	if (searchData.value.deptId) searchData.value.level = findLevelByValue(options.value, searchData.value.deptId);
	if (selectType.value) searchData.value[selectType.value] = inp.value;
	const query = queryConstructor(searchData.value);

	const { data } = await returnFetchDetailList(query);
	tableData.value = data.records;
	total.value = data.total;
	console.log(total.value);
};
const queryConstructor = (x: AdvertisingPo) => {
	const query: any = {};
	const keys = Object.keys(x);
	const values = Object.values(x);
	for (let i = 0; i < keys.length; i++) {
		if (determine(values[i])) {
			query[keys[i]] = values[i];
		}
	}
	return query;
};
const determine = (x: any) => {
	if (x != null && x != '') {
		return true;
	} else {
		return false;
	}
};
const selectBtn = () => {
	searchData.value.pageNum = 1;
	selectApi();
	drawerShow.value = false;
};
const reset = () => {
	searchData.value = new AdvertisingPo();
	console.log(searchData.value);
	orgId.value = [];
	searchData.value.level = '';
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
const clickExport = () => {
	query.value = queryConstructor(searchData.value);
	delete query.value.pageNum;
	delete query.value.pageSize;
	exportName.value = '今麦郎' + new Date().getFullYear() + '退机申请.xls';
	showExport.value = true;
};
const getManufacturers = async () => {
	const { data } = await getManufacturer();
	manufacturerOptions.value = data;
};
const toDetail = (row: any) => {
	localStorage.setItem('returnItem', JSON.stringify(row));
	router.push({
		path: '/Relocation/return-request-detail',
	});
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
	width: 200px;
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
