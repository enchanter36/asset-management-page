<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="flex items-center"></div>
			<div>
				<el-button class="m-1" type="primary" :loading="retryErpCountLoading" @click="openRetryErpDialog">重推ERP</el-button>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button v-if="role.includes(14) || role.includes(1)" type="primary" class="ml-1" @click="beforeCancelOrder">取消订单</el-button>
				<el-button type="primary" class="m-1" @click="clickExport">导出</el-button>
			</div>
		</div>
		<el-drawer
			:z-index="10"
			v-model="drawerShow"
			title="查询条件"
			:with-header="true"
			size="15%"
			class="drawer-box"
			:modal="false"
			@close="drawerShow = false"
		>
			<div class="drawer-body">
				<el-form class="form-box" label-position="top" label-width="auto">
					<el-form-item label="状态">
						<el-select v-model="listQuery.documentStates" :max-collapse-tags="2" multiple collapse-tags clearable placeholder="状态">
							<el-option v-for="item in statusSelect" :key="item.value" :label="item.name" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="推送ERP状态">
						<el-select v-model="listQuery.erpPushStatus" clearable placeholder="推送ERP状态">
							<el-option v-for="item in erpPushStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="设备编号">
						<el-input v-model="listQuery.assetCode" :suffix-icon="Search" class="w100" placeholder="请输入设备编号" />
					</el-form-item>
					<el-form-item label="采购订单号">
						<el-input v-model="listQuery.orderNum" :suffix-icon="Search" class="w100" placeholder="请输入采购订单号" />
					</el-form-item>
					<el-form-item label="年度">
						<el-select v-model="listQuery.purchaseYear" clearable placeholder="年度">
							<el-option v-for="item in years" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="到货月份">
						<el-select :max-collapse-tags="2" multiple collapse-tags clearable v-model="listQuery.arrivalMonths" placeholder="到货月份">
							<el-option v-for="item of 12" :key="item" :label="item < 10 ? '0' + item : item" :value="item < 10 ? '0' + item : item" />
						</el-select>
					</el-form-item>
					<el-form-item label="购买模式">
						<el-select v-model="listQuery.buyingPattern" clearable placeholder="购买模式">
							<el-option label="自采" value="自采" />
							<el-option label="经销商直购" value="经销商直购" />
						</el-select>
					</el-form-item>
					<el-form-item label="组织">
						<el-cascader
							placeholder="请输入组织"
							:options="depOptions"
							:props="props"
							:show-all-levels="false"
							v-model="listQuery.deptId"
							filterable
							clearable
						/>
					</el-form-item>
					<el-form-item label="营业部E站">
						<el-input v-model="listQuery.virtuallyName" :suffix-icon="Search" class="w100" placeholder="请输入营业部E站" />
					</el-form-item>
					<el-form-item label="发货申请单号">
						<el-input v-model="listQuery.shipmentOrderNo" :suffix-icon="Search" class="w100" placeholder="请输入发货申请单号" />
					</el-form-item>
					<el-form-item label="冰箱厂商">
						<el-select v-model="listQuery.manufacturers" :max-collapse-tags="2" multiple collapse-tags clearable placeholder="冰箱厂商">
							<el-option :label="item" :value="item" v-for="item of manufacturerList" :key="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="规格型号">
						<el-select v-model="listQuery.devSpecifications" :max-collapse-tags="2" multiple collapse-tags clearable placeholder="规格型号">
							<el-option v-for="item in devSpecificationArr" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="品牌">
						<el-select v-model="listQuery.brands" :max-collapse-tags="2" multiple collapse-tags clearable placeholder="品牌">
							<el-option v-for="item in brandOptions" :key="item.brand" :label="item.brand" :value="item.brand" />
						</el-select>
					</el-form-item>
					<el-form-item label="创建日期">
						<el-date-picker class="!w-full" value-format="YYYY-MM-DD" v-model="listQuery.createAt" type="daterange" placeholder="创建日期" />
					</el-form-item>
					<el-form-item label="最晚到货日期">
						<el-date-picker class="!w-full" value-format="YYYY-MM-DD" v-model="listQuery.latestArrival" type="daterange" placeholder="最晚到货日期" />
					</el-form-item>
					<el-form-item label="验收日期">
						<el-date-picker class="!w-full" value-format="YYYY-MM-DD" v-model="listQuery.acceptance" type="daterange" placeholder="验收日期" />
					</el-form-item>
					<el-form-item label="完成日期">
						<el-date-picker class="!w-full" value-format="YYYY-MM-DD" v-model="listQuery.completeDate" type="daterange" placeholder="完成日期" />
					</el-form-item>
					<el-form-item label="E站类型">
						<el-select v-model="listQuery.warehouseType" clearable placeholder="E站类型">
							<el-option v-for="item in warehouseTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="E站归属">
						<el-select v-model="listQuery.belongTo" clearable placeholder="E站归属">
							<el-option v-for="item in shopInfo?.belongTos" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
				</el-form>
				<div class="drawer-footer">
					<el-button
						type="primary"
						@click="
							() => {
								listQuery.pageNum = 1;
								fetchFridgeModelList();
							}
						"
						>查询</el-button
					>
					<el-button type="info" @click="reset">重置</el-button>
				</div>
			</div>
		</el-drawer>
		<PageMain class="page-centent">
			<el-table
				row-key="id"
				@selection-change="handleSelectionChange"
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				border
				style="width: 100%"
				max-height="75vh"
			>
				<el-table-column type="selection" width="55" />
				<el-table-column
					v-for="item of column"
					:key="item.prop"
					:prop="item.prop"
					:label="item.label"
					:min-width="item.width"
					align="center"
					show-overflow-tooltip
				>
					<template #default="scope">
						<slot v-if="item.label === '采购订单号'">
							<span @click="router.push(`/purchase/detail/${scope.row.id}`)" class="cursor-pointer text-blue-600 underline">
								{{ scope.row.orderNum }}
							</span>
						</slot>
						<slot v-if="item.prop === 'erpPushStatus'">
							<span>{{ getErpPushStatusText(scope.row.erpPushStatus) }}</span>
						</slot>
						<slot v-if="item.label === '操作' && (role.includes(14) || role.includes(1))">
							<el-button
								type="primary"
								size="small"
								@click="
									() => {
										selectedOrderParams.selectedOrder = [scope.row];
										beforeCancelOrder();
									}
								"
								v-if="[0, 2].includes(scope.row.documentState)"
							>
								取消
							</el-button>
							<el-button
								type="primary"
								size="small"
								@click="
									() => {
										selectedOrderParams.selectedOrder = [scope.row];
										withdrawCancel();
									}
								"
								v-if="[10].includes(scope.row.documentState)"
							>
								取消撤回
							</el-button>
						</slot>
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
					@size-change="handleSizeChange($event, 'size')"
					@current-change="handleSizeChange($event)"
				>
					<span style="font-weight: 500; margin-right: 15px">共 {{ total }} 条 </span>
					<button type="button" class="btn-prev" @click="handleSizeChange(1)">
						<span>首页</span>
					</button>
				</el-pagination>
			</div>
		</PageMain>
		<ExportModal
			v-if="showExport"
			name="采购订单.xls"
			:query="exportQuery"
			:exportFuc="exportOrderApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="retryErpVisible" title="重推ERP" width="500px" :close-on-click-modal="false">
			<p>预计重新推送{{ retryErpCount }}条</p>
			<p>点击确定后，后台会持续推送ERP，推送结果可在采购订单页面查询</p>
			<template #footer>
				<el-button @click="retryErpVisible = false">取消</el-button>
				<el-button type="primary" :loading="retryingErp" @click="confirmRetryErp">确定</el-button>
			</template>
		</el-dialog>
		<el-dialog v-model="showModal" width="30%" title="取消提示">
			<div>
				<el-form :model="selectedOrderParams" label-position="top" label-width="auto" style="max-width: 600px">
					<el-form-item label="取消原因">
						<el-input v-model="selectedOrderParams.cancelReason" type="textarea" placeholder="请输入取消原因" />
					</el-form-item>
					<el-form-item label="附件">
						<el-upload
							:action="apiUrl"
							:data="{ type: fileType }"
							:headers="header"
							ref="uploadRef"
							class="w-full"
							:limit="5"
							:multiple="false"
							:on-exceed="handleExceed"
							:on-error="handleError"
							v-model:file-list="selectedOrderParams.attachments"
							accept=".pdf,.jpg,.jpeg,.png"
							:before-upload="beforeUpload"
							:on-success="handleSuccess"
						>
							<template #trigger>
								<el-button default="trigger" size="small" type="primary" plain>上传文件</el-button>
							</template>
						</el-upload>
					</el-form-item>
				</el-form>
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button
						@click="
							() => {
								showModal = false;
								resetCancelForm();
							}
						"
					>
						取消
					</el-button>
					<el-button type="primary" @click="confirmCancel"> 确认 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="采购订单">
