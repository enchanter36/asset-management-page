<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="flex items-center">
				<div class="title">备用金充值</div>
				<el-button type="info" size="small" @click="importFile">导入</el-button>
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
					<el-form-item label="选择组织">
						<el-cascader :options="options" :props="props" :show-all-levels="false" v-model="listQuery.ancestors" filterable clearable />
					</el-form-item>
					<el-form-item label="申请单号">
						<el-input v-model="listQuery.orderNo" :suffix-icon="Search" class="w100" placeholder="请输入申请单号" />
					</el-form-item>
					<el-form-item label="经销商账号">
						<el-input v-model="listQuery.ncDealerAccount" :suffix-icon="Search" class="w100" placeholder="请输入经销商账号" />
					</el-form-item>
					<el-form-item label="经销商名称">
						<el-input v-model="listQuery.ncDealerName" :suffix-icon="Search" class="w100" placeholder="请输入经销商名称" />
					</el-form-item>
					<el-form-item label="充值类型">
						<el-select v-model="listQuery.types" clearable placeholder="请选择充值类型" filterable multiple>
							<el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="充值日期">
						<el-date-picker
							v-model="listQuery.timeRange"
							value-format="YYYY-MM-DD  HH:mm:ss"
							type="datetimerange"
							format="YYYY-MM-DD  HH:mm:ss"
							:disabled-date="disableCurrent"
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
					show-overflow-tooltip
				>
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
			name="AMS经销商备用金充值记录.xls"
			:query="listQuery"
			:exportFuc="exportImprestListApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="showSuccess" title="提示" width="500">
			<div class="text-center">内容充值成功</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button type="primary" @click="showSuccess = false">我已知晓</el-button>
				</div>
			</template>
		</el-dialog>
		<el-dialog v-model="showImportFile" :close-on-click-modal="false" title="备用金充值-导入" width="40%" align-center>
			<div class="dhk">
				<div class="xiazai">
					<span>1、下载导入模板</span>
					<span @click="DownloadTemplate()">下载导入模板</span>
					<p>请按照导入模板的格式导入数据，模板的表头名称不可更改，列表头行不能删除。</p>
				</div>
				<div class="daoru my-5">
					<div class="flex items-center">
						<span>2、上传导入文件(大小不超过5M):</span>
						<el-input
							v-if="query.fileName"
							placeholder="请选择导入文件"
							v-model="query.fileName"
							style="width: 260px; padding-left: 5px; padding-right: 5px"
							:disabled="true"
						>
						</el-input>
						<el-upload
							ref="upload"
							:show-file-list="false"
							:action="apiUrl"
							class="upload-box"
							:headers="header"
							:limit="1"
							v-model:file-list="query.file"
							:multiple="false"
							accept=".xlsx, .xls"
							:on-exceed="handleExceed"
							:on-success="handleSuccess"
							:on-error="handleError"
							:before-upload="beforeAvatarUpload"
						>
							<el-button size="small" type="primary">浏览文件</el-button>
						</el-upload>
					</div>
					<p class="px-2" style="color: #a7a7a7">文件导入时根据经销商账号查找经销商，经销商名称仅有展示用处无任何校验</p>
					<div class="px-2 mt-4 text-red-500" v-if="query.msg">{{ query.msg }}</div>
				</div>
				<div class="nianfen">
					<span>3、点击导入按钮，数据即可导入系统</span>
				</div>
			</div>
			<template #footer>
				<div class="flex justify-center w-full">
					<el-button @click="cancelImport"> 取消 </el-button>
					<el-button :disabled="!query.fileName" type="primary" @click="confirmImport"> 导入 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="备用金充值">
import {
	fetchImprestListApi,
	exportImprestListApi,
	downloadImprestRechargeTemplateApi,
	importImprestRechargeTemplateApi,
} from '../../api/systemConfiguration';
import { configControllerGetDeptTree } from '../../api/common';
import { CascaderProps, UploadProps, genFileId, UploadInstance, ElMessage } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import dayjs from 'dayjs';
import utils from '/@/utils/index';
import { Local } from '/@/utils/storage';

class InitializationListQuery {
	/**
	 * 经销商备用金充值记录
	 */
	timeRange?: string[] | [] = [];
	/**
	 * 组织祖级列表
	 */
	ancestors?: string[] | number[] | string;
	/**
	 * 充值日期-开始 (yyyy-MM-dd)
	 */
	beginDate?: string;
	/**
	 * 充值日期-结束 (yyyy-MM-dd)
	 */
	endDate?: string;
	/**
	 * 经销商账号
	 */
	ncDealerAccount?: string | any = route.query.dealerAccount;
	/**
	 * nc经销商名称
	 */
	ncDealerName?: string;
	/**
	 * 申请单号
	 */
	orderNo?: string;
	pageNum?: number = 1;
	pageSize?: number = 20;
	/**
	 * 充值类型 1:备用金账余 2:备用金返利
	 */
	types?: number[];
}

