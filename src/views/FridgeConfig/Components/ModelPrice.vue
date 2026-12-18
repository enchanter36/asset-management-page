<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="flex items-center">
				<el-button
					type="primary"
					@click="
						() => {
							disableSelect = {};
							showModal = true;
						}
					"
					v-if="userInfo.roleIds.includes(23) || userInfo.roleIds.includes(1)"
				>
					新建
				</el-button>
			</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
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
					<el-form-item label="厂商">
						<el-select multiple v-model="listQuery.manufacturerList" multi clearable placeholder="请选择厂商" filterable>
							<el-option :label="item" :value="item" v-for="item of manufacturerList" :key="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="规格型号">
						<el-select multiple v-model="listQuery.specificationList" clearable placeholder="请选择规格型号" filterable>
							<el-option :label="item" :value="item" v-for="item of specificationList" :key="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="状态">
						<el-select multiple v-model="listQuery.statusList" clearable placeholder="请选择状态" filterable>
							<el-option label="待生效" value="待生效" />
							<el-option label="生效中" value="生效中" />
							<el-option label="已失效" value="已失效" />
						</el-select>
					</el-form-item>
					<el-form-item label="版本号">
						<el-select multiple v-model="listQuery.versionList" clearable placeholder="请选择版本号" filterable>
							<el-option :label="item" :value="item" v-for="item of versionList" :key="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="生效日期">
						<el-date-picker
							v-model="listQuery.enableTimeRange"
							value-format="YYYY-MM-DD HH:mm:ss"
							type="datetimerange"
							format="YYYY-MM-DD HH:mm:ss"
							range-separator="至"
							:default-time="[new Date(2000, 1, 1, 0, 0, 0), new Date(2000, 2, 1, 23, 59, 59)]"
							start-placeholder="开始时间"
							end-placeholder="结束时间"
						/>
					</el-form-item>
					<el-form-item label="失效日期">
						<el-date-picker
							v-model="listQuery.disableTimeRange"
							:default-time="[new Date(2000, 1, 1, 0, 0, 0), new Date(2000, 2, 1, 23, 59, 59)]"
							value-format="YYYY-MM-DD HH:mm:ss"
							type="datetimerange"
							format="YYYY-MM-DD HH:mm:ss"
							range-separator="至"
							start-placeholder="开始时间"
							end-placeholder="结束时间"
						/>
					</el-form-item>
				</el-form>
				<div class="drawer-footer">
					<el-button type="primary" @click="fetchFridgeModelList">查询</el-button>
					<el-button type="info" @click="reset">重置</el-button>
				</div>
			</div>
		</el-drawer>
		<PageMain class="page-centent">
			<el-table
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				border
				style="width: 100%"
				max-height="75vh"
			>
				<el-table-column fixed align="center" show-overflow-tooltip type="index" label="序号" width="80" />
				<el-table-column
					v-for="item of column"
					:key="item.prop"
					:prop="item.prop"
					:fixed="item.fix"
					:label="item.label"
					:min-width="item.minWidth"
					align="center"
					show-overflow-tooltip
				>
					<template #default="scope">
						<slot v-if="item.label === '操作'">
							<el-button
								type="primary"
								size="small"
								v-if="scope.row.status === '待生效' && (userInfo.roleIds.includes(23) || userInfo.roleIds.includes(1))"
								@click="edit(scope.row)"
							>
								编辑
							</el-button>
							<el-button
								type="primary"
								v-if="scope.row.status === '生效中' && (userInfo.roleIds.includes(23) || userInfo.roleIds.includes(1))"
								size="small"
								@click="
									() => {
										showDisableModal = true;
										disableSelect = scope.row;
									}
								"
							>
								失效
							</el-button>
						</slot>
						<slot v-else-if="item.label === '税率'"> {{ scope.row[scope.column.property] * 100 }}% </slot>
						<slot v-else>
							<span>{{ isNotEmpty(scope.row[scope.column.property]) ? scope.row[scope.column.property] : '--' }}</span>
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
			name="AMS冰箱采购配置-型号价格.xls"
			:query="listQuery"
			:exportFuc="exportFridgeModelPriceListApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="showModal" :show-close="false" width="30%" @close="closeModal" :title="`${createParams.id ? '编辑' : '新增'}- 型号价格`">
			<template #footer>
				<div>
					<el-button type="info" @click="closeModal"> 取消 </el-button>
					<el-button type="primary" @click="submitForm(ruleFormRef)"> 保存 </el-button>
				</div>
			</template>
			<el-row>
				<el-col :span="24">
					<el-form ref="ruleFormRef" :rules="rules" :model="createParams" label-width="auto">
						<el-form-item label="厂商" prop="manufacturer">
							<el-select v-model="createParams.manufacturer" clearable placeholder="请选择厂商" filterable>
								<el-option :label="item" :value="item" v-for="item of manufacturerList" :key="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="规格型号" prop="specification">
							<el-select v-model="createParams.specification" clearable placeholder="请选择规格型号" filterable>
								<el-option :label="item" :value="item" v-for="item of specificationList" :key="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="版本号" prop="version">
							<el-input v-model="createParams.version" class="w100" placeholder="版本号" maxlength="10" show-word-limit />
						</el-form-item>
						<el-form-item label="单价(含税)" prop="priceTax">
							<el-input-number :precision="4" v-model="createParams.priceTax" :min="0" :max="999999" class="w100">
								<template #suffix>
									<span>元</span>
								</template>
							</el-input-number>
						</el-form-item>
						<el-form-item label="税率" prop="taxRate">
							<el-input-number v-model="createParams.taxRate" :min="0" :max="100" class="w100">
								<template #suffix>
									<span>%</span>
								</template>
							</el-input-number>
						</el-form-item>
						<el-form-item label="单价(未税)" prop="price">
							<el-input-number v-model="createParams.price" :precision="4" :min="0" :max="999999" class="w100">
								<template #suffix>
									<span>元</span>
								</template>
							</el-input-number>
						</el-form-item>
						<el-form-item label="最低购买量" prop="purchaseLimit">
							<el-input-number v-model="createParams.purchaseLimit" :max="999999" :min="0" :precision="0" class="w100">
								<template #suffix>
									<span>台</span>
								</template>
							</el-input-number>
						</el-form-item>
						<el-form-item label="分配比例" prop="proportion">
							<el-input-number v-model="createParams.proportion" :min="0" :max="100" :precision="0" class="w100">
								<template #suffix>
									<span>%</span>
								</template>
							</el-input-number>
						</el-form-item>
						<el-form-item>
							<el-row justify="space-between" class="w-full">
								<el-col :span="12">
									<el-form-item label="购买模式">
										<el-radio-group v-model="createParams.purchaseModel">
											<el-radio value="自采">自采</el-radio>
										</el-radio-group>
									</el-form-item>
								</el-col>
								<el-col :span="12">
									<el-form-item label="付款方式">
										<el-radio-group v-model="createParams.paymentMethod">
											<el-radio value="全款">全款</el-radio>
										</el-radio-group>
									</el-form-item>
								</el-col>
							</el-row>
						</el-form-item>
						<el-form-item label="有效期" prop="timeRange">
							<el-date-picker
								v-model="createParams.timeRange"
								value-format="YYYY-MM-DD HH:mm:ss"
								type="datetimerange"
								:default-time="[new Date(2000, 1, 1, 0, 0, 0), new Date(2000, 2, 1, 23, 59, 59)]"
								format="YYYY-MM-DD HH:mm:ss"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
						</el-form-item>
					</el-form>
				</el-col>
			</el-row>
		</el-dialog>
		<el-dialog v-model="showDisableModal" width="30%" title="提示">
			是否确认禁用当前价格?【{{ disableSelect.version }} {{ disableSelect.manufacturer }} {{ disableSelect.specification }} 含税金额:
			{{ disableSelect.priceTax }}】
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="showDisableModal = false"> 取消 </el-button>
					<el-button type="primary" @click="setDisable"> 禁用 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="产品型号">