import {
	fetchOrderListApi,
	exportOrderApi,
	confirmCancelApi,
	withdrawCancelApi,
	retryErpPushApi,
	fetchErpPushRetryCountApi,
} from '/@/api/newPurchasingManagement';
import { Search } from '@element-plus/icons-vue';
import { CascaderProps } from 'element-plus';
import { configControllerGetDeptTree } from '/@/api/common';
import { fetchEshopInfoApi } from '/@/api/cgsq';
import { getbrand } from '/@/api/equipment_procurement';
import { configControllerAmsConfigSpecification } from '/@/api/PurchasingManagement';
import { fetchManufacturerListApi } from '/@/api/fridgeConfig';
import { Local } from '../../utils/storage';
import { ElMessage, UploadProps } from 'element-plus';
import { uploadDepositAttachments } from '../../api/systemConfiguration';
import type { UploadInstance } from 'element-plus';

interface options {
	value: number | string | null;
	label: number | string | null;
}

class InitializationListQuery {
	pageNum?: number = 1;
	pageSize?: number = 20;
	documentStates?: number[] = [0, 1, 2, 3, 4, 5, 6, 10, 11, 12];
	assetCode?: string = '';
	orderNum?: string = '';
	purchaseYear?: string | number = new Date().getMonth() + 3 >= 12 ? new Date().getFullYear() + 1 : new Date().getFullYear();
	arrivalMonths?: string[] = [];
	buyingPattern?: string = '';
	deptId?: string[] | number[] | number = [];
	virtuallyName?: string = '';
	shipmentOrderNo?: string = '';
	manufacturers?: string[] = [];
	devSpecifications?: string[] = [];
	brands?: string[] = [];
	createAtBegin?: string = '';
	createAtEnd?: string = '';
	createAt?: string[] = [];
	latestArrivalBegin?: string = '';
	latestArrivalEnd?: string = '';
	latestArrival?: string[] = [];
	acceptanceBegin?: string = '';
	acceptanceEnd?: string = '';
	acceptance?: string[] = [];
	completeDateBegin?: string = '';
	completeDateEnd?: string = '';
	completeDate?: string[] = [];
	warehouseType?: string = '';
	belongTo?: string = '';
	erpPushStatus?: number;
}

