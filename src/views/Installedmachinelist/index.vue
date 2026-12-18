<template>
	<div>
		<div class="flex justify-between page-header">
			<div class="title">装机单</div>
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
					<el-form-item label="战区">
						<el-select
							@change="
								() => {
									if (listQuery.regionIds?.length !== 0) {
										fetchArea();
									} else {
										area = [];
										dept = [];
									}
								}
							"
							collapse-tags
							:max-collapse-tags="1"
							clearable
							multiple
							filterable
							v-model="listQuery.regionIds"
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
									if (listQuery.partitionIds?.length !== 0) {
										fetchDept();
									} else {
										dept = [];
									}
								}
							"
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.partitionIds"
							clearable
							class="w100"
							placeholder="大区"
						>
							<el-option v-for="item in area" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item label="营业部">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.departmentIds"
							clearable
							class="w100"
							placeholder="营业部"
						>
							<el-option v-for="item in dept" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item label="省">
						<el-select filterable multiple v-model="listQuery.provinces" class="w100" clearable placeholder="省">
							<el-option v-for="item in map.provinceList" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="市">
						<el-select-v2 filterable multiple :options="map.cityList" v-model="listQuery.cities" class="w100" clearable placeholder="市">
						</el-select-v2>
					</el-form-item>
					<el-form-item label="区县">
						<el-select-v2 :options="map.areaList" multiple filterable v-model="listQuery.areas" class="w100" clearable placeholder="区">
						</el-select-v2>
					</el-form-item>
					<el-form-item label="设备属性">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.deviceTypes"
							clearable
							class="w100"
							placeholder="设备属性"
						>
							<el-option label="次新机" :value="1" />
							<el-option label="全新机" :value="0" />
						</el-select>
					</el-form-item>
					<el-form-item label="品牌">
						<el-select collapse-tags :max-collapse-tags="1" multiple filterable v-model="listQuery.brands" clearable class="w100" placeholder="品牌">
							<el-option v-for="item in brandAndSpec" :key="item.brand" :label="item.brand" :value="item.brand" />
						</el-select>
					</el-form-item>
					<el-form-item label="设备规格">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.devSpecifications"
							clearable
							class="w100"
							placeholder="设备规格"
						>
							<el-option v-for="item in spec" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="厂商">
						<el-select
							collapse-tags
							:max-collapse-tags="2"
							multiple
							filterable
							v-model="listQuery.manufacturers"
							clearable
							class="w100"
							placeholder="厂商"
						>
							<el-option v-for="item in factories" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="营业部E站编号">
						<el-select-v2
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.virtuallyCodes"
							clearable
							class="w100"
							:options="shopInfo?.virtuallyCodes"
							placeholder="营业部E站编号"
						>
						</el-select-v2>
					</el-form-item>
					<el-form-item label="营业部E站名称">
						<el-select-v2
							collapse-tags
							:max-collapse-tags="1"
							multiple
							:options="shopInfo?.virtuallyNames"
							filterable
							v-model="listQuery.virtuallyNames"
							clearable
							class="w100"
							placeholder="营业部E站名称"
						>
						</el-select-v2>
					</el-form-item>
					<el-form-item label="E站类型">
						<el-select
							collapse-tags
							:max-collapse-tags="2"
							multiple
							filterable
							v-model="listQuery.warehouseTypes"
							clearable
							class="w100"
							placeholder="E站类型"
						>
							<el-option v-for="item in shopInfo?.types" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="E站归属">
						<el-select
							collapse-tags
							:max-collapse-tags="2"
							multiple
							filterable
							v-model="listQuery.belongTos"
							clearable
							class="w100"
							placeholder="E站归属"
						>
							<el-option v-for="item in shopInfo?.belongTos" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="服务商名称">
						<el-select-v2
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.facilitators"
							clearable
							:options="shopInfo?.facilitators"
							class="w100"
							placeholder="服务商名称"
						>
						</el-select-v2>
					</el-form-item>
					<el-form-item label="工单状态">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.orderStates"
							clearable
							class="w100"
							placeholder="工单状态"
						>
							<el-option label="待指派" :value="0" />
							<el-option label="待作业" :value="1" />
							<el-option label="延期确认" :value="3" />
							<el-option label="单据取消(收工)申请" :value="4" />
							<el-option label="单据取消(收工)待确认" :value="5" />
							<el-option label="单据取消(收工)" :value="6" />
							<el-option label="完工结案" :value="7" />
							<el-option label="销案申请" :value="8" />
							<el-option label="销案" :value="9" />
							<el-option label="收工延期待处理" :value="10" />
							<el-option label="完工延期待处理" :value="11" />
							<el-option label="收工延期申请" :value="12" />
							<el-option label="完工延期申请" :value="13" />
						</el-select>
					</el-form-item>
					<el-form-item label="是否逾期">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.hasOverdues"
							clearable
							class="w100"
							placeholder="是否逾期"
						>
							<el-option label="是" :value="1" />
							<el-option label="否" :value="0" />
						</el-select>
					</el-form-item>
					<el-form-item label="结算状态">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.settlementStates"
							clearable
							class="w100"
							placeholder="结算状态"
						>
							<el-option label="未开始" :value="0" />
							<el-option label="待结算" :value="1" />
							<el-option label="结算中" :value="2" />
							<el-option label="已结算" :value="3" />
						</el-select>
					</el-form-item>
					<el-form-item label="需完工时间">
						<el-date-picker
							v-model="listQuery.timeRange"
							value-format="YYYY-MM-DD"
							type="daterange"
							:disabled-date="disableCurrent"
							range-separator="至"
							start-placeholder="开始时间"
							end-placeholder="结束时间"
						/>
					</el-form-item>
          <el-form-item label="实际完工时间">
            <el-date-picker
                v-model="range"
                type="daterange"
                start-placeholder="开始时间"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                range-separator="至"
                end-placeholder="结束时间"
            />
          </el-form-item>
					<el-form-item label="装机单号">
						<el-input :suffix-icon="Search" v-model="listQuery.orderNo" class="w100" placeholder="装机单号" />
					</el-form-item>
					<el-form-item label="设备条码">
						<el-input :suffix-icon="Search" v-model="listQuery.assetCode" class="w100" placeholder="设备条码" />
					</el-form-item>
					<el-form-item label="客户编号">
						<el-input :suffix-icon="Search" v-model="listQuery.shopCode" class="w100" placeholder="客户编号" />
					</el-form-item>
					<el-form-item label="客户名称">
						<el-input :suffix-icon="Search" v-model="listQuery.shopName" class="w100" placeholder="客户名称" />
					</el-form-item>
					<el-form-item label="配送员">
						<el-input :suffix-icon="Search" v-model="listQuery.deliveryUserName" class="w100" placeholder="配送员" />
					</el-form-item>
					<el-form-item label="配送员电话">
						<el-input :suffix-icon="Search" v-model="listQuery.deliveryUserPhone" class="w100" placeholder="配送员电话" />
					</el-form-item>
					<el-form-item label="费用结算单号">
						<el-input :suffix-icon="Search" v-model="listQuery.settlementNo" class="w100" placeholder="费用结算单号" />
					</el-form-item>
					<el-form-item label="E站主账号">
						<el-select-v2
							filterable
							v-model="listQuery.wmId"
							clearable
							class="w100"
							:options="options"
							:remote-method="getOptions"
							:loading="v2loading"
							placeholder="请输入电话或姓名"
							remote
						>
						</el-select-v2>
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
				<el-table-column show-overflow-tooltip fixed prop="orderNo" label="装机单号" width="210" align="center">
					<template #default="scope">
						<span style="color: blue" class="underline cursor-pointer">
							{{ scope.row.orderNo }}
						</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="status" label="工单状态" min-width="150" align="center">
					<template #default="scope">{{ formatOrderStatus(scope.row.status) }}</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="assetCode" label="设备条码" min-width="170" align="center" />
				<el-table-column show-overflow-tooltip prop="deviceAttribute" label="设备属性" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center" />
				<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" min-width="80" align="center" />
				<el-table-column show-overflow-tooltip prop="shopCode" label="客户编号" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="shopName" label="客户名称" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="province" label="省" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="city" label="城市" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="district" label="区/县" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="shopAddress" label="客户地址" min-width="260" align="center" />
				<el-table-column show-overflow-tooltip prop="lon" label="经度" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="lat" label="纬度" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="signUserName" label="签约人" min-width="100" align="center" />
				<el-table-column show-overflow-tooltip prop="signUserPhone" label="签约人电话" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="applicationUserName" label="业务" min-width="100" align="center" />
				<el-table-column show-overflow-tooltip prop="applicationUserPhone" label="业务电话" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="officeUserName" label="所长" min-width="100" align="center" />
				<el-table-column show-overflow-tooltip prop="officeUserPhone" label="所长电话" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="warehouseUserName" label="仓管" min-width="100" align="center" />
				<el-table-column show-overflow-tooltip prop="warehouseUserPhone" label="仓管电话" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="deliveryUserName" label="配送员" min-width="100" align="center" />
				<el-table-column show-overflow-tooltip prop="deliveryUserPhone" label="配送员电话" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" min-width="180" align="center" />
				<el-table-column show-overflow-tooltip prop="virtuallyName" label="营业部E站名称" min-width="180" align="center" />
				<el-table-column show-overflow-tooltip prop="warehouseType" label="E站类型" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="belongTo" label="E站归属" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="serviceProviderName" label="服务商名称" min-width="180" align="center" />
				<el-table-column show-overflow-tooltip prop="applyTime" label="投放申请时间" min-width="170" align="center" />
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="170" align="center" />
				<el-table-column show-overflow-tooltip prop="assignTime" label="指派时间" min-width="180" align="center" />
				<el-table-column show-overflow-tooltip prop="workTime" label="作业时间" min-width="170" align="center" />
				<el-table-column show-overflow-tooltip prop="needFinishTime" label="需完工时间" min-width="180" align="center" />
				<el-table-column show-overflow-tooltip prop="finishTime" label="实际完工时间" min-width="180" align="center" />
				<el-table-column show-overflow-tooltip prop="workDuration" label="作业时长（h）" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="deliveryFee" label="配送费" min-width="100" align="center" />
				<el-table-column show-overflow-tooltip prop="hasOverdue" label="是否逾期" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="forfeit" label="逾期扣款" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="settlementState" label="结算状态" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="settlementNo" label="费用结算单号" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="shouldPayFee" label="结算费用" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="areaDeptName" label="战区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="partitionDeptName" label="大区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="officeDeptName" label="营业所" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="type" label="工单类型" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="applyNo" label="申请单号" min-width="210" align="center" />
				<el-table-column show-overflow-tooltip prop="installRemark" label="装机备注" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="doorPhotoUrl" label="门头照片" min-width="120" align="center">
					<template #default="scope">
						<el-popover :width="450">
							<template #reference>
								<img :src="scope.row.doorPhotoUrl" alt="" class="w-100px h-100px cursor-pointer" />
							</template>
							<img :src="scope.row.doorPhotoUrl" alt="" class="cursor-pointer object-cover w-full" />
						</el-popover>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="installPhotoUrl" label="拆包前照片" min-width="130" align="center">
					<template #default="scope">
						<el-popover :width="450">
							<template #reference>
								<img :src="scope.row.installPhotoUrl" alt="" class="w-100px h-100px cursor-pointer" />
							</template>
							<img :src="scope.row.installPhotoUrl" alt="" class="cursor-pointer object-cover w-full" />
						</el-popover>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="reviewPhotoUrl" label="拆包后照片" min-width="130" align="center">
					<template #default="scope">
						<el-popover :width="450">
							<template #reference>
								<img :src="scope.row.reviewPhotoUrl" alt="" class="w-100px h-100px cursor-pointer" />
							</template>
							<img :src="scope.row.reviewPhotoUrl" alt="" class="cursor-pointer object-cover w-full" />
						</el-popover>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="environmentalPhotoUrl" label="环境照片" min-width="130" align="center">
					<template #default="scope">
						<el-popover :width="450">
							<template #reference>
								<img :src="scope.row.environmentalPhotoUrl" alt="" class="w-100px h-100px cursor-pointer" />
							</template>
							<img :src="scope.row.environmentalPhotoUrl" alt="" class="cursor-pointer object-cover w-full" />
						</el-popover>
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
			name="AMS装机单.xls"
			:query="listQuery"
			:exportFuc="InstalledmachinelistExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="装机单">
