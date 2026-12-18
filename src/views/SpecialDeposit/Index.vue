<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="flex items-center">
				<div class="title">经销商特例押金</div>
			</div>
			<div>
				<el-button v-if="userInfo.roleIds.includes(14) || userInfo.roleIds.includes(1)" class="m-1" @click="createDeposit">新建</el-button>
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
					<el-form-item label="申请单号">
						<el-input v-model="listQuery.orderNo" :suffix-icon="Search" class="w100" placeholder="请输入申请单号" />
					</el-form-item>
					<el-form-item label="层级">
						<el-select v-model="listQuery.level" clearable placeholder="请选择层级" filterable>
							<el-option :label="item.label" :value="item.value" v-for="item of levelOpt" :key="item.key" />
						</el-select>
					</el-form-item>
					<el-form-item label="编号">
						<el-input v-model="listQuery.targetCode" :suffix-icon="Search" class="w100" placeholder="请输入编号" />
					</el-form-item>
					<el-form-item label="名称">
						<el-input v-model="listQuery.targetName" :suffix-icon="Search" class="w100" placeholder="请输入名称" />
					</el-form-item>
					<el-form-item label="状态">
						<el-select v-model="listQuery.states" clearable placeholder="请选择状态" filterable multiple>
							<el-option label="待生效" :value="0" />
							<el-option label="生效中" :value="1" />
							<el-option label="已失效" :value="2" />
						</el-select>
					</el-form-item>
					<el-form-item label="生效日期">
						<el-date-picker
							v-model="listQuery.timeRange"
							value-format="YYYY-MM-DD"
							type="daterange"
							format="YYYY-MM-DD"
							:disabled-date="disableCurrent"
							range-separator="至"
							start-placeholder="开始时间"
							end-placeholder="结束时间"
						/>
					</el-form-item>
					<el-form-item label="失效日期">
						<el-date-picker
							v-model="listQuery.loseTimeRange"
							value-format="YYYY-MM-DD"
							type="daterange"
							format="YYYY-MM-DD"
							range-separator="至"
							start-placeholder="开始时间"
							end-placeholder="结束时间"
						/>
					</el-form-item>
				</el-form>
				<div class="drawer-footer">
					<el-button type="primary" @click="fetchImprestList">查询</el-button>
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
						<slot v-if="item.prop === 'orderNo'">
							<span class="link" @click="goDetail(scope.row)">{{ scope.row.orderNo }}</span>
						</slot>
						<slot v-else-if="item.prop === 'fileUrl'">
							<div class="link">
								<span v-if="!scope.row.fileUrl">暂无</span>
								<span
									v-else-if="scope.row.fileUrl?.includes('pdf')"
									@click="handlePreviewReceipt({ response: { data: scope.row[scope.column.property] } })"
								>
									{{ scope.row.fileUrl }}
								</span>
								<el-popover width="430" trigger="hover" v-else>
									<template #reference>
										<img
											@click="handlePreviewReceipt({ response: { data: scope.row[scope.column.property] } })"
											:src="scope.row.fileUrl"
											class="w-60px h-60px object-cover"
										/>
									</template>
									<img :src="scope.row.fileUrl" class="w-400px object-cover" alt="" />
								</el-popover>
							</div>
						</slot>
						<slot
							v-else-if="
								item.prop === 'actions' && scope.row.stateName === '待生效' && (userInfo.roleIds.includes(14) || userInfo.roleIds.includes(1))
							"
						>
							<span class="link" @click="edit(scope.row)">修改</span>
						</slot>
						<slot v-else>
							<span>{{ scope.row[scope.column.property] || '--' }}</span>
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
			name="经销商特例押金.xls"
			:query="listQuery"
			:exportFuc="exportDealerBorrowingDepositApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="showModal" :show-close="false" width="70%">
			<template #header="{ titleId, titleClass }">
				<div class="flex justify-between items-center">
					<h4 :id="titleId" :class="titleClass">{{ !createParams.id ? '新建' : '编辑' }}-经销商特例押金</h4>
					<div class="flex">
						<el-button type="info" @click="closeModal"> 取消 </el-button>
						<el-button v-if="!createParams.id" @click="resetModalForm"> 重置 </el-button>
						<el-button v-if="!createParams.id" @click="saveLocal"> 保存 </el-button>
						<el-button type="primary" @click="submitForm(ruleFormRef)"> 提交 </el-button>
					</div>
				</div>
			</template>
			<div class="max-h-70vh overflow-y-auto">
				<el-row>
					<el-form :inline="true" ref="ruleFormRef" :rules="rules" :model="createParams" label-width="auto">
						<el-form-item label="类型" prop="level">
							<el-select class="!w-200px" v-model="createParams.level" placeholder="请选择类型" @change="changeLevel">
								<el-option :label="item.label" :value="item.value" v-for="item of levelOpt" :key="item.key" />
							</el-select>
						</el-form-item>
						<el-form-item label="编号" prop="targetCode">
							<el-select-v2
								@change="chooseName"
								v-model="createParams.targetCode"
								:options="options"
								:props="codeProps"
								placeholder="请选择编号"
								filterable
							/>
						</el-form-item>
						<el-form-item label="经销商类型" v-if="createParams.level === 5">
							<span>{{ createParams.type || '--' }}</span>
						</el-form-item>
						<el-form-item label="名称" prop="targetName">
							<el-select-v2
								@change="chooseCode"
								v-model="createParams.targetName"
								:options="options"
								:props="nameProps"
								placeholder="请选择名称"
								filterable
							/>
						</el-form-item>
						<el-form-item label="失效时间" prop="deadTime">
							<el-date-picker
								:show-now="false"
								v-model="createParams.deadTime"
								type="datetime"
								class="!w-200px"
								format="YYYY-MM-DD HH:mm:ss"
								placeholder="请选择失效时间"
								value-format="YYYY-MM-DD HH:mm:ss"
								:disabled-date="createDisableCurrent"
							/>
						</el-form-item>
						<el-form-item label="上传附件">
							<el-upload
								:data="{ type: fileType }"
								:action="apiUrl"
								:headers="header"
								ref="uploadRef"
								class="w-full"
								:limit="1"
								:multiple="false"
								:on-preview="handlePreviewReceipt"
								:on-exceed="handleExceed"
								:on-error="handleError"
								v-model:file-list="fileList"
								:on-success="handleSuccess"
								:before-upload="beforeUpload"
								accept=".pdf,.jpg,.jpeg,.png"
							>
								<template #trigger>
									<el-button default="trigger" size="small" type="primary" plain>上传文件</el-button>
								</template>
							</el-upload>
						</el-form-item>
					</el-form>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
						:data="config"
						style="width: 100%"
						max-height="calc(100vh - 300px)"
					>
						<el-table-column show-overflow-tooltip type="index" label="序号" align="center" width="80"></el-table-column>
						<el-table-column show-overflow-tooltip prop="devSpecification" label="规格型号" align="center"> </el-table-column>
						<el-table-column prop="deposit" label="押金(元)" align="center" width="150">
							<template #default="scope">
								<span v-if="scope.$index === 0">{{ scope.row[scope.column.property] }}</span>
								<span v-else>
									<!-- @input.native="calcDeposit" -->
									<el-input-number
										@change="calcDeposit(scope.row)"
										:precision="0"
										:min="0"
										:controls="false"
										v-model="scope.row[scope.column.property]"
										class="!w-full"
										placeholder="请输入"
									>
									</el-input-number>
								</span>
							</template>
						</el-table-column>
						<el-table-column prop="oneYearDeposit" label="1年机(元)" align="center">
							<template #default="scope">
								<span v-if="scope.$index !== 0">
									{{ scope.row[scope.column.property] }}
								</span>
								<el-input-number
									v-else
									:precision="0"
									v-model="scope.row[scope.column.property]"
									:min="0"
									:max="100"
									@change="recalcDeposit"
									class="!w-full"
									controls-position="right"
								>
									<template #suffix>
										<span>%</span>
									</template>
								</el-input-number>
							</template>
						</el-table-column>
						<el-table-column prop="twoYearDeposit" label="2年机(元)" align="center">
							<template #default="scope">
								<span v-if="scope.$index !== 0">
									{{ scope.row[scope.column.property] }}
								</span>
								<el-input-number
									v-else
									:precision="0"
									v-model="scope.row[scope.column.property]"
									:min="0"
									:max="100"
									@change="recalcDeposit"
									class="!w-full"
									controls-position="right"
								>
									<template #suffix>
										<span>%</span>
									</template>
								</el-input-number>
							</template>
						</el-table-column>
						<el-table-column prop="threeYearDeposit" label="3年机(元)" align="center">
							<template #default="scope">
								<span v-if="scope.$index !== 0">
									{{ scope.row[scope.column.property] }}
								</span>
								<el-input-number
									v-else
									:precision="0"
									v-model="scope.row[scope.column.property]"
									:min="0"
									:max="100"
									@change="recalcDeposit"
									class="!w-full"
									controls-position="right"
								>
									<template #suffix>
										<span>%</span>
									</template>
								</el-input-number>
							</template>
						</el-table-column>
						<el-table-column prop="fourYearDeposit" label="4年机(元)" align="center">
							<template #default="scope">
								<span v-if="scope.$index !== 0">
									{{ scope.row[scope.column.property] }}
								</span>
								<el-input-number
									v-else
									:precision="0"
									v-model="scope.row[scope.column.property]"
									:min="0"
									:max="100"
									@change="recalcDeposit"
									class="!w-full"
									controls-position="right"
								>
									<template #suffix>
										<span>%</span>
									</template>
								</el-input-number>
							</template>
						</el-table-column>
						<el-table-column prop="otherDeposit" label="其他机(元)" align="center">
							<template #default="scope">
								<span v-if="scope.$index !== 0">
									{{ scope.row[scope.column.property] }}
								</span>
								<el-input-number
									v-else
									:precision="0"
									v-model="scope.row[scope.column.property]"
									:min="0"
									:max="100"
									@change="recalcDeposit"
									class="!w-full"
									controls-position="right"
								>
									<template #suffix>
										<span>%</span>
									</template>
								</el-input-number>
							</template>
						</el-table-column>
					</el-table>
				</el-row>
			</div>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="经销商特例押金">