const statusSelect = [
	{ name: '待接收', value: 0 },
	{ name: '待发货', value: 1 },
	{ name: '厂商拒单', value: 2 },
	{ name: '已发货', value: 3 },
	{ name: '待验收', value: 4 },
	{ name: '待转固', value: 5 },
	{ name: '已完成', value: 6 },
	{ name: '已取消', value: 8 },
	{ name: '取消审批中', value: 10 },
	{ name: '待结算', value: 11 },
	{ name: '取消厂商确认中', value: 12 },
];
const erpPushStatusOptions = [
	{ label: '失败', value: 0 },
	{ label: '成功', value: 1 },
];
const brandOptions = ref<Array<any>>([]);
const showExport = ref<boolean>(false);
const retryErpVisible = ref(false);
const retryingErp = ref(false);
const retryErpCount = ref(0);
const retryErpCountLoading = ref(false);
const shopInfo = ref<any>({});
const loading = ref<boolean>(false);
const listQuery = ref(new InitializationListQuery());
const devSpecificationArr = ref<any>([]);
const drawerShow = ref(false);
const tableData = ref<any>([]);
const total = ref<number>(0);
const years = ref<any>([]);
const role = Local.get('userInfo').roleIds;
const header = { 'Access-Token': `${Local.get('token')}` };
const uploadRef = ref<UploadInstance>();
const fileType = ref<string | number>('');
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/config-controller/upload-attachment'
		: import.meta.env.VITE_API_URL + 'config-controller/upload-attachment';
