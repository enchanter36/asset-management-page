<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title flex align-content">
				<div>采购需求提报&厂商分配</div>
			</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item>
							<el-select v-model="listQuery.year" class="w100"  filterable clearable placeholder="选择年度">
								<el-option v-for="item in yearOptions" :label="item" :value="item" :key="item"></el-option>
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.arrivalMonths" :loading="loadingSelect" clearable placeholder="选择到货月份" filterable multiple collapse-tags collapse-tags-tooltip>
								<el-option v-for="item in arrivalMonthsOptions" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item> 
						<el-form-item>
                            <el-select v-model="listQuery.partitionIds"  class="w100" filterable multiple clearable collapse-tags collapse-tags-tooltip placeholder="选择大区">
                                <el-option v-for="item in partitionOptions" :key="item.id" :label="item.deptName" :value="item.id" />
                            </el-select>
                        </el-form-item>
                       <el-form-item >
							<el-select v-model="listQuery.manufacturers" filterable class="w100" multiple collapse-tags collapse-tags-tooltip clearable placeholder="选择冰箱厂商">
								<el-option v-for="item in manufacturersOptions" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item >
							<el-select v-model="listQuery.devSpecifications" filterable class="w100" multiple collapse-tags collapse-tags-tooltip clearable placeholder="选择规格型号">
								<el-option v-for="item in devSpecificationsOptions" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item >
							<el-select v-model="listQuery.brands" class="w100" filterable multiple collapse-tags-tooltip collapse-tags clearable placeholder="选择品牌">
								<el-option v-for="item in brandsOptionst" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item >
							<el-select v-model="listQuery.versions" class="w100" filterable multiple collapse-tags-tooltip collapse-tags clearable placeholder="选择版本">
							<el-option v-for="item in versionsOptionst" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item>
                            <el-input :suffix-icon="Search" v-model="listQuery.applyCodes" placeholder="请输入需求提报单号" maxlength="50" clearable></el-input>
                        </el-form-item>
                        <el-form-item>
                            <el-input :suffix-icon="Search" v-model="listQuery.transformCodes" placeholder="请输入需求转化单号" maxlength="50" clearable></el-input>
                        </el-form-item>
						<el-form-item>
                            <el-input :suffix-icon="Search" v-model="listQuery.stockUpPlanNos" placeholder="请输入备产计划单号" maxlength="50" clearable></el-input>
                        </el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="clickSearch()">查询</el-button>
						<el-button type="info" @click="clickResetButton()">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</div>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				style="width: 100%"
				:header-cell-class-name="tableHeaderClassName"
				max-height="75vh"
			>
				<el-table-column show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>

				<el-table-column show-overflow-tooltip prop="year" label="采购年度" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.year == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.year }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="arrivalMonth" label="到货月份" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.arrivalMonth == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.arrivalMonth }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="devSpecification" label="规格型号" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="version" label="版本" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.version == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.version }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.brand }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="manufacturer" label="冰箱厂商" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.manufacturer == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.manufacturer }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="applyNum" label="提报总数量(台)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.applyNum }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="allocatedNum" label="提报分配厂商数量(台)" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.allocatedNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.allocatedNum }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="shipmentNum" label="发货申请数量(台)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.shipmentNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.shipmentNum }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="acceptanceNum" label="验收完成数量(台)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.acceptanceNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.acceptanceNum }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="unshippedNum" label="发未货申请数量(台)" min-width="190" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.unshippedNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.unshippedNum }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="applyCode" label="采购需求提报单号" min-width="250" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyCode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.applyCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="transformCode" label="采购需求转化单号" min-width="250" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.transformCode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.transformCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="stockUpPlanNo" label="采购备产计划单号" min-width="250" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.stockUpPlanNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.stockUpPlanNo }}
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

		<el-dialog v-model="shenpiDialogVisible" title="审批记录" min-width="1000" align-center class="dialog-liucheng">
			<div class="row-box">
				<div class="text">申请单号:{{ selectRow.serialNumber }}</div>	
				<el-timeline style="max-width: 1000px">
					<el-timeline-item
					v-for="(activity, index) in shenpiliuchengList"
					:key="index"
					:class="activity.status != '2' ? 'timeline-item' : 'timeline-item-succeed'"
					>
						{{ activity.approveUserName }}
						<div style="display: flex; justify-content: space-between;">
							<div>
								<div class="mt-2 status">{{ getStatusText1(activity.status) }}</div>
							</div>
							<div v-if="activity.time" :class="activity.duration > 86400 ? 'time-color' : ''">
								{{ activity.time }} <span v-if="activity.step !== 1">{{ '(审批时长: ' + getTime(activity.duration) + ')' }}</span>
							</div>
							
						</div>
						<div v-if="activity.remark && activity.status !== 1" class="remark">审批意见：{{ activity.remark }}</div>
						<template #dot>
							<img class="img" src="../ApprovalCenter/img/jml.png">
							<img v-if="activity.status == '2'" src="../ApprovalCenter/img/icon_pass.png" class="icon">
						</template>
					</el-timeline-item>
				</el-timeline>
			</div>
		</el-dialog>

		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="listQuery"
			:exportFuc="ExportManufacturerAllocation"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		
		<el-image-viewer
			v-if="showImagePreview"
			:url-list="showsrcListref"
			hide-on-click-modal
			teleported
			@close="showImagePreview = false"
			style="z-index: 3000"
		>
		</el-image-viewer>
		
	</div>