import {
	fetchDealerBorrowingDepositListApi,
	exportDealerBorrowingDepositApi,
	createDealerBorrowingDepositApi,
	editDealerBorrowingDepositApi,
	commonApi,
	uploadDepositAttachments,
} from '/@/api/systemConfiguration';
import { Search } from '@element-plus/icons-vue';
import dayjs from 'dayjs';
import { useRouter } from 'vue-router';
import { useDepositStore } from '/@/stores/dealerDeposit';
import type { FormRules, FormInstance, UploadInstance } from 'element-plus';
import { Local } from '/@/utils/storage';
import { UploadProps, ElMessage } from 'element-plus';
import { fetchDepositWeightApi, fetchSpecialDepositDetailApi, createDepositWeightApi } from '/@/api/deposit';
import { configControllerAmsConfigSpecification } from '/@/api/PurchasingManagement';

const DepositStore = useDepositStore();

class InitializationListQuery {
	orderNo?: string = '';
	level?: number | undefined = undefined;
	pageNum?: number = 1;
	pageSize?: number = 20;
	states?: number[] = [0, 1];
	effectBeginTime?: string;
	effectEndTime?: string;
	targetName?: string | number;
	targetCode?: string | number;
	timeRange?: string[] | [] = [];
	loseTimeRange?: string[] | [] = [];
	deadBeginTime?: string;
	deadEndTime?: string;
}