import { Installedmachinelist, InstalledmachinelistExport, changshang, pinpai, fetchCascader, fetchEshopInfoApi } from '/@/api/cgsq';
import { Search } from '@element-plus/icons-vue';
import { fetchMapApi } from '/@/api/equipment_procurement';
import { getWarehouseAdminList } from '/@/api/WareHouse';

const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 7 * 24 * 60 * 60 * 1000;
};

class Initialization {
	pageNum?: string | number = 1;
	pageSize?: string | number = 20;
	regionIds?: string[] | number[] = [];
	partitionIds?: string[] | number[] = [];
	departmentIds?: string[] | number[] = [];
	provinces?: string[] | number[] = [];
	cities?: string[] | number[] = [];
	areas?: string[] | number[] = [];
	deviceTypes?: string[] | number[] = [];
	brands?: string[] | number[] = [];
	devSpecifications?: string[] | number[] = [];
	manufacturers?: string[] | number[] = [];
	virtuallyCodes?: string[] | number[] = [];
	virtuallyNames?: string[] | number[] = [];
	warehouseTypes?: string[] | number[] = [];
	belongTos?: string[] | number[] = [];
	facilitators?: string[] | number[] = [];
	orderStates?: string[] | number[] = [];
	hasOverdues?: string[] | number[] = [];
	settlementStates?: string[] | number[] = [];
	beginDate?: string | number = '';
	endDate?: string | number = '';
	timeRange?: string[] = [];
	orderNo?: string | number = '';
	assetCode?: string | number = '';
	shopCode?: string | number = '';
	shopName?: string | number = '';
	deliveryUserName?: string | number = '';
	deliveryUserPhone?: string | number = '';
	settlementNo?: string | number = '';
	wmId: string | null = null;
  actualFinishTimeStart: string | null = null;
  actualFinishTimeEnd: string | null = null;
}