const router = useRouter();
const column = [
	{ prop: 'serialNumber', label: '序号' },
	{ prop: 'orderNum', label: '采购订单号', width: '220' },
	{ prop: 'documentStateStr', label: '单据状态', width: '120' },
	{ prop: 'purchaseYear', label: '采购年份', width: '120' },
	{ prop: 'arrivalMonth', label: '到货月份', width: '120' },
	{ prop: 'buyingPattern', label: '购买模式', width: '120' },
	{ prop: 'manufacturer', label: '冰箱厂商', width: '120' },
	{ prop: 'assetCode', label: '设备编号', width: '180' },
	{ prop: 'devSpecification', label: '规格型号', width: '160' },
	{ prop: 'version', label: '版本', width: '120' },
	{ prop: 'brand', label: '品牌', width: '120' },
	{ prop: 'virtuallyCode', label: '营业部E站编号', width: '200' },
	{ prop: 'virtuallyName', label: '营业部E站名称', width: '200' },
	{ prop: 'warehouseAddress', label: 'E站地址', width: '180' },
	{ prop: 'remark', label: '备注', width: '120' },
	{ prop: 'latestArrival', label: '最晚到货时间', width: '220' },
	{ prop: 'warehouseType', label: 'E站类型', width: '120' },
	{ prop: 'warehouseBelong', label: 'E站归属', width: '120' },
	{ prop: 'regionName', label: '战区', width: '140' },
	{ prop: 'partitionName', label: '大区', width: '140' },
	{ prop: 'departmentName', label: '营业部', width: '180' },
	{ prop: 'createByName', label: '创建人', width: '180' },
	{ prop: 'createAt', label: '创建时间', width: '220' },
	{ prop: 'manufacturerAckTime', label: '冰箱厂商同意/拒绝时间', width: '220' },
	{ prop: 'deliveryTime', label: '发货时间', width: '220' },
	{ prop: 'actualArrival', label: '到货时间', width: '220' },
	{ prop: 'acceptanceTime', label: '验收时间', width: '220' },
	{ prop: 'hardeningTime', label: '转固时间', width: '220' },
	{ prop: 'paymentTime', label: '付款时间', width: '220' },
	{ prop: 'completeTime', label: '完成/取消时间', width: '220' },
	{ prop: 'shipmentOrderNo', label: '采购发货申请单号', width: '180' },
	{ prop: 'stockUpPlanNo', label: '采购备产计划单号', width: '180' },
	{ prop: 'transNo', label: '采购需求转化单号', width: '180' },
	{ prop: 'applyNo', label: '采购需求提报单号', width: '180' },
	{ prop: 'invoiceNo', label: '发货单号', width: '180' },
	{ prop: 'stockInNo', label: '入库单号', width: '180' },
	{ prop: 'purchaseAmountWithTax', label: '采购含税金额(元)', width: '180' },
	{ prop: 'paymentAmountWithTax', label: '付款含税金额(元)', width: '180' },
	{ prop: 'settlementCenterName', label: '结算中心名称', width: '200' },
	{ prop: 'costCenterName', label: '成本中心名称', width: '200' },
	{ prop: 'erpPushStatus', label: '推送ERP状态', width: '160' },
	{ prop: 'erpPushTime', label: '推送ERP时间', width: '220' },
	{ prop: 'erpPushFailureLog', label: '推送ERP失败日志', width: '260' },
	{ prop: 'action', label: '操作', width: '120' },
];
const manufacturerList = ref<any>([]);
const selectedOrderParams = ref<any>({
	selectedOrder: [],
	cancelReason: '',
	ids: '',
	attachments: [],
});
const showModal = ref<boolean>(false);
const warehouseTypeOptions = ref<options[]>([
	{
		label: 'E站A',
		value: 'E站A',
	},
	{
		label: 'E站B',
		value: 'E站B',
	},
]);
const depOptions = ref<any>([]);
const props: CascaderProps = {
	checkStrictly: true,
	children: 'childrenVos',
	label: 'deptName',
	value: 'id',
};