class InitializationCreateParams {
	level?: number = 5;
	deadTime?: string = dayjs().format('YYYY-MM-DD') + ' 23:59:59';
	targetName?: string | number;
	targetCode?: string | number;
	targetId?: string | number;
	details?: any[];
	fileUrl?: string = '';
	id?: string | number = '';
	type?: string = '';
}

interface DepositItem {
	devSpecification?: string;
	deposit?: string | number;
	oneYearDeposit: number;
	twoYearDeposit: number;
	threeYearDeposit: number;
	fourYearDeposit: number;
	otherDeposit: number;
}

class SpecialDepositInitialization {
	devSpecification: string = '';
	deposit: string | number = '权重%';
	oneYearDeposit: number = 0;
	twoYearDeposit: number = 0;
	threeYearDeposit: number = 0;
	fourYearDeposit: number = 0;
	otherDeposit: number = 0;
	update(data: Partial<DepositItem>) {
		Object.assign(this, data);
	}
}

interface RuleForm {
	level?: number | undefined;
	deadTime?: string;
	targetName?: string | number;
	targetCode?: string | number;
	targetId?: string | number;
	fileUrl?: string;
}

const router = useRouter();
const config = ref<DepositItem[]>([new SpecialDepositInitialization()]);
const header = { 'Access-Token': `${Local.get('token')}` };
const fileType = ref<string | number>('');
const fileList = ref<any>([]);
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/config-controller/upload-attachment'
		: import.meta.env.VITE_API_URL + 'config-controller/upload-attachment';