import {
	fetchFridgeModelPriceListApi,
	exportFridgeModelPriceListApi,
	fetchManufacturerListApi,
	fetchVersionListApi,
	fetchSpecificationListApi,
	createFridgeModelPriceApi,
	setDisableApi,
} from '/@/api/fridgeConfig';
import type { FormRules, FormInstance } from 'element-plus';
import { Local } from '/@/utils/storage';

class InitializationListQuery {
	pageNum?: number = 1;
	pageSize?: number = 20;
	disableEnd?: string = '';
	disableStart?: string = '';
	enableEnd?: string = '';
	enableStart?: string = '';
	manufacturerList?: string[] = [];
	specificationList?: string[] = [];
	statusList?: string[] = [];
	versionList?: string[] = [];
	disableTimeRange?: string[] = [];
	enableTimeRange?: string[] = [];
}

class InitializationCreateParams {
	end?: string = '';
	id?: string | number = '';
	manufacturer?: string = '';
	paymentMethod?: string = '全款';
	price?: number = 0;
	priceTax?: number = 0;
	proportion?: number = 0;
	purchaseLimit?: number = 5;
	purchaseModel?: string = '自采';
	specification?: string = '';
	start?: string = '';
	version?: string = '';
	taxRate?: number = 13;
	timeRange?: string[] = [];
}