const calcYears = () => {
	const currentDate = new Date();
	const currentYear = currentDate.getFullYear();
	const currentMonth = currentDate.getMonth() + 1;
	const startYear = currentMonth + 2 >= 12 ? currentYear + 1 : currentYear;
	years.value = []
	// listQuery.value.purchaseYear = startYear;
	// years.value = startYear === currentYear ? [currentYear] : [currentYear, currentYear + 1];
	for (var i = 0; i < currentYear + 2; i++) {
		if(i > 2022 ) {
			years.value.push(i)
		}
	
	}
		
};
calcYears();

const getErpPushStatusText = (status: number | string | null | undefined) => {
	if (status === 0 || status === '0') return '失败';
	if (status === 1 || status === '1') return '成功';
	return '--';
};

const badges = computed(() => {
	let nonEmptyCount = 0;
	console.log(listQuery.value);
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
	return nonEmptyCount;
});

const fetchBrand = async () => {
	const { data } = await getbrand();
	brandOptions.value = data;
};
fetchBrand();

const fetchManufacturerList = async () => {
	const { data } = await fetchManufacturerListApi();
	manufacturerList.value = data;
};
fetchManufacturerList();

const fetchConfigControllerAmsConfigSpecification = async () => {
	const { data } = await configControllerAmsConfigSpecification();
	devSpecificationArr.value = data;
};
fetchConfigControllerAmsConfigSpecification();

const clickExport = () => {
	showExport.value = true;
};

const openRetryErpDialog = async () => {
	retryErpCountLoading.value = true;
	try {
		const { data } = await fetchErpPushRetryCountApi();
		retryErpCount.value = Number(data) || 0;
		retryErpVisible.value = true;
	} finally {
		retryErpCountLoading.value = false;
	}
};

const confirmRetryErp = async () => {
	retryingErp.value = true;
	try {
		await retryErpPushApi();
		ElMessage.success('重推ERP已提交');
		retryErpVisible.value = false;
		fetchFridgeModelList();
	} finally {
		retryingErp.value = false;
	}
};

const handleExceed: UploadProps['onExceed'] = async (files) => {
	if (!files[0].type.includes('image') && !files[0].type.includes('pdf')) {
		ElMessage.error('请上传图片或PDF!');
		return;
	}
	uploadRef.value!.clearFiles();
	fileType.value = '';
	selectedOrderParams.value.attachments = [];
	const formData = new FormData();
	formData.append('file', files[0]);
	if (files[0].type.includes('pdf')) {
		formData.append('type', 0);
	} else if (files[0].type.includes('image')) {
		formData.append('type', 1);
	}
	const { data } = await uploadDepositAttachments(formData);
	selectedOrderParams.value.attachments.push({
		response: { data },
		raw: files[0],
		percentage: 100,
		status: 'success',
		name: files[0].name,
	});
};

const handleError = () => {
	ElMessage.error('请求失败');
};

const handleSuccess = (response: any, file: any, receiptFileList: any) => {
	console.log(response);
	if (!response.success) {
		// receiptFileList.value = [];
		ElMessage.error(response.message);
	} else {
		ElMessage.success(response.message);
	}
};

const beforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
	if (rawFile.type.includes('pdf')) {
		fileType.value = 0;
	} else if (rawFile.type.includes('image')) {
		fileType.value = 1;
	}
	if (!rawFile.type.includes('image') && !rawFile.type.includes('pdf')) {
		ElMessage.error('请上传图片或PDF!');
		return false;
	} else {
		return true;
	}
};