const ruleFormRef = ref<FormInstance>();
const codeProps = ref<any>({
	label: 'code',
	value: 'code',
});
const nameProps = ref<any>({
	label: 'deptName',
	value: 'deptName',
});
const options = ref<any>([]);
const rules = reactive<FormRules<RuleForm>>({
	level: [{ required: true, message: '请选择层级', trigger: 'blur' }],
	deadTime: [
		{
			required: true,
			message: '请选择配置的失效时间',
			trigger: 'blur',
		},
		{
			validator: (_rule: any, _value: any, callback: any) => {
				const lastHour = dayjs().valueOf();
				const select = dayjs(createParams.value.deadTime).valueOf();
				const isBefore = dayjs(select).isBefore(dayjs(lastHour));
				if (isBefore) {
					return callback(new Error('不能选择历史日期'));
				} else {
					return callback();
				}
			},
			trigger: ['blur', 'change'],
		},
	],
	targetName: [
		{
			required: true,
			message: '请选择名称',
			trigger: 'blur',
		},
	],
	targetCode: [
		{
			required: true,
			message: '请选择编号',
			trigger: 'blur',
		},
	],
});
const levelOpt = [
	{ label: '战区', value: 1, key: 'get-all-sales-region' },
	{ label: '大区', value: 2, key: 'get-all-sales-partition' },
	{ label: '营业部', value: 3, key: 'get-all-sales-department' },
	{ label: '营业所', value: 4, key: 'get-all-sales-office' },
	{ label: '经销商', value: 5, key: 'get-dealer-info' },
];
const userInfo = Local.get('userInfo');
const showExport = ref<boolean>(false);
const showModal = ref<boolean>(false);
const loading = ref<boolean>(false);
const uploadRef = ref<UploadInstance>();
const listQuery = ref(new InitializationListQuery());
const createParams = ref(new InitializationCreateParams());
const drawerShow = ref(false);
const tableData = ref<any>([]);
const total = ref<number>(0);
const column = [
	{ prop: 'rowNum', label: '序号', minWidth: '80', fix: true },
	{ prop: 'orderNo', label: '申请单号', minWidth: '240', fix: true },
	{ prop: 'stateName', label: '状态', minWidth: '160' },
	{ prop: 'levelName', label: '层级', minWidth: '140' },
	{ prop: 'targetCode', label: '编号', minWidth: '140' },
	{ prop: 'targetName', label: '名称', minWidth: '150' },
	{ prop: 'fileUrl', label: '附件', minWidth: '220' },
	{ prop: 'deadTime', label: '失效日期', minWidth: '220' },
	{ prop: 'createUserName', label: '创建人', minWidth: '140' },
	{ prop: 'createAt', label: '创建时间', minWidth: '220' },
	{ prop: 'effectUserName', label: '生效人', minWidth: '160' },
	{ prop: 'effectTime', label: '生效时间', minWidth: '220' },
	{ prop: 'actions', label: '操作', minWidth: '160' },
];