interface RuleForm {
	end?: string;
	manufacturer?: string;
	paymentMethod?: string;
	price?: number;
	priceTax?: number;
	proportion?: number;
	purchaseLimit?: number;
	purchaseModel?: string;
	specification?: string;
	start?: string;
	version?: string;
	taxRate?: number;
	timeRange?: string[];
}

const ruleFormRef = ref<FormInstance>();
const userInfo = Local.get('userInfo');
const rules = reactive<FormRules<RuleForm>>({
	manufacturer: [{ required: true, message: '请选择厂商', trigger: 'blur' }],
	price: [{ required: true, message: '请输入单价（未税）', trigger: 'blur' }],
	priceTax: [{ required: true, message: '请输入单价（含税）', trigger: 'blur' }],
	proportion: [{ required: true, message: '请输入分配比例', trigger: 'blur' }],
	purchaseLimit: [{ required: true, message: '请输入最低购买量', trigger: 'blur' }],
	specification: [{ required: true, message: '请选择规格型号', trigger: 'blur' }],
	taxRate: [{ required: true, message: '请输入税率', trigger: 'blur' }],
	version: [{ required: true, message: '请输入版本', trigger: 'blur' }],
	timeRange: [{ required: true, message: '请选择有效期', trigger: 'blur' }],
});
const showDisableModal = ref<boolean>(false);
const disableSelect = ref<any>({});
const showExport = ref<boolean>(false);
const showModal = ref<boolean>(false);
const loading = ref<boolean>(false);
const listQuery = ref(new InitializationListQuery());
const createParams = ref(new InitializationCreateParams());
const drawerShow = ref(false);
const tableData = ref<any>([]);
const total = ref<number>(0);
const column = [
	{ prop: 'version', label: '版本号', minWidth: '140', fix: true },
	{ prop: 'manufacturer', label: '厂商', minWidth: '140', fix: true },
	{ prop: 'specification', label: '规格型号', minWidth: '180', fix: true },
	{ prop: 'priceTax', label: '单价(含税)', minWidth: '140' },
	{ prop: 'price', label: '单价(未税)', minWidth: '140' },
	{ prop: 'taxRate', label: '税率', minWidth: '140' },
	{ prop: 'purchaseLimit', label: '最低购买量', minWidth: '140' },
	{ prop: 'proportionStr', label: '分配比例%', minWidth: '140' },
	{ prop: 'purchaseModel', label: '购买模式', minWidth: '140' },
	{ prop: 'paymentMethod', label: '付款方式', minWidth: '140' },
	{ prop: 'status', label: '状态', minWidth: '150' },
	{ prop: 'start', label: '生效日期', minWidth: '220' },
	{ prop: 'end', label: '失效日期', minWidth: '220' },
	{ prop: 'createByName', label: '创建人', minWidth: '160' },
	{ prop: 'createAt', label: '创建时间', minWidth: '220' },
	{ prop: 'action', label: '操作', minWidth: '120' },
];
const specificationList = ref<any>([]);
const versionList = ref<any>([]);
const manufacturerList = ref<any>([]);

