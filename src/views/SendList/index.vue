<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">派单列表</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="20">
					<!-- <el-input
						v-model="assetCode"
						:placeholder="'请输入设备条码'"
						class="input-with-select"
                        clearable
						>
						<template #prepend>
							<el-select v-model="selectType" placeholder="搜索类型" class="prepend-select">
							<el-option label="设备条码" value="1" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="clickSearch()"/>
						</template>
					</el-input> -->
				</el-col>
				<el-col :span="4" align="right">
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="clickDrawerShow()">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
				<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
					<div class="drawer-body">
						<el-form class="form-box" label-position="top" label-width="auto">
							<el-form-item v-if="organization2Show" label="选择战区">
								<el-select v-model="regionId" clearable placeholder="选择战区" filterable @change="organization2Change">
									<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization3Show" label="选择大区">
								<el-select v-model="partitionId" clearable placeholder="选择大区" filterable @change="organization3Change">
									<el-option v-for="item in organization3Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization4Show" label="选择营业部">
								<el-select v-model="departmentId" clearable placeholder="选择营业部" filterable @change="organization4Change">
									<el-option v-for="item in organization4Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<!-- <el-form-item v-if="organization5Show" label="选择营业所">
                                <el-select  v-model="organization5" clearable placeholder="选择营业所" @change="organization5Change">
                                    <el-option
                                        v-for="item in organization5Options"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                    />
                                </el-select>
							</el-form-item> -->
							<el-form-item label="设备属性">
								<el-select v-model="deviceType" clearable placeholder="设备属性">
									<el-option v-for="item in deviceTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="品牌">
								<el-select v-model="brand" clearable placeholder="品牌" >
									<el-option v-for="item in brandOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="设备规格">
								<el-select v-model="devSpecification" clearable placeholder="设备规格">
									<el-option v-for="item in devSpecificationOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="省/市/区县">
								<el-cascader
									:props="props"
									ref="ssqcascader"
									:options="ssqOptions"
									:show-all-levels="false"
									filterable
									v-model="areaCode"
									clearable
									@change="changeSsqOptions"
								/>
							</el-form-item>
							<el-form-item label="客户编码">
								<el-select v-model="shopCode" clearable placeholder="客户编码" filterable>
									<el-option v-for="item in shopCodeOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="客户名称">
								<el-select v-model="shopName" clearable placeholder="客户名称" filterable>
									<!-- <template #header>
                                        <el-input
                                            v-model="assetCode"
                                            :placeholder="'请输入客户名称'"
                                            class="input-with-select"
                                            clearable
                                            >
                                            <template #append>
                                                <el-button class="input-search" :icon="Search" @click="clickSearch()"/>
                                            </template>
                                        </el-input>
                                    </template> -->

									<el-option v-for="item in shopNameOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="营业部E站名称">
								<el-select v-model="warehouseName" clearable placeholder="营业部E站名称" filterable>
									<el-option v-for="item in warehouseNameOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="营业部E站编码">
								<el-select v-model="warehouseCode" clearable placeholder="营业部E站编码" filterable>
									<el-option v-for="item in warehouseCodeOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="E站类型">
								<el-select v-model="type" clearable placeholder="E站类型" filterable>
									<el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="归属">
								<el-select v-model="belongTo" clearable placeholder="归属" filterable>
									<el-option v-for="item in belongToOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="服务商">
								<el-select v-model="wmName" clearable placeholder="服务商" filterable>
									<el-option v-for="item in wmNameOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="投放申请单号">
								<el-select v-model="serialNumber" clearable placeholder="投放申请单号" filterable>
									<el-option v-for="item in serialNumberOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
						</el-form>
						<div class="drawer-footer">
							<el-button type="primary" @click="clickSearch()">查询</el-button>
							<el-button type="info" @click="clickResetButton('重置')">重置</el-button>
						</div>
					</div>
				</el-drawer>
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
				max-height="calc(100vh - 320px)"
			>
				<el-table-column show-overflow-tooltip type="index" :index="fetchIndex" label="派单置顶" min-width="120" align="center">
					<template #default="scope">
						<SvgIcon v-if="scope.row.sort === 0" :name="'paidanzhiding'" type="svg" class="pan-dan-zhi-ding" @click="clickSort(scope.row)" />
						<div v-if="scope.row.sort > 0">
							<text class="zhiding">置顶</text>
						</div>
						<div v-if="scope.row.sort > 0" @click="clickPutInApplyOrderCancelTop(scope.row)">
							<el-button type="info" text>取消置顶</el-button>
						</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseName" label="营业部E站名称" width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.warehouseName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseCode" label="营业部E站编码" min-width="210" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.warehouseCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceType" label="设备属性" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deviceType == 0 ? '全新机' : scope.row.deviceType == 1 ? '次新机' : '' }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceBrand" label="品牌" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceBrand == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deviceBrand }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceModel" label="型号" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceModel == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deviceModel }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="customerCode" label="客户编码" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.customerCode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.customerCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="customerName" label="客户名称" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.customerName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.customerName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyDate" label="预约日期" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyDate == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.applyDate }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="modeType" label="投放模式" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.modeType == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.modeType == 0 ? 'A-免费借用' : scope.row.modeType == 1 ? 'B-先租后送' : scope.row.modeType == 2 ? '' : 'Z-内部借用' }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositType" label="收押模式" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.depositType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.depositType == 0 ? '全押' : scope.row.depositType == 2 ? '免减押' : '' }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositAmount" label="押金金额" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.depositAmount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.depositAmount }}
					</template>
				</el-table-column>
				<!-- <el-table-column
				show-overflow-tooltip prop="rebate_amount" label="货补金额" min-width="100" align="center">
                    <template #default="scope">
                        <el-divider
                            v-if="
                                scope.row.rebate_amount ==
                                    undefined
                            " style="
                                width: 20%;
                                margin-left: 40%;