const listQuery = ref(new Initialization());
const drawerShow = ref(false);
const loading = ref(false);
const route = useRoute();
const tableData = ref([]);
const region = ref<any>([]);
const total = ref<number>(0);
const area = ref<any>([]);
const dept = ref<any>([]);
const brandAndSpec = ref<any>([]);
const factories = ref<any>([]);
const shopInfo = ref<any>({});
const map = ref<any>({});
const range=ref([])

const orderStatusNames: Record<number, string> = {
	10: '收工延期待处理',
	11: '完工延期待处理',
	12: '收工延期申请',
	13: '完工延期申请',
};

const formatOrderStatus = (value: string | number | null | undefined) => {
	if (value === null || value === undefined || value === '') return '--';
	return orderStatusNames[Number(value)] ?? value;
};

const fetchBrandAndSpec = async () => {
	const { data } = await pinpai();
	brandAndSpec.value = data;
};
fetchBrandAndSpec();

const fetchMap = async () => {
	const { data } = await fetchMapApi();
	data.areaList = data.areaList.map((item: any) => ({ value: item, label: item }));
	data.cityList = data.cityList.map((item: any) => ({ value: item, label: item }));
	map.value = data;
};
fetchMap();

const fetchEshopInfo = async () => {
	const { data } = await fetchEshopInfoApi();
	const outputObject = {};
	for (const key in data) {
		if (data.hasOwnProperty(key)) {
			outputObject[key] = data[key].map((item: any) => ({ label: item, value: item }));
		}
	}
	shopInfo.value = outputObject;
	console.log(shopInfo.value);
};
fetchEshopInfo();

