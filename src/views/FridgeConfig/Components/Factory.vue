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
						<el-select multiple v-model="listQuery.abbreviationList" multi clearable placeholder="请选择厂商" filterable>
							<el-option :label="item" :value="item" v-for="item of manufacturerList" :key="item" />
						</el-select>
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
					:label="item.label"
					:min-width="item.minWidth"
					align="center"
					:fixed="item.fix"
					show-overflow-tooltip
				>
					<template #default="scope">
						<slot v-if="item.label === '操作'">
							<el-button
								type="primary"
								size="small"
								v-if="scope.row.status === 0 && (userInfo.roleIds.includes(23) || userInfo.roleIds.includes(1))"
								@click="edit(scope.row)"
							>
								编辑
							</el-button>
							<el-button
								type="primary"
								v-if="scope.row.status === 0 && (userInfo.roleIds.includes(23) || userInfo.roleIds.includes(1))"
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
						<slot v-else-if="item.label === '状态'">
							{{ scope.row[scope.column.property] === 0 ? '启用' : '停用' }}
						</slot>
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
			name="AMS冰箱采购配置-冰箱厂商.xls"
			:query="listQuery"
			:exportFuc="exportManuFridgeFacturerListApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="showModal" :show-close="false" width="30%" @close="closeModal" :title="`${createParams.id ? '编辑' : '新增'}- 冰箱厂商`">
			<template #footer>
				<div class="">
					<el-button type="info" @click="closeModal"> 取消 </el-button>
					<el-button type="primary" @click="submitForm(ruleFormRef)"> 保存 </el-button>
				</div>
			</template>
			<el-row>
				<el-col :span="24">
					<el-form ref="ruleFormRef" :rules="rules" :model="createParams" label-width="auto">
						<el-form-item label="厂商编码" prop="code">
							<el-input v-model="createParams.code" class="w100" placeholder="厂商编码" maxlength="20" />
						</el-form-item>
						<el-form-item label="厂商名称" prop="name">
							<el-input v-model="createParams.name" class="w100" placeholder="厂商名称" maxlength="50" />
						</el-form-item>
						<el-form-item label="厂商简称" prop="abbreviation">
							<el-input v-model="createParams.abbreviation" class="w100" placeholder="厂商简称" maxlength="10" />
						</el-form-item>
						<el-form-item label="税号" prop="dutyParagraph">
							<el-input v-model="createParams.dutyParagraph" class="w100" placeholder="税号" maxlength="20"> </el-input>
						</el-form-item>
						<el-form-item label="开户银行" prop="bank">
							<el-input v-model="createParams.bank" class="w100" placeholder="开户银行" maxlength="50"> </el-input>
						</el-form-item>
						<el-form-item label="银行账户" prop="bankAccount">
							<el-input v-model="createParams.bankAccount" class="w100" placeholder="银行账户" maxlength="20"> </el-input>
						</el-form-item>
						<el-form-item label="单位地址" prop="address">
							<el-input v-model="createParams.address" class="w100" placeholder="单位地址" maxlength="100"> </el-input>
						</el-form-item>
						<el-form-item label="电话" prop="phone">
							<el-input v-model="createParams.phone" type="number" class="w100" placeholder="电话"> </el-input>
						</el-form-item>
					</el-form>
				</el-col>
			</el-row>
		</el-dialog>
		<el-dialog v-model="showDisableModal" width="30%" title="提示">
			是否确认禁用当前厂商?【{{ disableSelect.name }} {{ disableSelect.code }} {{ disableSelect.bank }} {{ disableSelect.bankAccount }}】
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
	fetchManuFridgeFacturerListApi,
	exportManuFridgeFacturerListApi,
	fetchManufacturerListApi,
	createManuFridgeFacturerApi,
	setManuFridgeFacturerDisableApi,
} from '/@/api/fridgeConfig';
import type { FormRules, FormInstance } from 'element-plus';
import { Local } from '/@/utils/storage';