"
                        />
                        
                        {{ scope.row.rebate_amount }}
                    </template>
                </el-table-column> -->
				<el-table-column show-overflow-tooltip prop="type" label="E站类型" min-width="120px" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.type == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.type }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="belongTo" label="归属" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.belongTo == undefined || scope.row.belongTo == ''" style="width: 20%; margin-left: 40%" />

						{{ scope.row.belongTo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="wmName" label="服务商" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.wmName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.wmName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="serialNumber" label="投放申请单号" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.serialNumber == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.serialNumber }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="address" label="门店地址" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.address == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.address }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="province" label="省" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.province == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.province }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="city" label="市" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.city == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.city }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="county" label="区县" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.county == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.county }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="lon" label="经度" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.lon == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.lon }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="lat" label="纬度" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.lat == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.lat }}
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
			:exportFuc="PutInApplyOrderExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="派单列表">
import { listEchoAssetListExport, configControllerGetSubdivision } from '../../api/assetList';
import { configControllerAmsConfigBrand, configControllerAmsConfigSpecification } from '../../api/PurchasingManagement'
import { putInApplyDeptList } from '/@/api/common';
import { stockUpRequisitionQueryBrands } from '/@/api/equipment_procurement';
import {
	putInApplyOrderList,
	PutInApplyOrderExport,
	putInApplyOrderSetTop,
	putInApplyOrderCancelTop,
	putInApplyOrderWarehouses,
	putInApplyOrderPutInList,
	putInApplyOrderCustomers,
	putInApplyOrderAreasTree,
} from '/@/api/SendList';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted, DefineComponent } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
import { ElCascader } from 'element-plus';
const ssqcascader = ref<InstanceType<DefineComponent<typeof ElCascader>> | null>(null);
const selectType = ref('1');
const badges = computed(() => {
	let count = 0;
	if (regionId.value) count++;
	if (partitionId.value) count++;
	if (departmentId.value) count++;
	if (deviceType.value) count++;
	if (brand.value) count++;
	if (devSpecification.value) count++;
	if (areaCode.value && areaCode.value.length > 0) count++;
	if (shopCode.value) count++;
	if (shopName.value) count++;
	if (warehouseName.value) count++;
	if (warehouseCode.value) count++;
	if (type.value) count++;
	if (belongTo.value) count++;
	if (wmName.value) count++;
	if (serialNumber.value) count++;
	return count ? count : '';
});
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);
const areaCode = ref();
const areaType = ref();
const ssqOptions = ref([]);
const props = {
	checkStrictly: true,
};