const fetchRegion = async () => {
	const { data } = await fetchCascader([2]);
	region.value = data;
};
fetchRegion();

const fetchFactories = async () => {
	const { data } = await changshang();
	factories.value = data;
};
fetchFactories();

const fetchArea = async () => {
	const { data } = await fetchCascader(listQuery.value.regionIds);
	area.value = data;
};

const fetchDept = async () => {
	const { data } = await fetchCascader(listQuery.value.partitionIds);
	dept.value = data;
};

const spec = computed(() => {
	return [
		...new Set(
			brandAndSpec.value
				.filter((item: { brand: any }) => listQuery.value.brands!.includes(item.brand))
				.flatMap((item: { specifications: any }) => item.specifications)
		),
	];
});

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
  range.value=[]
	fetchList();
};

const showExport = ref<boolean>(false);

//   查询入库单列表
const fetchList = async () => {
	loading.value = true;
	if (listQuery.value.timeRange?.length !== 0) {
		listQuery.value.beginDate = listQuery.value.timeRange![0];
		listQuery.value.endDate = listQuery.value.timeRange![1];
	}
  if(range.value.length>0){
    listQuery.value.actualFinishTimeStart=range.value[0]
    listQuery.value.actualFinishTimeEnd=range.value[1]
  }
	const data = await Installedmachinelist(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
	drawerShow.value = false;
};

watch(
	() => route,
	() => {
		if (route.query.orderNo) {
			listQuery.value.orderNo = route.query.orderNo as string;
		}
		if (route.query.settlementNo) {
			listQuery.value.settlementNo = route.query.settlementNo as string;
		}
		// if (route.query.orderNo) {
		// 	listQuery.value.orderNo = route.query.orderNo as string;
		// }
	},
	{
		immediate: true,
	}
);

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
  if(listQuery.value.actualFinishTimeStart){
    nonEmptyCount--
  }
	return nonEmptyCount;
});

// fetchList();
const options = ref([]);
const localOptions = ref([]);
const v2loading = ref(false);
onMounted(() => {
	getOptions(listQuery.value.wmId);
});
const getOptions = (searchKey: string | null) => {
	console.log(23);
	v2loading.value = true;
	getWarehouseAdminList(searchKey).then((res) => {
		if (res.success) {
			options.value = res.data.map((i) => {
				return { label: i.name, value: i.id };
			});
			localOptions.value = [...options.value];
		}
		v2loading.value = false;
	});
};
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

<!-- 
    入库单：Inboundlist
    退机单：Returnorder
    出库单：Outboundorder
    装机单：Installedmachinelist
 -->