const route = useRoute();
const upload = ref<UploadInstance>();
const header = {
	'Access-Token': `${Local.get('token')}`,
};
const showExport = ref<boolean>(false);
const loading = ref<boolean>(false);
const listQuery = ref(new InitializationListQuery());
const drawerShow = ref(false);
const showSuccess = ref(false);
const tableData = ref<any>([]);
const total = ref<number>(0);
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development' ? '/api/dealer-imprest/import/check' : import.meta.env.VITE_API_URL + 'dealer-imprest/import/check';
const column = [
	{ prop: 'rowNum', label: '序号', minWidth: '80' },
	{ prop: 'orderNo', label: '申请单号', minWidth: '220' },
	{ prop: 'ncDealerAccount', label: '经销商账号', minWidth: '160' },
	{ prop: 'ncDealerName', label: '经销商名称', minWidth: '140' },
	{ prop: 'typeDesc', label: '充值类型', minWidth: '140' },
	{ prop: 'amount', label: '充值金额(元)', minWidth: '150' },
	{ prop: 'createAt', label: '充值日期', minWidth: '220' },
	{ prop: 'operationAccount', label: '操作人账号', minWidth: '160' },
	{ prop: 'operationName', label: '操作人姓名', minWidth: '140' },
	{ prop: 'officeName', label: '营业所', minWidth: '180' },
	{ prop: 'departmentName', label: '营业部', minWidth: '160' },
	{ prop: 'partitionName', label: '大区', minWidth: '180' },
	{ prop: 'regionName', label: '战区', minWidth: '120' },
];
const query = ref<any>({
	fileName: '',
	file: [],
	msg: '',
});

const disableCurrent = (time: any) => {
	return time.getTime() > dayjs().subtract(0, 'day');
};
const typeOptions = [
	{ value: 1, label: '备用金账余' },
	{ value: 2, label: '备用金返利' },
];
const showImportFile = ref<boolean>(false);
const props: CascaderProps = {
	checkStrictly: true,
	label: 'deptName',
	value: 'ancestors',
	children: 'childrenVos',
};
const options = ref([]);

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

const clickExport = () => {
	showExport.value = true;
};

const importFile = () => {
	showImportFile.value = true;
};

const fetchImprestList = async () => {
	const { cloned } = useCloned(listQuery.value);
	if (cloned.value.timeRange && cloned.value.timeRange.length > 0) {
		cloned.value.beginDate = cloned.value.timeRange[0];
		cloned.value.endDate = cloned.value.timeRange[1];
	}
	if (cloned.value.ancestors && cloned.value.ancestors.length > 0) cloned.value.ancestors = cloned.value.ancestors[cloned.value.ancestors.length - 1];
	loading.value = true;
	delete cloned.value.timeRange;
	const { data } = await fetchImprestListApi(cloned.value);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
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

const reset = () => {
	listQuery.value = new InitializationListQuery();
	fetchImprestList();
};

const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: '',
	};
	configControllerGetDeptTree(params).then((res: { data: never[] }) => {
		options.value = res.data;
	});
};
getConfigControllerGetDeptTree();

const DownloadTemplate = async () => {
	const data = await downloadImprestRechargeTemplateApi();
	utils.exportDocument(data, '备用金充值导入模板.xlsx');
};

const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
	console.log(rawFile);
	if (rawFile.size / 1024 / 1024 > 5) {
		ElMessage.error('文件大小超过5MB!');
		return false;
	} else {
		query.value.fileName = rawFile.name;
		return true;
	}
};
const handleExceed: UploadProps['onExceed'] = (files) => {
	upload.value!.clearFiles();
	query.value = {
		fileName: '',
		file: [],
		msg: '',
	};
};

const handleError = (error: any) => {
	ElMessage.error(JSON.parse(error.message).message);
};

const handleSuccess = (response: any, file: any, fileList: any) => {
	if (!response.success) {
		query.value.fileName = '';
		query.value.file = [];
		query.value.msg = response.message;
		// ElMessage.error(response.message);
	} else {
		query.value.msg = '';
		ElMessage.success(response.message);
	}
};

const cancelImport = () => {
	query.value = {
		fileName: '',
		file: [],
		msg: '',
	};
	showImportFile.value = false;
};

const confirmImport = async () => {
	let formData = new FormData();
	formData.append('file', query.value.file[0].raw);
	try {
		await importImprestRechargeTemplateApi(formData);
		cancelImport();
		fetchImprestList();
		showSuccess.value = true;
	} catch {
		cancelImport();
	}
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