const editRowIndex = ref();
const editStatus = ref(false);
interface options {
	value: number | string | null;
	label: number | string | null;
}
const shopCode = ref();
const shopName = ref();
const warehouseName = ref();
const warehouseCode = ref();
const wmName = ref();
const type = ref();
const belongTo = ref();
// const regionId = ref()
// const partitionId = ref()
// const departmentId = ref()
const serialNumber = ref(); // 投放申请单号
const shopCodeOptions = ref<options[]>([]);
const shopNameOptions = ref<options[]>([]);
const warehouseNameOptions = ref<options[]>([]);
const warehouseCodeOptions = ref<options[]>([]);
const wmNameOptions = ref<options[]>([]);
const typeOptions = ref<options[]>([]);
const belongToOptions = ref<options[]>([]);
const serialNumberOptions = ref<options[]>([]);
const deviceType = ref();
const deviceTypeOptions = ref<options[]>([
	{
		label: '全新机',
		value: 0,
	},
	{
		label: '次新机',
		value: 1,
	},
]);
const brand = ref();
const brandOptions = ref<options[]>([]);
const devSpecification = ref();
const devSpecificationOptions = ref<options[]>([]);
const organization2Show = ref(false);
const organization3Show = ref(false);
const organization4Show = ref(false);
const organization5Show = ref(false);
const regionId = ref();
const partitionId = ref();
const departmentId = ref();
const organization5 = ref();
const organization2Name = ref<number | string | null>('');
const organization3Name = ref<number | string | null>('');
const organization4Name = ref<number | string | null>('');
const organization5Name = ref<number | string | null>('');
const organization2Options = ref<options[]>([]);
const organization3Options = ref<options[]>([]);
const organization4Options = ref<options[]>([]);
const organization5Options = ref<options[]>([]);

const assetCode = ref('');
let deptId = userInfo.deptLevel === 1 ? null : userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const query = ref({
	areaCode: areaCode.value,
	areaType: areaType.value,
	belongTo: belongTo.value,
	customerCode: shopCode.value,
	customerName: shopName.value,
	regionId: regionId.value,
	partitionId: partitionId.value,
	departmentId: departmentId.value,
	deviceBrand: brand.value,
	deviceModel: devSpecification.value,
	deviceType: deviceType.value,
	serialNumber: serialNumber.value,
	type: type.value,
	warehouseCode: warehouseCode.value,
	warehouseName: warehouseName.value,
	wmName: wmName.value,
});
const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	// assetCode: assetCode.value,
	areaCode: areaCode.value,
	areaType: areaType.value,
	belongTo: belongTo.value,
	customerCode: shopCode.value,
	customerName: shopName.value,
	regionId: regionId.value,
	partitionId: partitionId.value,
	departmentId: departmentId.value,
	deviceBrand: brand.value,
	deviceModel: devSpecification.value,
	deviceType: deviceType.value,
	serialNumber: serialNumber.value,
	type: type.value,
	warehouseCode: warehouseCode.value,
	warehouseName: warehouseName.value,
	wmName: wmName.value,

	deptId: deptId,
});
const getinfo = () => {
	if (deptLevel === 1 || deptLevel === 2) {
		organization2Show.value = true;
		getSubdivision('战区');
	} else if (deptLevel === 3) {
		organization3Show.value = true;
		regionId.value = userInfo.deptId;
		getSubdivision('大区');
	} else if (deptLevel === 4) {
		organization4Show.value = true;
		partitionId.value = userInfo.deptId;
		getSubdivision('营业部');
	} else if (deptLevel === 5) {
		organization5Show.value = true;
		departmentId.value = userInfo.deptId;
		getSubdivision('营业所');
	}
};
const getSubdivision = async (name: any) => {
	const params = {
		id: listQuery.value.deptId,
	};
	const data = await putInApplyDeptList(params);
	// if(name === '营销中心') {
	//     organization1Options.value = data.data.map((res:any,index:any) => {
	//         res.value = res.id
	//         res.label = res.deptName
	//         return res
	//     })
	// } else
	if (name === '战区') {
		organization2Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '大区') {
		organization3Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业部') {
		organization4Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业所') {
		organization5Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	}
};

const organization2Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		regionId.value = e;
		organization3Show.value = true;
		getSubdivision('大区');
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = null;
		regionId.value = null;
		organization3Show.value = false;
		organization2Name.value = '';
	}
	partitionId.value = '';
	departmentId.value = '';
	organization5.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization3Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		partitionId.value = e;
		organization4Show.value = true;
		getSubdivision('营业部');
		organization3Name.value = organization3Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = regionId.value;
		organization4Show.value = false;
		organization3Name.value = '';
	}
	departmentId.value = '';
	organization5.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization5Show.value = false;
};
const organization4Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		departmentId.value = e;
		organization5Show.value = true;
		// getSubdivision('营业所')
		organization4Name.value = organization4Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		// listQuery.value.deptId = partitionId.value
		// departmentId.value = partitionId.value
		organization5Show.value = false;
		organization4Name.value = '';
	}
	organization5.value = '';
	organization5Name.value = '';
};
const organization5Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization5Name.value = organization5Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = departmentId.value;
		organization5Name.value = '';
		// organization2Show.value = false
		// organization3Show.value = false
		// organization4Show.value = false
		// organization5Show.value = false
	}
};
const getPutInApplyOrderList = async () => {
	loading.value = true;
	const data = await putInApplyOrderList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};