class InitializationListQuery {
	pageNum?: number = 1;
	pageSize?: number = 20;
	abbreviationList?: string[] = [];
}

class InitializationCreateParams {
	code?: string = '';
	bank?: string = '';
	bankAccount?: string = '';
	name?: string = '';
	abbreviation?: string = '';
	dutyParagraph?: string = '';
	address?: string = '';
	phone?: string = '';
	id?: string | number = '';
}

interface RuleForm {
	code?: string;
	bank?: string;
	bankAccount?: string;
	name?: string;
	abbreviation?: string;
	dutyParagraph?: string;
	address?: string;
	phone?: string;
	id?: string | number;
}

const ruleFormRef = ref<FormInstance>();
const userInfo = Local.get('userInfo');

const validatePass = (rule: any, value: any, callback: any) => {
	if (value && value.length > 20) {
		callback(new Error('最大输入20位'));
	} else {
		callback();
	}
};

const rules = reactive<FormRules<RuleForm>>({
	code: [{ required: true, message: '请输入厂商编码', trigger: 'blur' }],
	bank: [{ required: true, message: '请输入开户行', trigger: 'blur' }],
	bankAccount: [{ required: true, message: '请输入银行账号', trigger: 'blur' }],
	name: [{ required: true, message: '请输入厂商名称', trigger: 'blur' }],
	abbreviation: [{ required: true, message: '请输入厂商简称', trigger: 'blur' }],
	dutyParagraph: [{ required: true, message: '请输入税号', trigger: 'blur' }],
	address: [{ required: true, message: '请输入单位地址', trigger: 'blur' }],
	phone: [
		{ required: true, message: '请输入电话', trigger: 'blur' },
		{
			validator: validatePass,
			trigger: 'blur',
		},
	],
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
	{ prop: 'code', label: '厂商编码', minWidth: '140', fix: true },
	{ prop: 'name', label: '厂商名称', minWidth: '300', fix: true },
	{ prop: 'abbreviation', label: '厂商简称', minWidth: '140', fix: true },
	{ prop: 'dutyParagraph', label: '税号', minWidth: '260' },
	{ prop: 'bank', label: '开户银行', minWidth: '280' },
	{ prop: 'bankAccount', label: '银行账户', minWidth: '240' },
	{ prop: 'address', label: '单位地址', minWidth: '240' },
	{ prop: 'phone', label: '电话', minWidth: '180' },
	{ prop: 'createByName', label: '创建人', minWidth: '140' },
	{ prop: 'createAt', label: '创建时间', minWidth: '220' },
	{ prop: 'status', label: '状态', minWidth: '150' },
	{ prop: 'action', label: '操作', minWidth: '140' },
];
const manufacturerList = ref<any>([]);

const fetchManufacturerList = async () => {
	const { data } = await fetchManufacturerListApi();
	manufacturerList.value = data;
};
fetchManufacturerList();

const closeModal = () => {
	showModal.value = false;
	createParams.value = new InitializationCreateParams();
	ruleFormRef.value!.clearValidate();
};

const isNotEmpty = (value: string | number | null | undefined) => {
	return value !== null && value !== undefined && value !== '';
};

const submitForm = async (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	await formEl.validate(async (valid, fields) => {
		if (valid) {
			const { cloned } = useCloned(createParams.value);
			const data = await createManuFridgeFacturerApi(cloned.value);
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
	const data = await setManuFridgeFacturerDisableApi({ id: disableSelect.value.id });
	console.log(data);
	if (data.success) ElMessage.success('操作成功');
	fetchFridgeModelList();
};

const edit = (row: any) => {
	const { cloned } = useCloned(row);
	createParams.value = cloned.value;
	showModal.value = true;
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

const clickExport = () => {
	showExport.value = true;
};

const fetchFridgeModelList = async () => {
	loading.value = true;
	const { cloned } = useCloned(listQuery.value);
	const { data } = await fetchManuFridgeFacturerListApi(cloned.value);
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