const calcDeposit = useDebounceFn((data: any) => {
	data.oneYearDeposit = Math.round(data.deposit * config.value[0].oneYearDeposit * 0.01);
	data.twoYearDeposit = Math.round(data.deposit * config.value[0].twoYearDeposit * 0.01);
	data.threeYearDeposit = Math.round(data.deposit * config.value[0].threeYearDeposit * 0.01);
	data.fourYearDeposit = Math.round(data.deposit * config.value[0].fourYearDeposit * 0.01);
	data.otherDeposit = Math.round(data.deposit * config.value[0].otherDeposit * 0.01);
}, 100);

const recalcDeposit = () => {
	if (config.value.length >= 2) {
		for (let i = 1; i < config.value.length; i++) {
			const item = config.value[i];
			item.oneYearDeposit = Math.round(item.deposit * config.value[0].oneYearDeposit * 0.01);
			item.twoYearDeposit = Math.round(item.deposit * config.value[0].twoYearDeposit * 0.01);
			item.threeYearDeposit = Math.round(item.deposit * config.value[0].threeYearDeposit * 0.01);
			item.fourYearDeposit = Math.round(item.deposit * config.value[0].fourYearDeposit * 0.01);
			item.otherDeposit = Math.round(item.deposit * config.value[0].otherDeposit * 0.01);
		}
	}
};

const disableCurrent = (time: any) => {
	return time.getTime() > dayjs().subtract(0, 'day');
};

const createDisableCurrent = (time: any) => {
	return time.getTime() <= dayjs().subtract(0, 'day');
};

const createDeposit = async () => {
	await fetchDealerBorrowingDepositConfig();
	// const { data } = await commonApi('get-all-sales-region');
	const { data } = await commonApi('get-dealer-info');
	nameProps.value = {
		label: 'name',
		value: 'name',
	};
	codeProps.value = {
		label: 'code',
		value: 'code',
	};
	options.value = data;
	// console.log(Local.get('defaultDeposit'));
	const formerData = Local.get('specialDeposit');
	if (formerData && formerData.arr.length >= 1) {
		config.value = formerData.arr;
		if (formerData.form) {
			fileType.value = formerData.form.fileType;
			fileList.value = formerData.form.fileList;
			createParams.value = formerData.form.createParams;
		}
	} else {
		fetchDepositWeight();
	}
	showModal.value = true;
};

const fetchDepositWeight = async (repeat = false) => {
	const { data } = await fetchDepositWeightApi({ type: 2 });
	config.value.unshift({
		oneYearDeposit: data ? data.oneYearRatio : 0,
		twoYearDeposit: data ? data.twoYearRatio : 0,
		threeYearDeposit: data ? data.threeYearRatio : 0,
		fourYearDeposit: data ? data.fourYearRatio : 0,
		otherDeposit: data ? data.otherRatio : 0,
		deposit: '权重%',
	});
	// if (repeat) {
	// 	config.value.unshift({
	// 		oneYearDeposit: data ? data.oneYearRatio : 0,
	// 		twoYearDeposit: data ? data.twoYearRatio : 0,
	// 		threeYearDeposit: data ? data.threeYearRatio : 0,
	// 		fourYearDeposit: data ? data.fourYearRatio : 0,
	// 		otherDeposit: data ? data.otherRatio : 0,
	// 		deposit: '权重%',
	// 	});
	// } else {
	// 	config.value.unshift({
	// 		oneYearDeposit: data ? data.oneYearRatio : 0,
	// 		twoYearDeposit: data ? data.twoYearRatio : 0,
	// 		threeYearDeposit: data ? data.threeYearRatio : 0,
	// 		fourYearDeposit: data ? data.fourYearRatio : 0,
	// 		otherDeposit: data ? data.otherRatio : 0,
	// 		deposit: '权重%',
	// 	});
	// }

	console.log(config.value, 12);
	if (data) {
		recalcDeposit();
	}
	// const initData = new SpecialDepositInitialization();
	// initData.update({
	// 	oneYearDeposit: data.oneYearRatio,
	// 	twoYearDeposit: data.twoYearRatio,
	// 	threeYearDeposit: data.threeYearRatio,
	// 	fourYearDeposit: data.fourYearRatio,
	// 	otherDeposit: data.otherRatio,
	// });
};