const getPutInApplyOrderAreasTree = async () => {
	const data = await putInApplyOrderAreasTree();
	ssqOptions.value = data.data;
};
const clickSearch = () => {
	listQuery.value.pageNum = 1;
	(listQuery.value.regionId = regionId.value),
		(listQuery.value.partitionId = partitionId.value),
		(listQuery.value.departmentId = departmentId.value),
		(listQuery.value.deviceType = deviceType.value),
		(listQuery.value.areaCode = areaCode.value),
		(listQuery.value.areaType = areaType.value),
		(listQuery.value.deviceBrand = brand.value),
		(listQuery.value.deviceModel = devSpecification.value),
		(listQuery.value.type = type.value),
		(listQuery.value.warehouseCode = warehouseCode.value),
		(listQuery.value.warehouseName = warehouseName.value),
		(listQuery.value.wmName = wmName.value),
		(listQuery.value.belongTo = belongTo.value),
		(listQuery.value.customerCode = shopCode.value),
		(listQuery.value.customerName = shopName.value),
		(listQuery.value.serialNumber = serialNumber.value),
		(query.value.serialNumber = serialNumber.value),
		(query.value.customerCode = shopCode.value),
		(query.value.customerName = shopName.value),
		(query.value.belongTo = belongTo.value),
		(query.value.type = type.value),
		(query.value.warehouseCode = warehouseCode.value),
		(query.value.warehouseName = warehouseName.value),
		(query.value.wmName = wmName.value),
		(query.value.deviceBrand = brand.value),
		(query.value.deviceModel = devSpecification.value),
		(query.value.regionId = regionId.value),
		(query.value.partitionId = partitionId.value),
		(query.value.departmentId = departmentId.value),
		(query.value.deviceType = deviceType.value),
		(query.value.areaCode = areaCode.value),
		(query.value.areaType = areaType.value),
		getPutInApplyOrderList();
	drawerShow.value = false;
};
const clickResetButton = (val: any) => {
	if (deptLevel === 1 || deptLevel === 2) {
		regionId.value = '';
		partitionId.value = '';
		departmentId.value = '';
		organization5.value = '';
		organization2Name.value = '';
		organization3Name.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization2Show.value = true;
		organization3Show.value = false;
		organization4Show.value = false;
		organization5Show.value = false;
	} else if (deptLevel === 3) {
		regionId.value = userInfo.deptId;
		partitionId.value = '';
		departmentId.value = '';
		organization5.value = '';
		organization3Name.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization2Show.value = false;
		organization3Show.value = true;
		organization4Show.value = false;
		organization5Show.value = false;
	} else if (deptLevel === 4) {
		partitionId.value = userInfo.deptId;
		departmentId.value = '';
		organization5.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization2Show.value = false;
		organization3Show.value = false;
		organization4Show.value = true;
		organization5Show.value = false;
	} else if (deptLevel === 5) {
		departmentId.value = userInfo.deptId;
		organization5.value = '';
		organization5Name.value = '';
		organization2Show.value = false;
		organization3Show.value = false;
		organization4Show.value = false;
		organization5Show.value = true;
	}
	listQuery.value.deptId = userInfo.deptId;
	assetCode.value = '';
	regionId.value = null;
	partitionId.value = null;
	departmentId.value = null;
	deviceType.value = null;
	areaCode.value = null;
	areaType.value = null;
	brand.value = null;
	devSpecification.value = null;
	type.value = null;
	warehouseCode.value = null;
	warehouseName.value = null;
	wmName.value = null;
	belongTo.value = null;
	shopCode.value = null;
	shopName.value = null;
	serialNumber.value = null;
	if (val === '重置') {
		clickSearch();
	}
};
const getBrands = async () => {
	const data = await configControllerAmsConfigBrand();
	brandOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res,
			label: res
		}
	})
};
const getDevSpecification = async () => {
	const data = await configControllerAmsConfigSpecification();
	devSpecificationOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res,
			label: res
		}
	})
};
// 客户编码、客户名称列表
const getputInApplyOrderCustomers = async (val: any) => {
	const params = {
		type: val,
		keyword: val === 0 ? shopCode.value : val === 1 ? shopName.value : '',
	};
	const data = await putInApplyOrderCustomers(params);
	if (val == 0) {
		shopCodeOptions.value = data.data.map((res: any, index: any) => {
			res.value = res.shopCode;
			res.label = res.shopCode;
			return res;
		});
	} else if (val == 1) {
		shopNameOptions.value = data.data.map((res: any, index: any) => {
			res.value = res.shopName;
			res.label = res.shopName;
			return res;
		});
	}
};
const getputInApplyOrderWarehouses = async (val: any) => {
	const params = {
		type: val,
		keyword:
			val === 0
				? warehouseName.value
				: val === 1
				? warehouseCode.value
				: val === 2
				? type.value
				: val === 3
				? belongTo.value
				: val === 4
				? wmName.value
				: '',
	};
	const data = await putInApplyOrderWarehouses(params);
	if (val == 0) {
		warehouseNameOptions.value = data.data.map((res: any, index: any) => {
			res.value = res.warehouseName;
			res.label = res.warehouseName;
			return res;
		});
	} else if (val == 1) {
		warehouseCodeOptions.value = data.data.map((res: any, index: any) => {
			res.value = res.warehouseCode;
			res.label = res.warehouseCode;
			return res;
		});
	} else if (val == 2) {
		typeOptions.value = data.data.map((res: any, index: any) => {
			res.value = res.type;
			res.label = res.type;
			return res;
		});
	} else if (val == 3) {
		belongToOptions.value = data.data.map((res: any, index: any) => {
			res.value = res.belongTo;
			res.label = res.belongTo;
			return res;
		});
	} else if (val == 4) {
		wmNameOptions.value = data.data.map((res: any, index: any) => {
			res.value = res.wmName;
			res.label = res.wmName;
			return res;
		});
	}
};
const getPutInApplyOrderPutInList = async (val: any) => {
	const params = {
		type: val,
	};
	const data = await putInApplyOrderPutInList(params);
	serialNumberOptions.value = data.data.map((res: any, index: any) => {
		res.value = res.serialNumber;
		res.label = res.serialNumber;
		return res;
	});
};