const disableCurrent = (time: any) => {
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	return time < today;
};

const isNotEmpty = (value: string | number | null | undefined) => {
	return value !== null && value !== undefined && value !== '';
};

const fetchManufacturerList = async () => {
	const { data } = await fetchManufacturerListApi();
	manufacturerList.value = data;
};
fetchManufacturerList();

const fetchVersionList = async () => {
	const { data } = await fetchVersionListApi();
	versionList.value = data;
};
fetchVersionList();

const fetchSpecificationList = async () => {
	const { data } = await fetchSpecificationListApi();
	specificationList.value = data;
};
fetchSpecificationList();

const closeModal = () => {
	showModal.value = false;
	createParams.value = new InitializationCreateParams();
	ruleFormRef.value!.clearValidate();
};

const submitForm = async (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	await formEl.validate(async (valid, fields) => {
		if (valid) {
			const { cloned } = useCloned(createParams.value);
			if (cloned.value.timeRange && cloned.value.timeRange.length !== 0) {
				cloned.value.start = cloned.value.timeRange[0];
				cloned.value.end = cloned.value.timeRange[1];
			}
			if (cloned.value.proportion) cloned.value.proportion = cloned.value.proportion / 100;
			if (cloned.value.taxRate) cloned.value.taxRate = cloned.value.taxRate / 100;
			delete cloned.value.timeRange;
			const data = await createFridgeModelPriceApi(cloned.value);
			if (data.success) {
				closeModal();
				fetchFridgeModelList();
			}
			console.log(data);
		} else {
			console.log('error submit!', fields);
		}
	});
};

const setDisable = async () => {
	showDisableModal.value = false;
	const data = await setDisableApi({ id: disableSelect.value.id });
	console.log(data);
	if (data.success) ElMessage.success('操作成功');
	fetchFridgeModelList();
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
				key !== 'pageSize' &&
				key !== 'disableEnd' &&
				key !== 'disableStart' &&
				key !== 'enableEnd' &&
				key !== 'enableStart'
			) {
				nonEmptyCount++;
			}
		}
	}
	return nonEmptyCount;
});

const clickExport = () => {
	showExport.value = true;
};

const edit = (row: any) => {
	const { cloned } = useCloned(row);
	createParams.value = cloned.value;
	if (createParams.value.start && createParams.value.end) createParams.value.timeRange = [createParams.value.start, createParams.value.end];
	if (createParams.value.taxRate) createParams.value.taxRate = createParams.value.taxRate * 100;
	if (createParams.value.proportion) createParams.value.proportion = createParams.value.proportion * 100;
	showModal.value = true;
};

const fetchFridgeModelList = async () => {
	loading.value = true;
	const { cloned } = useCloned(listQuery.value);
	if (cloned.value.disableTimeRange && cloned.value.disableTimeRange.length > 0) {
		cloned.value.disableStart = cloned.value.disableTimeRange[0];
		cloned.value.disableEnd = cloned.value.disableTimeRange[1];
	}
	if (cloned.value.enableTimeRange && cloned.value.enableTimeRange.length > 0) {
		cloned.value.enableStart = cloned.value.enableTimeRange[0];
		cloned.value.enableEnd = cloned.value.enableTimeRange[1];
	}
	delete cloned.value.disableTimeRange;
	delete cloned.value.enableTimeRange;
	const { data } = await fetchFridgeModelPriceListApi(cloned.value);
	tableData.value = data.records;
	total.value = data.total;
	loading.value = false;
};

fetchFridgeModelList();

const handleSizeChange = (page: any, type?: string) => {
	if (type) {
		listQuery.value.pageSize = page;
	} else {
		listQuery.value.pageNum = page;
	}
	fetchFridgeModelList();
};

const reset = () => {
	listQuery.value = new InitializationListQuery();
	fetchFridgeModelList();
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