const chooseName = () => {
	const targetCode = createParams.value.targetCode;
	if (targetCode) {
		const select = options.value.filter((item: any) => item.code === targetCode);
		// 选择编号后  默认选中对应的名称
		if (select.length !== 0) {
			if (createParams.value.level === 5) {
				createParams.value.targetName = select[0].name;
			} else {
				createParams.value.targetName = select[0].deptName;
			}
			createParams.value.targetId = select[0].id;
			createParams.value.type = select[0].type;
		}
	}
};

const chooseCode = () => {
	const targetName = createParams.value.targetName;
	console.log(targetName);
	if (targetName) {
		const select = options.value.filter((item: any) => (createParams.value.level !== 5 ? item.deptName === targetName : item.name === targetName));
		if (select.length !== 0) {
			createParams.value.targetCode = select[0].code;
			createParams.value.targetId = select[0].id;
			createParams.value.type = select[0].type;
		}
	}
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

const handleExceed: UploadProps['onExceed'] = async (files) => {
	if (!files[0].type.includes('image') && !files[0].type.includes('pdf')) {
		ElMessage.error('请上传图片或PDF!');
		return;
	}
	uploadRef.value!.clearFiles();
	fileType.value = '';
	fileList.value = [];
	const formData = new FormData();
	formData.append('file', files[0]);
	if (files[0].type.includes('pdf')) {
		formData.append('type', 0);
	} else if (files[0].type.includes('image')) {
		formData.append('type', 1);
	}
	const { data } = await uploadDepositAttachments(formData);
	fileList.value.push({
		response: { data },
		raw: files[0],
		percentage: 100,
		status: 'success',
		name: files[0].name,
	});
};

const handlePreviewReceipt = (uploadFile: any) => window.open(uploadFile.response ? uploadFile.response.data : uploadFile.data);

const fetchDealerBorrowingDepositConfig = async () => {
	const { data } = await configControllerAmsConfigSpecification();
	config.value = data.map((item: any) => {
		return {
			deposit: 0,
			oneYearDeposit: 0,
			twoYearDeposit: 0,
			threeYearDeposit: 0,
			fourYearDeposit: 0,
			otherDeposit: 0,
			devSpecification: item,
		};
	});
};

const edit = async (data?: any) => {
	console.log(data);
	if (data) {
		createParams.value.deadTime = data.deadTime;
		createParams.value.level = data.level;
		createParams.value.targetName = data.targetName;
		createParams.value.targetCode = data.targetCode;
		createParams.value.targetId = data.targetId;
		createParams.value.id = data.id;
		createParams.value.type = data.dealerType;
		if (data.level === 5) {
			// 经销商的不一样 经销商是 account 和dealerName
			nameProps.value = {
				label: 'name',
				value: 'name',
			};
			codeProps.value = {
				label: 'code',
				value: 'code',
			};
		} else {
			nameProps.value = {
				label: 'deptName',
				value: 'deptName',
			};
		}
		const url = levelOpt.filter((item) => item.value === data.level)[0].key;
		const { data: opt } = await commonApi(url);
		options.value = opt;
		createParams.value.details = data.detailsVos;
		createParams.value.fileUrl = data.fileUrl;
		if (data.fileUrl) fileList.value = [{ response: { data: data.fileUrl }, percentage: 100, status: 'success', name: data.fileUrl }];
		console.log(data);
	}
	await fetchDealerBorrowingDepositConfig();
	const { data: detail } = await fetchSpecialDepositDetailApi({ id: data.id });
	console.log(detail);
	config.value = detail;
	config.value.unshift({
		oneYearDeposit: 0,
		twoYearDeposit: 0,
		threeYearDeposit: 0,
		fourYearDeposit: 0,
		otherDeposit: 0,
		deposit: '权重%',
		devSpecification: '',
	});
	console.log(config.value, 12);
	// recalcDeposit();
	// fetchDepositWeight();
	showModal.value = true;
	// config.value = data.detailsVos.map((item: { devSpecification: any }) => {
	// 	return {
	// 		...item,
	// 		specification: item.devSpecification,
	// 	};
	// });
};
// const code = computed({
// 	get() {
// 		if (listQuery.value.level === 5) {
// 			return listQuery.value.account;
// 		} else {
// 			return listQuery.value.code;
// 		}
// 	},
// 	set(value) {
// 		if (listQuery.value.level === 5) {
// 			listQuery.value.account = value;
// 			listQuery.value.code = '';
// 		} else {
// 			listQuery.value.account = '';
// 			listQuery.value.code = value;
// 		}
// 	},
// });

// const name = computed({
// 	get() {
// 		if (listQuery.value.level === 5) {
// 			return listQuery.value.dealerName;
// 		} else {
// 			return listQuery.value.deptName;
// 		}
// 	},
// 	set(value) {
// 		if (listQuery.value.level === 5) {
// 			listQuery.value.deptName = '';
// 			listQuery.value.dealerName = value;
// 		} else {
// 			listQuery.value.dealerName = '';
// 			listQuery.value.deptName = value;
// 		}
// 	},
// });

const closeModal = () => {
	showModal.value = false;
	fileType.value = '';
	fileList.value = [];
	createParams.value = new InitializationCreateParams();
	ruleFormRef.value!.clearValidate();
};

const submitForm = async (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	await formEl.validate(async (valid, fields) => {
		if (valid) {
			createParams.value.details = config.value;
			const { cloned } = useCloned(createParams.value);
			cloned.value.details = cloned.value.details?.map((item: any) => ({
				devSpecification: item.devSpecification,
				oneYearDeposit: item.oneYearDeposit,
				twoYearDeposit: item.twoYearDeposit,
				threeYearDeposit: item.threeYearDeposit,
				fourYearDeposit: item.fourYearDeposit,
				otherDeposit: item.otherDeposit,
				deposit: item.deposit,
				id: item.id,
			}));
			const select = options.value.filter((item: any) => item.id === cloned.value.targetCode);
			if (select.length !== 0) {
				cloned.value.targetId = select[0].id;
				if (cloned.value.level === 5) {
					// 经销商的不一样 经销商是 account 和dealerName
					cloned.value.targetCode = select[0].account;
					cloned.value.targetName = select[0].name;
				} else {
					cloned.value.targetCode = select[0].code;
					cloned.value.targetName = select[0].deptName;
				}
			}
			if (fileList.value.length !== 0) {
				cloned.value.fileUrl = fileList.value[0].response.data;
			} else {
				cloned.value.fileUrl = '';
			}
			const obj = {
				type: 2,
				oneYearRatio: cloned.value.details[0].oneYearDeposit,
				twoYearRatio: cloned.value.details[0].twoYearDeposit,
				threeYearRatio: cloned.value.details[0].threeYearDeposit,
				fourYearRatio: cloned.value.details[0].fourYearDeposit,
				otherRatio: cloned.value.details[0].otherDeposit,
			};
			console.log(obj);
			console.log(cloned.value);
			await createDepositWeightApi(obj);
			if (!cloned.value.id) {
				cloned.value.details = cloned.value.details?.slice(1);
				const data = await createDealerBorrowingDepositApi(cloned.value);
				if (data.success) {
					closeModal();
					fetchImprestList();
				}
			} else {
				cloned.value.details = cloned.value.details?.slice(1);
				console.log(cloned.value);
				const data = await editDealerBorrowingDepositApi(cloned.value);
				if (data.success) {
					closeModal();
					fetchImprestList();
				}
			}
		} else {
			console.log('error submit!', fields);
		}
	});
};

const goDetail = (data: any) => {
	DepositStore.save(data);
	router.push(`/specialDeposit/detail/${data.id}`);
};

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
				key !== 'pageSize' &&
				key !== 'beginDate' &&
				key !== 'endDate'
			) {
				nonEmptyCount++;
			}
		}
	}
	return nonEmptyCount;
});