</template>
<script setup lang="ts" name="采购需求提报&厂商分配">
import { shenpilishi } from '../../api/cgsq';
import {
	FetchManufacturerAllocationPage,
	ExportManufacturerAllocation
} from '/@/api/ProcurementSubmission';

import {
	requisitionYearList,
	getAllSalesPartition,
	requisitionFetchVersion
} from '/@/api/procurement';

import {
	getManufacturer,
	getSpecification
} from '/@/api/equipment_procurement';
import {configControllerAmsConfigBrand} from "/@/api/PurchasingManagement";
import { getBelongToDic } from '/@/api/WareHouse';
import { configControllerGetDeptTree, getCurrentUserRegion } from '../../api/common';
import { dayjs, ElMessage, ElMessageBox, CascaderProps } from 'element-plus';
import { Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
const router = useRouter();
const route = useRoute();
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos',
};
const showImagePreview = ref(false)
const showsrcListref = ref<any>([])
const orgId = ref<Array<number>>([]);
interface options {
	value: number | string | null;
	label: number | string | null;
	level: number | string | null;
}

const badges = computed(() => {
	let count = 0;

	if (listQuery.value.year) count++;
	if (listQuery.value.arrivalMonths.length > 0) count++;
	if (listQuery.value.partitionIds.length > 0) count++;
	if (listQuery.value.manufacturers.length > 0) count++;
	if (listQuery.value.devSpecifications.length > 0) count++;
	if (listQuery.value.brands.length > 0) count++;
	if (listQuery.value.versions.length > 0) count++;
	if (listQuery.value.applyCodes) count++;
	if (listQuery.value.stockUpPlanNos) count++;
	if (listQuery.value.transformCodes) count++;

	return count ? count : '';
});
const drawerShow = ref(false);

const userInfo = Local.get('userInfo');
const loading = ref(false);
const warehouseBelongToOptions = ref([]);

const options = ref([]);
let deptId = userInfo.deptId;
const getParsePlanNo = (str:any) => {
	if (!str) return [];
	const reg = /[、，,;\r\n\s]+/;
	return  str.split(reg).map((i:any)=>i.trim()).filter((i:any)=>i)
}

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const yearOptions = ref<any>([]) // 采购年度
const arrivalMonthsOptions = ref<any>(['01','02','03','04','05','06','07','08','09','10','11','12']) // 到货月份
const partitionOptions = ref<any>([]) // 大区
const manufacturersOptions = ref<any>([]) // 冰箱厂商
const devSpecificationsOptions = ref<any>([]) // 规格型号
const brandsOptionst = ref<any>([]) // 	品牌
const versionsOptionst = ref<any>([]) // 版本

const applyCodes = ref<any>(null) //需求提报单号
const stockUpPlanNos = ref<any>(null) //备产计划单号
const transformCodes = ref<any>(null) //需求转化单号
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	year: null,
	arrivalMonths: [],
	partitionIds: [],
	manufacturers: [],
	devSpecifications: [],
	brands: [],
	versions: [],
	applyCodes: null,
	stockUpPlanNos: null,
	transformCodes: null,
	
});

const todayTime = new Date(new Date().setHours(0, 0, 0, 0)).getTime()
const startTime = new Date('2026-01-01').getTime()

const disabledDate = (date: Date) => {
  const t = date.getTime()
  return t < startTime || t > todayTime
}


const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: '',
	};
	configControllerGetDeptTree(params).then((res) => {
		options.value = removeLastLayer(res.data);
	});
};
const removeLastLayer = (data: any) => {
	data.forEach((item: any) => {
		if (item.childrenVos && item.childrenVos.length > 0) {
			// 递归处理 childrenVos
			if (item.level !== 5) {
				removeLastLayer(item.childrenVos);
			} else {
				delete item.childrenVos;
			}
		}
	});
	return data;
};
const getBelongToDics = () => {
	getBelongToDic().then((res) => {
		warehouseBelongToOptions.value = res.data;
	});
};


