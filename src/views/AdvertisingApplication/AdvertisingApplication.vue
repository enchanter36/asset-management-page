<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">投放申请</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<el-input style="max-width: 400px" class="input-with-select" v-model="inp" clearable>
						<template #prepend>
							<el-select placeholder="搜索类型" v-model="selectType" class="prepend-select">
								<el-option label="投放申请单号" value="serialNumber" />
								<el-option label="设备条码" value="assetCode" />
								<el-option label="客户编码" value="customerCode" />
								<el-option label="门店" value="customerName" />
								<el-option label="业代" value="applyName" />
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
								<el-option v-for="item in adverDocumentStatusEnum.enumOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="组织">
							<el-cascader :props="props" class="w100" :show-all-levels="false" v-model="orgId" clearable @change="orgChange" />
						</el-form-item>

						<!--        <el-select v-model="searchData.manufacturerName" class="m-1 select-width" clearable placeholder="厂商">-->
						<!--          <el-option-->
						<!--              v-for="item in manufacturerOptions"-->
						<!--              :key="item"-->
						<!--              :label="item"-->
						<!--              :value="item"-->
						<!--          />-->
						<!--        </el-select>-->
						<el-form-item label="品牌">
							<el-select v-model="searchData.brand" clearable placeholder="品牌" @change="brandChange">
								<el-option v-for="item in brandOptions" :key="item.brand" :label="item.brand" :value="item.brand" />
							</el-select>
						</el-form-item>
						<el-form-item label="型号" v-if="searchData.brand">
							<el-select v-model="searchData.deviceModel" clearable placeholder="型号">
								<el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="收押模式">
							<el-select v-model="searchData.depositType" clearable placeholder="收押模式">
								<el-option label="全押" :value="0" />
								<el-option label="免减押" :value="2" />
							</el-select>
						</el-form-item>
						<el-form-item label="投放模式">
							<el-select v-model="searchData.modeType" clearable placeholder="投放模式">
								<el-option label="A-免费借用" :value="0" />
								<el-option label="B-先租后送" :value="1" />
								<el-option label="Z-内部借用" :value="2" />
							</el-select>
						</el-form-item>
						<el-form-item label="到店时间">
							<el-date-picker
								v-model="ApplyTime"
								type="datetimerange"
								start-placeholder="开始时间"
								format="YYYY-MM-DD  HH:mm:ss"
								value-format="YYYY-MM-DD  HH:mm:ss"
								range-separator="至"
								end-placeholder="结束时间"
								:default-time="defaultTime"
							/>
							<!-- <el-date-picker
								v-model="ApplyTime"
								value-format="YYYY-MM-DD  HH:mm:ss"
								type="datetimerange"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/> -->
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
				v-loading="loading"
				style="width: 100%; overflow-x: auto; text-align: center"
				max-height="73vh"
			>
				<el-table-column show-overflow-tooltip prop="serialNumber" label="投放申请单号" min-width="220" align="center">
					<template #default="{ row }">
						<div class="link" @click="toDetail(row)">{{ row.serialNumber }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="status" label="单据状态" min-width="160" align="center">
					<template #default="{ row }">
						<div>{{ adverDocumentStatusEnum.Status[row.status] }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="" label="申请来源" min-width="120" align="center">
					<template #default="{ row }">
						<div v-if="row.sourceType == 0">今麦郎-管理版</div>
						<div v-else-if="row.sourceType == 1">勤策</div>
						<div v-else-if="row.sourceType == 2">网点通</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositType" label="收押模式" min-width="120" align="center">
					<template #default="{ row }">
						<span v-if="row.depositType == 0">全押</span>
						<span v-else-if="row.depositType == 1">减押</span>
						<span v-else-if="row.depositType == 2">免减押</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="modeType" label="投放模式" min-width="140" align="center">
					<template #default="{ row }">
						<span v-if="row.modeType == 0">A-免费借用</span>
						<span v-else-if="row.modeType == 1">B-先租后送</span>
						<span v-else-if="row.modeType == 2">Z-内部借用</span>
					</template>
				</el-table-column>
				<!--      <el-table-column
				show-overflow-tooltip prop="manufacturerName" label="厂商" min-width="100" align="center"></el-table-column>-->
				<el-table-column show-overflow-tooltip prop="deviceBrand" label="品牌" min-width="100" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceModel" label="设备规格" min-width="160" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceType" label="设备属性" min-width="120" align="center">
					<template #default="{ row }">
						{{ row.deviceType == 0 ? '全新机' : row.deviceType == 1 ? '次新机' : '—' }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" min-width="180" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="officeName" label="营业所" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="province" label="省" min-width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="city" label="市" min-width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="district" label="区" min-width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="applyName" label="申请人" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="applyAccount" label="申请人账号" min-width="160" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="申请时间" min-width="210" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="approveTime" label="审批时间" min-width="210" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="customerCode" label="客户编码" min-width="150" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="customerName" label="客户名称" min-width="150" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="customerAddress" label="客户地址" min-width="170" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="contractName" label="签约人" min-width="130" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="contractPhone" label="签约人电话" min-width="200" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="signTime" label="签约时间" min-width="210" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="lon" label="经度" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="lat" label="纬度" min-width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="depositAmount" label="押金金额" min-width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseVirtuallyCode" label="仓库编号" min-width="200" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseVirtuallyName" label="仓库名称" min-width="200" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="depositTime" label="押金缴纳时间" min-width="210" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="deliveryTime" label="派单时间" min-width="210" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="finishTime" label="到店时间" min-width="210" align="center"></el-table-column>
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
			:exportFuc="exportAdvertising"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
	</div>
</template>

<script setup lang="ts" name="投放申请">
import AdvertisingPo from '/@/views/AdvertisingApplication/bo/AdvertisingPo';
import { exportAdvertising, fetchDetailList, getDeptList } from '/@/api/relocation';
import AdverDocumentStatusEnum from '/@/dictionaries/AdverDocumentStatusEnum';
import { getbrand, getManufacturer } from '/@/api/equipment_procurement';
import { useRouter, useRoute } from 'vue-router';
import BrandItem from '/@/views/PurchaseOrder/bo/BrandItem';
import { CascaderProps } from 'element-plus';
import { Search } from '@element-plus/icons-vue';

const drawerShow = ref(false);
const ApplyTime = ref(null); // 创建时间
const defaultTime: [Date, Date] = [
  new Date(2000, 1, 1, 0, 0, 0),
  new Date(2000, 2, 1, 23, 59, 59),
] // '12:00:00', '08:00:00'
const router = useRouter();
const route = useRoute();
const badges = computed(() => {
	let count = 0;
	if (searchData.value.status) count++;
	if (orgId.value && orgId.value.length > 0) count++;
	if (searchData.value.brand) count++;
	if (searchData.value.deviceModel) count++;
	if (searchData.value.depositType || searchData.value.depositType === 0) count++;
	if (searchData.value.modeType || searchData.value.modeType === 0) count++;
	if (ApplyTime.value) count++;
	return count ? count : '';
});
const selectType = ref<string | null>('serialNumber');
const inp = ref<any>(null);
const loading = ref(false,)
//字典
const adverDocumentStatusEnum = AdverDocumentStatusEnum;
const tableData = ref([]);
//厂商
const manufacturerOptions = ref([]);
//品牌
const brandOptions = ref<Array<any>>([]);
//型号
const modelList = ref<Array<string>>([]);
const searchData = ref<AdvertisingPo | any>(new AdvertisingPo());
const showExport = ref<boolean>(false);
const total = ref<number>(0);
const exportName = ref<string>('');
const query = ref<any>();
const userInfo = ref<any>({});
const orgId = ref<Array<number>>([]);
const props: CascaderProps = {
	lazy: true,
	checkStrictly: true,
	label: 'label',
	value: 'value',
	lazyLoad(node, resolve) {
		const { level, data } = node;

		console.log('node', node);
		let id: any = null;
		if (level == 0) {
			if (userInfo.value.deptLevel == 1 || userInfo.value.deptLevel == 2) {
				getDeptList(null).then((res) => {
					resolve(
						res.data.map((item: any) => {
							return {
								label: item.deptName,
								value: item.id,
							};
						})
					);
				});
			} else {
				resolve([{ label: userInfo.value.deptName, value: userInfo.value.deptId }]);
			}
		} else {
			id = data?.value;
			getDeptList(id).then((res) => {
				resolve(
					res.data.map((item: any) => {
						return {
							label: item.deptName,
							value: item.id,
						};
					})
				);
			});
		}
	},
};
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};
onBeforeMount(async () => {
	userInfo.value = JSON.parse(localStorage.getItem('system-management-page:userInfo'));
	console.log(userInfo.value, 'user');
	searchData.value.level = userInfo.value.deptLevel;
});
onMounted(async () => {
	inp.value = route.query.serialNumber;
	// selectBtn();
	getManufacturers();
	const { data } = await getbrand();
	brandOptions.value = data;
	brandOptions.value.forEach((item) => {
		if (item.brand == searchData.value.brand) {
			modelList.value = item.specifications;
		}
	});
});
const selectApi = async () => {
	loading.value = true
	const arr = [[3, 4, 5, 6], [3, 4, 5, 6], [3, 4, 5, 6], [4, 5, 6], [5, 6], [6]];
	if (orgId.value && orgId.value.length > 0) {
		searchData.value.deptId = orgId.value[orgId.value.length - 1];
		searchData.value.level = arr[userInfo.value.deptLevel - 1][orgId.value.length - 1];
	} else {
		searchData.value.deptId = null;
	}
	searchData.value = Object.assign(searchData.value, {
		serialNumber: '',
		assetCode: '',
		customerCode: '',
		customerName: '',
		applyName: '',
	});
	if (selectType.value) searchData.value[selectType.value] = inp.value;
	const { data } = await fetchDetailList(searchData.value);
	tableData.value = data.records;
	total.value = data.total;
	loading.value = false
	console.log(total.value);
};
const selectBtn = () => {
	searchData.value.pageNum = 1;
	selectApi();
	searchData.value.finishTimeStart = ApplyTime.value ? ApplyTime.value[0] : null
	searchData.value.finishTimeEnd = ApplyTime.value ? ApplyTime.value[1] : null
	drawerShow.value = false;
};
const reset = () => {
	searchData.value = new AdvertisingPo();
	ApplyTime.value = null
	
	searchData.value.level = userInfo.value.deptLevel;
	orgId.value = [];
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
	const arr = [[3, 4, 5, 6], [3, 4, 5, 6], [3, 4, 5, 6], [4, 5, 6], [5, 6], [6]];

	query.value = searchData.value;
	delete query.value.pageNum;
	delete query.value.pageSize;

	if (orgId.value && orgId.value.length > 0) {
		query.value.deptId = orgId.value[orgId.value.length - 1];
		query.value.level = arr[userInfo.value.deptLevel - 1][orgId.value.length - 1];
	} else {
		query.value.deptId = null;
	}
	exportName.value = '今麦郎' + new Date().getFullYear() + '投放申请.xls';
	showExport.value = true;
};

const getManufacturers = async () => {
	const { data } = await getManufacturer();
	manufacturerOptions.value = data;
};
const toDetail = (row: any) => {
	localStorage.setItem('advertisingItem', JSON.stringify(row));
	router.push({
		path: '/Relocation/advertising-detail',
	});
};
const brandChange = (e: any) => {
	console.log(e);
	const arr = brandOptions.value.filter((x: BrandItem) => {
		return x.brand == e;
	});
	if (arr.length > 0) {
		modelList.value = arr[0].specifications;
	}
	searchData.value.deviceModel = null;
};
const orgChange = (e: any) => {
	console.log('org', e);
};
</script>

<style scoped lang="scss">

:deep(.el-drawer.rtl) {
	height: calc(100% - 180px) !important;
	top: 180px !important;
	width: 22% !important;
}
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
	width: 220px;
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