const changeLevel = async (key: number) => {
	createParams.value.targetCode = '';
	createParams.value.targetName = '';
	const url = levelOpt.filter((item: any) => item.value === key)[0].key;
	const { data } = await commonApi(url);
	options.value = data;
	if (url === 'get-dealer-info') {
		// 经销商的不一样 经销商是 account 和dealerName
		nameProps.value = {
			label: 'name',
			value: 'name',
		};
		codeProps.value = {
			label: 'code',
			value: 'code',
		};
	} else {
		nameProps.value = {
			label: 'deptName',
			value: 'deptName',
		};
	}
	console.log(data);
	// const {data} = await
};

const clickExport = () => {
	showExport.value = true;
};

const fetchImprestList = async () => {
	const { cloned } = useCloned(listQuery.value);
	if (cloned.value.timeRange && cloned.value.timeRange.length > 0) {
		cloned.value.effectBeginTime = cloned.value.timeRange[0];
		cloned.value.effectEndTime = cloned.value.timeRange[1];
	}
	if (cloned.value.loseTimeRange && cloned.value.loseTimeRange.length > 0) {
		cloned.value.deadBeginTime = cloned.value.loseTimeRange[0];
		cloned.value.deadEndTime = cloned.value.loseTimeRange[1];
	}
	loading.value = true;
	delete cloned.value.timeRange;
	delete cloned.value.loseTimeRange;
	const { data } = await fetchDealerBorrowingDepositListApi(cloned.value);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
	drawerShow.value = false;
};