const transformQuery = () => {
	const { cloned } = useCloned(listQuery.value);
	if (cloned.value.createAt && cloned.value.createAt.length !== 0) {
		cloned.value.createAtBegin = cloned.value.createAt[0];
		cloned.value.createAtEnd = cloned.value.createAt[1];
	}
	if (cloned.value.latestArrival && cloned.value.latestArrival.length !== 0) {
		cloned.value.latestArrivalBegin = cloned.value.latestArrival[0];
		cloned.value.latestArrivalEnd = cloned.value.latestArrival[1];
	}
	if (cloned.value.acceptance && cloned.value.acceptance.length !== 0) {
		cloned.value.acceptanceBegin = cloned.value.acceptance[0];
		cloned.value.acceptanceEnd = cloned.value.acceptance[1];
	}
	if (cloned.value.completeDate && cloned.value.completeDate.length !== 0) {
		cloned.value.completeDateBegin = cloned.value.completeDate[0];
		cloned.value.completeDateEnd = cloned.value.completeDate[1];
	}
	cloned.value.deptId = cloned.value.deptId[cloned.value.deptId.length - 1];
	return cloned.value;
};

const fetchFridgeModelList = async () => {
	loading.value = true;
	const cloned = transformQuery();
	const { data } = await fetchOrderListApi(cloned);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
};

// fetchFridgeModelList();

const handleSizeChange = (page: any, type?: string) => {
	if (type) {
		listQuery.value.pageSize = page;
	} else {
		listQuery.value.pageNum = page;
	}
	fetchFridgeModelList();
};

const handleSelectionChange = (val: any) => {
	console.log(val);
	selectedOrderParams.value.selectedOrder = val;
};

const reset = () => {
	listQuery.value = new InitializationListQuery();
	fetchFridgeModelList();
};

const filterChildren = (data: any[]) => {
	return data.map((item) => {
		const filteredChildren = item.childrenVos.filter((child: { level: number }) => child.level !== 6);
		if (filteredChildren.length > 0) {
			return {
				...item,
				childrenVos: filterChildren(filteredChildren),
			};
		}
		return { ...item, childrenVos: [] };
	});
};

const fetchConfigControllerGetDeptTree = async () => {
	configControllerGetDeptTree().then((res) => {
		if (res.data) {
			depOptions.value = filterChildren(res.data);
		}
	});
};
fetchConfigControllerGetDeptTree();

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

const beforeCancelOrder = () => {
	console.log(selectedOrderParams.value.selectedOrder);
	if (selectedOrderParams.value.selectedOrder.length === 0) {
		ElMessage.warning('请先选择采购订单');
	} else {
		showModal.value = true;
	}
};

const confirmCancel = async () => {
	if (!selectedOrderParams.value.cancelReason) {
		ElMessage.error('请填写取消原因');
		return;
	}
	const { cloned } = useCloned(selectedOrderParams.value);
	cloned.value.attachments = cloned.value.attachments.map((item: { response: { data: any } }) => item.response.data);
	cloned.value.ids = cloned.value.selectedOrder.map((item: { id: any }) => item.id);
	const data = await confirmCancelApi(cloned.value);
	console.log(data);
	resetCancelForm();
	fetchFridgeModelList();
	if (data.success) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.warning(data.message);
	}
	showModal.value = false;
};

const resetCancelForm = () => {
	selectedOrderParams.value = { selectedOrder: [], cancelReason: '', ids: '', attachments: [] };
};

const withdrawCancel = async () => {
	const { cloned } = useCloned(selectedOrderParams.value);
	cloned.value.ids = cloned.value.selectedOrder.map((item: { id: any }) => item.id);
	const data = await withdrawCancelApi(cloned.value.ids);
	resetCancelForm();
	fetchFridgeModelList();
	if (data.success) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.warning(data.message);
	}
};

const exportQuery = computed(() => {
	return transformQuery();
});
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
}
</style>