const getFetchManufacturerAllocationPage = async () => {
	loading.value = true;
	const data = await FetchManufacturerAllocationPage(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1
	getFetchManufacturerAllocationPage();
	drawerShow.value = false;
};

const clickResetButton = () => {
	orgId.value = []
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
		year: null,
		arrivalMonths: [],
		partitionIds: [],
		manufacturers: [],
		devSpecifications: [],
		brands: [],
		versions: [],
		applyCodes: null,
		stockUpPlanNos: null,
		transformCodes: null
	}
	clickSearch();
};
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
const loadingSelect = ref(false);
// 获取年份
const getrequisitionYearList = async () => {
	const data = await requisitionYearList();
	if (data.data) {
		yearOptions.value = data.data;
	} else {
		yearOptions.value = [];
	}
}
// 获取大区
const getAllSalesPartitions = async () => {
	
	const data = await getAllSalesPartition();
	if (data.data) {
		partitionOptions.value = data.data;
	} else {
		partitionOptions.value = [];
	}
}
// 获取厂商
const getManufacturers = async () => {
	const data = await getManufacturer();
	if (data.data) {
		manufacturersOptions.value = data.data;
	} else {
		manufacturersOptions.value = [];
	}
	
}
// 获取规格型号
const getSpecifications = async () => {
	const data = await getSpecification();
	if (data.data) {
		devSpecificationsOptions.value = data.data;
	} else {
		devSpecificationsOptions.value = [];
	}
	
}
// 获取品牌
const getConfigControllerAmsConfigBrand = async () => {
	const params = {}
	const data = await configControllerAmsConfigBrand(params);
	if (data.data) {
		brandsOptionst.value = data.data;
	} else {
		brandsOptionst.value = [];
	}
}
// 选择版本
const getrequisitionFetchVersion = async () => {
	const data = await requisitionFetchVersion('', '');
	if (data.data) {
		versionsOptionst.value = data.data;
	} else {
		versionsOptionst.value = [];
	}
	
}
onBeforeMount(() => {
	
});
onMounted(() => {
	getBelongToDics();
	getConfigControllerGetDeptTree();
	getFetchManufacturerAllocationPage();

	getrequisitionYearList()
	getAllSalesPartitions()
	getManufacturers()
	getSpecifications()
	getConfigControllerAmsConfigBrand()
	getrequisitionFetchVersion()
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getFetchManufacturerAllocationPage();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getFetchManufacturerAllocationPage();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getFetchManufacturerAllocationPage();
};

const clickExport = () => {
	if (total.value > 30000) {
		ElMessageBox.confirm('最多导出30000条，请联系系统人员', '提示', {
			confirmButtonText: '是',
			cancelButtonText: '否',
			type: 'warning',
		})
			.then(() => {})
			.catch(() => {});
	} else {
		showExport.value = true;
	}
};

const exportModalName = () => {
	let name = '';
	name += '采购需求提报&厂商分配' + dayjs().format('YYYYMMDD') + '.xls';
	return name;
};
const selectRow = ref();
const shenpiDialogVisible = ref(false);
const shenpiDialogVisibleName = ref('');
const shenpiliuchengList = ref<any>([]);

const openHistory = (val:any) => {
	 clickLookApprovalDetails(val)
}
const clickLookApprovalDetails = async (val: any) => {
	selectRow.value = val;
	shenpiDialogVisible.value = true;
	shenpiDialogVisibleName.value = '延期审批详情';
	const params = {
		processId: val.processId,
	};
	const data = await shenpilishi(params);
	if (data.data) {
		shenpiliuchengList.value = data.data;
	} else {
		shenpiliuchengList.value = [];
	}
};
// 审批状态判断
const getStatusText1 = (serialNumber: any) => {
	// 根据不同的 serialNumber 返回相应的文本
	if (serialNumber == 0) {
		return '待审批';
	} else if (serialNumber == -1) {
		return '已取消';
	} else if (serialNumber == 1) {
		return '审批中';
	} else if (serialNumber == 2) {
		return '审批通过';
	} else if (serialNumber == 3) {
		return '审批不通过';
	} else {
		return '未知状态';
	}
};
const getTime = (val: any) => {
	// return dayjs.duration(val, 'seconds').format('HH:mm:ss');
	let h = parseInt(val / 60 / 60);
	let m = parseInt((val / 60) % 60);
	let s = parseInt(val % 60);
	//三元表达式 补零 如果小于10 则在前边进行补零 如果大于10 则不需要补零
	h = h < 10 ? '0' + h : h;
	m = m < 10 ? '0' + m : m;
	s = s < 10 ? '0' + s : s;
	// console.log('小时',  `${h}:${m}:${s}`)
	return `${h}:${m}:${s}`;
};
// 预览图片
const clickyulanImageurl = (url:any) => {
	showsrcListref.value = [];
	showsrcListref.value = url.split(',');
	showImagePreview.value = true;
}
</script>
<style lang="scss" scoped>

:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
.justify-content-space-between {
	display: flex;
	justify-content: space-between;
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
.page-centent {
	text-align: center;
	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
}
</style>
<style>

</style>