fetchImprestList();

const handleSizeChange = (page: any, type?: string) => {
	if (type) {
		listQuery.value.pageSize = page;
	} else {
		listQuery.value.pageNum = page;
	}
	fetchImprestList();
};

const resetModalForm = async () => {
	const id = createParams.value.id;
	createParams.value = new InitializationCreateParams();
	uploadRef.value!.clearFiles();
	fileType.value = '';
	fileList.value = [];
	if (id) createParams.value.id = id;
	console.log(createParams.value);
	if (createParams.value.id) {
		edit();
	} else {
		await fetchDealerBorrowingDepositConfig();
		fetchDepositWeight(true);
	}
	ruleFormRef.value!.clearValidate();
	// fetchDealerBorrowingDepositConfig()
	// fetchImprestList();
};

const reset = async () => {
	Object.assign(listQuery.value, new InitializationListQuery());
	fetchImprestList();
};

const saveLocal = () => {
	console.log(config.value);
	Local.set('specialDeposit', {
		arr: config.value,
		form: {
			createParams: createParams.value,
			fileType: fileType.value,
			fileList: fileList.value,
		},
	});
};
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
}
.look-button {
	color: #0091ff;
	cursor: pointer;
}
</style>
<style>
.table-header-dongxiao-class-rowIndex1 {
	background: #f9f9f9 !important;
}
.table-header-dongxiao-class-name0 {
	background: #eaf6ff !important;
}
.table-header-dongxiao-class-name1 {
	background: #eaf6ff !important;
}
.table-header-dongxiao-class-name2 {
	background: #f7dddd !important;
}
.table-header-dongxiao-class-name3 {
	background: #fcecd6 !important;
}
.table-header-dongxiao-class-name4 {
	background: #e9f2f5 !important;
}
.table-header-dongxiao-class-name5 {
	background: #e2efda !important;
}
.table-header-dongxiao-class-name6 {
	background: #eaeaea !important;
}
.table-header-dongxiao-class-name7 {
	background: #f7fffe !important;
}
.success-row {
	background: #fff7f7 !important;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
.xiazai span {
	padding: 5px 10px;
}

.xiazai span:nth-child(2) {
	color: white;
	background-color: #ff0005;
	border-radius: 5px;
	cursor: pointer;
}

.xiazai p {
	margin-top: 4px;
	padding: 7px 10px;
	color: #a7a7a7;
}

.nianfen {
	margin-top: 20px;
}

.nianfen span {
	padding: 5px 10px;
}

.daoru span {
	padding: 5px 10px;
}

.daoru span:nth-child(2) {
	color: white;
	background-color: #bb1b1b;
	border-radius: 5px;
	cursor: pointer;
}
</style>