const changeSsqOptions = (val: any) => {
	if (ssqcascader.value.getCheckedNodes().length > 0) {
		const checkedNodes = ssqcascader.value.getCheckedNodes()[0].data;
		areaCode.value = checkedNodes.value;
		areaType.value = checkedNodes.level;
	} else {
		areaCode.value = null;
		areaType.value = null;
	}
};
const clickSort = async (val: any) => {
	console.log('置顶', val);
	const params = {
		id: val.id,
	};
	const data = await putInApplyOrderSetTop(params);
	if (data.success == true) {
		ElMessage({
			type: 'success',
			message: '置顶成功',
		});
		listQuery.value.pageNum = 1;
		getPutInApplyOrderList();
	}
};
const clickPutInApplyOrderCancelTop = async (val: any) => {
	console.log('置顶', val);
	const params = {
		id: val.id,
	};
	const data = await putInApplyOrderCancelTop(params);
	if (data.success == true) {
		ElMessage({
			type: 'success',
			message: '取消置顶成功',
		});
		listQuery.value.pageNum = 1;
		getPutInApplyOrderList();
	}
};
onMounted(() => {
	getinfo();
	getPutInApplyOrderList();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getPutInApplyOrderList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getPutInApplyOrderList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getPutInApplyOrderList();
};

const clickExport = () => {
	showExport.value = true;
};
const clickDrawerShow = () => {
	getBrands();
	getDevSpecification()
	getPutInApplyOrderAreasTree();
	getputInApplyOrderCustomers(0);
	getputInApplyOrderCustomers(1);
	getputInApplyOrderWarehouses(0);
	getputInApplyOrderWarehouses(1);
	getputInApplyOrderWarehouses(2);
	getputInApplyOrderWarehouses(3);
	getputInApplyOrderWarehouses(4);
	getPutInApplyOrderPutInList(2);
	drawerShow.value = true;
};

const exportModalName = () => {
	let name = '';
	name += 'AMS投放待派单列表.xls';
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
	.edit-button {
		color: #0091ff;
	}
	.edit-button:active {
		color: #0091ff;
	}
	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
	.pan-dan-zhi-ding:hover {
		color: red;
		cursor: pointer;
	}
	.zhiding {
		display: inline-block;
		width: 50px;
		height: 30px;
		line-height: 30px;
		border-radius: 4px;
		background: #c71414;
		color: #ffffff;
	}
}
</style>
