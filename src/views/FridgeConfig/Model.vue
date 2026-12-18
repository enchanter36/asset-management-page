<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="flex items-center">
				<div class="title">产品型号</div>
			</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport">导出</el-button>
				<el-button type="primary" @click="showModal = true;isEdit=false" v-if="userInfo.roleIds.includes(14) || userInfo.roleIds.includes(1)">新建</el-button>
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
					<el-form-item label="品牌">
						<el-select multiple v-model="listQuery.brandList" multi clearable placeholder="请选择品牌" filterable>
							<el-option :label="item" :value="item" v-for="item of brand" :key="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="柜型">
						<el-select multiple v-model="listQuery.cabinetTypeList" clearable placeholder="请选择柜型" filterable>
							<el-option :label="item" :value="item" v-for="item of cabinetTypeList" :key="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="产品型号">
						<el-input v-model="listQuery.model" class="w100" placeholder="产品型号" />
					</el-form-item>
					<el-form-item label="规格型号">
						<el-select multiple v-model="listQuery.specificationList" clearable placeholder="请选择规格型号" filterable>
							<el-option :label="item" :value="item" v-for="item of specificationList" :key="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="冰箱类型">
						<el-select multiple v-model="listQuery.typeList" clearable placeholder="请选择冰箱类型" filterable>
							<el-option :label="item" :value="item" v-for="item of deviceTypeList" :key="item" />
						</el-select>
					</el-form-item>
          <el-form-item label="是否允许提报">
            <el-select v-model="listQuery.reportFlag" clearable placeholder="是否允许提报">
              <el-option label="是" :value="1"></el-option>
              <el-option label="否" :value="0"></el-option>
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
				:default-sort="{ prop: 'model', order: 'ascending' }"
				@sort-change="sortChange"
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
					:sortable="item.sortable ? 'custom' : false"
					show-overflow-tooltip
				>
					<template #default="scope">
						<slot v-if="item.prop === 'orderNo'">
							<span class="link" @click="goDetail(scope.row)">{{ scope.row.orderNo }}</span>
						</slot>
						<slot v-else-if="item.label.includes('图片') || item.label.includes('照片')">
							<el-popover :width="400">
								<template #reference>
									<img :src="scope.row[scope.column.property]" alt="" class="w-100px h-100px cursor-pointer" />
								</template>
								<img :src="scope.row[scope.column.property]" alt="" class="cursor-pointer object-cover w-full" />
							</el-popover>
						</slot>
						<slot v-else>
							<span>{{ isNotEmpty(scope.row[scope.column.property]) ? scope.row[scope.column.property] : '--' }}</span>
						</slot>
					</template>
				</el-table-column>
        <el-table-column label="操作" min-width="130" fixed="right">
          <template #default="{row}">
            <el-button v-if="userInfo.roleIds.includes(14) || userInfo.roleIds.includes(1)" link type="primary" style="color: #0091FF;" @click="openEdit(row)">编辑</el-button>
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
			name="AMS冰箱产品型号-产品型号.xls"
			:query="listQuery"
			:exportFuc="exportFridgeModelList"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog width="40%" v-model="showModal" @close="closeModal" :show-close="false" :title="(isEdit?'编辑':'新建')+'-产品型号'">
			<template #footer>
				<div>
					<el-button type="info" @click="closeModal"> 取消 </el-button>
					<el-button type="primary" @click="submitForm(ruleFormRef)"> 保存 </el-button>
				</div>
			</template>
			<el-row :gutter="20">
				<el-col :span="12">
					<el-form ref="ruleFormRef" :rules="rules" :model="createParams" label-width="auto">
						<el-form-item label="品牌" prop="brand">
							<el-select v-model="createParams.brand" placeholder="请选择品牌">
								<el-option :label="item" :value="item" v-for="item of brand" :key="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="规格型号" prop="specification">
							<el-select v-model="createParams.specification" placeholder="请选择规格型号">
								<el-option :label="item" :value="item" v-for="item of specificationList" :key="item" />
							</el-select>
						</el-form-item>
            <el-form-item label="是否允许提报" prop="reportFlag">
              <el-select v-model="createParams.reportFlag" placeholder="是否允许提报">
                <el-option label="是" :value="1"></el-option>
                <el-option label="否" :value="0"></el-option>
              </el-select>
            </el-form-item>
						<el-form-item label="柜型" prop="cabinetType">
							<el-select v-model="createParams.cabinetType" placeholder="请选择柜型">
								<el-option :label="item" :value="item" v-for="item of cabinetTypeList" :key="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="冰箱类型">
							<el-input disabled maxlength="30" class="w100" :placeholder="specification" />
						</el-form-item>
						<el-form-item label="产品陈列种类" prop="objectCategory">
							<el-input-number class="w100" :max="500" v-model="createParams.objectCategory" :min="0" placeholder="请输入产品陈列种类" />
						</el-form-item>
						<el-form-item label="产品陈列排面" prop="objectDisplay">
							<el-input-number class="w100" :max="500" v-model="createParams.objectDisplay" :min="0" placeholder="请输入产品陈列排面" />
						</el-form-item>
					</el-form>
				</el-col>
				<el-col :span="12" class="!pl-5">
					<el-form label-width="auto">
						<el-form-item :label="item.name" v-for="(item, index) of photoUploaders" :key="item.key">
							<el-upload
								:data="{ type: 1 }"
								:action="apiUrl"
								:headers="header"
								:ref="(el:any) => (uploadRefs[index] = el)"
								class="w-full"
								:limit="1"
								:multiple="false"
								:on-preview="handlePreviewReceipt"
								:on-exceed="(files: any,uploadFiles:any)=>{handleExceed(files,uploadFiles,index)}"
								:on-error="handleError"
								v-model:file-list="item.list"
								:on-success="handleSuccess"
								:before-upload="beforeUpload"
								accept=".jpg,.jpeg,.png"
							>
								<template #trigger>
									<el-button default="trigger" size="small" type="primary" plain>上传文件</el-button>
								</template>
							</el-upload>
						</el-form-item>
					</el-form>
				</el-col>
			</el-row>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="产品型号">
import {
  fetchFridgeModelListApi,
  exportFridgeModelList,
  fetchBrandListApi,
  fetchTypeListApi,
  fetchSpecificationListApi,
  fetchDeviceTypeListApi,
  createFridgeModelApi,
  uploadFridgeModelPicsApi, editFridgeModelApi,
} from '/@/api/fridgeConfig';
import { useRouter } from 'vue-router';
import { useDepositStore } from '/@/stores/dealerDeposit';
import type { FormRules, FormInstance, UploadInstance } from 'element-plus';
import { Local } from '/@/utils/storage';
import { UploadProps, ElMessage } from 'element-plus';

const DepositStore = useDepositStore();

class InitializationListQuery {
	pageNum?: number = 1;
	pageSize?: number = 20;
	brandList?: string[] = [];
	cabinetTypeList?: string[] = [];
	specificationList?: string[] = [];
	typeList?: string[] = [];
	model?: string = '';
  orderFlag?: number = 1;
  reportFlag: number|null = null;
}

class InitializationCreateParams {
	brand?: string = '';
	cabinetType?: string = '';
	controllerType?: string = '';
	detailImageUrl?: string = '';
	dimensionImageUrl?: string = '';
	frontViewUrl?: string = '';
	imageUrl?: string = '';
	model?: string = '';
	objectCategory?: number = 0;
	objectDisplay?: number = 0;
	prototypeUrl?: string = '';
	specification?: string = '';
  reportFlag?: string = '';
}

interface RuleForm {
	brand?: string;
	cabinetType?: string;
	controllerType?: string;
	detailImageUrl?: string;
	dimensionImageUrl?: string;
	frontViewUrl?: string;
	imageUrl?: string;
	model?: string;
	objectCategory?: string;
	objectDisplay?: string;
	prototypeUrl?: string;
	specification?: string;
}

const router = useRouter();
const header = { 'Access-Token': `${Local.get('token')}` };
const fileList = ref<any>([]);
const brand = ref<any>([]);
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/config-controller/upload-attachment'
		: import.meta.env.VITE_API_URL + 'config-controller/upload-attachment';
const ruleFormRef = ref<FormInstance>();
const userInfo = Local.get('userInfo');
const rules = reactive<FormRules<RuleForm>>({
	brand: [{ required: true, message: '请选择品牌', trigger: 'blur' }],
	cabinetType: [{ required: true, message: '请选择柜型', trigger: 'blur' }],

	// detailImageUrl: [{ required: true, message: '请上传详情图片', trigger: 'blur' }],
	// dimensionImageUrl: [{ required: true, message: '请上传尺寸图片', trigger: 'blur' }],
	// frontViewUrl: [{ required: true, message: '请上传正面图片', trigger: 'blur' }],
	// imageUrl: [{ required: true, message: '请上传图片', trigger: 'blur' }],
  reportFlag: [{ required: true, message: '请选择是否允许提报', trigger: 'blur' }],
	model: [{ required: true, message: '请选择品牌和规格型号', trigger: 'blur' }],
	objectCategory: [{ required: true, message: '请输入产品陈列种类', trigger: 'blur' }],
	objectDisplay: [{ required: true, message: '请输入产品陈列排面', trigger: 'blur' }],
	// prototypeUrl: [{ required: true, message: '请上传原图照片', trigger: 'blur' }],
	specification: [{ required: true, message: '请选择规格型号', trigger: 'blur' }],
});
const showExport = ref<boolean>(false);
const showModal = ref<boolean>(false);
const loading = ref<boolean>(false);
const uploadRefs = ref<any>([]);
const listQuery = ref(new InitializationListQuery());
const createParams = ref(new InitializationCreateParams());
const drawerShow = ref(false);
const tableData = ref<any>([]);
const total = ref<number>(0);
const column = [
	{ prop: 'model', label: '产品型号', minWidth: '260', sortable: true, fix: true },
	{ prop: 'brand', label: '品牌', minWidth: '140' },
	{ prop: 'specification', label: '规格型号', minWidth: '200' },
	{ prop: 'reportFlagStr', label: '是否允许提报', minWidth: '200' },
	{ prop: 'cabinetType', label: '柜型', minWidth: '140' },
	{ prop: 'type', label: '冰箱类型', minWidth: '120' },
	// { prop: 'controllerType', label: '控制器版本', minWidth: '140' },
  { prop: 'frontViewUrl', label: '正面图片', minWidth: '150' },
  { prop: 'dimensionImageUrl', label: '尺寸图片', minWidth: '150' },
  { prop: 'prototypeUrl', label: '摆放照片', minWidth: '150' },
	{ prop: 'detailImageUrl', label: '详情图片', minWidth: '150' },
	{ prop: 'objectCategory', label: '产品陈列种类', minWidth: '150' },
	{ prop: 'objectDisplay', label: '产品陈列排面', minWidth: '150' },
	{ prop: 'createByName', label: '创建人', minWidth: '140' },
	{ prop: 'createAt', label: '创建日期', minWidth: '220' },
];
const cabinetTypeList = ref<any>([]);
const specificationList = ref<any>([]);
const deviceTypeList = ref<any>([]);
const photoUploaders = ref<any>([
  { name: '正面图片', key: 'frontViewUrl', list: [] },
  { name: '尺寸图片', key: 'dimensionImageUrl', list: [] },
  { name: '摆放照片', key: 'prototypeUrl', list: [] },
	{ name: '详情图片', key: 'detailImageUrl', list: [] },
  // { name: '图片', label: 'imageUrl', list: [] },

]);

const specification = computed(() => {
	return '今麦郎' + createParams.value.brand + createParams.value.specification;
});

watch(
	() => specification.value,
	() => {
		createParams.value.model = specification.value;
	}
);
const isEdit=ref(false)
const openEdit=(row:any)=>{
  isEdit.value=true
  showModal.value=true;
  createParams.value=row
  photoUploaders.value.forEach(item=>{
    item.list = [{
      name: item.name,
      url: row[item.key],
      status: 'success',
      response: {
        data: row[item.key],
        code: 200
      },
      uid: Date.now() + Math.random(),
    }];
  })
}
const fetchBrandList = async () => {
	const { data } = await fetchBrandListApi();
	brand.value = data;
};
fetchBrandList();

const fetchTypeList = async () => {
	const { data } = await fetchTypeListApi();
	cabinetTypeList.value = data;
};
fetchTypeList();

const fetchSpecificationList = async () => {
	const { data } = await fetchSpecificationListApi();
	specificationList.value = data;
};
fetchSpecificationList();

const fetchDeviceTypeList = async () => {
	const { data } = await fetchDeviceTypeListApi();
	deviceTypeList.value = data;
};
fetchDeviceTypeList();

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
	if (!rawFile.type.includes('image')) {
		ElMessage.error('请上传图片!');
		return false;
	} else {
		return true;
	}
};

const handleExceed = async (files: any, _: any, index: number) => {
	if (!files[0].type.includes('image')) {
		ElMessage.error('请上传图片!');
		return;
	}
	uploadRefs.value[index]!.clearFiles();
	fileList.value = [];
	const formData = new FormData();
	formData.append('file', files[0]);
	formData.append('type', 1);
	const { data } = await uploadFridgeModelPicsApi(formData);
	photoUploaders.value[index].list.push({
		response: { data },
		raw: files[0],
		percentage: 100,
		status: 'success',
		name: files[0].name,
	});
};

const isNotEmpty = (value: string | number | null | undefined) => {
	return value !== null && value !== undefined && value !== ""
};

const handlePreviewReceipt = (uploadFile: any) => window.open(uploadFile.response ? uploadFile.response.data : uploadFile.data);

const closeModal = () => {
	showModal.value = false;
	photoUploaders.value.forEach((element: { list: never[] }) => {
		element.list = [];
	});
	createParams.value = new InitializationCreateParams();
	ruleFormRef.value!.clearValidate();
};

const sortChange = async ({ order }) => {
	listQuery.value.pageNum = 1;
	listQuery.value.flag = order === 'descending' ? 2 : order === 'ascending' ? 1 : 3;
	fetchFridgeModelList();
};

const submitForm = async (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	console.log(createParams.value);
	await formEl.validate(async (valid, fields) => {
		if (valid) {
			const pics = photoUploaders.value.flatMap((item: { list: any[] }) =>
				item.list.map((subItem: { response: { data: any } }) => subItem.response.data)
			);

      if (pics.length > 0) createParams.value.frontViewUrl = pics[0];
			if (pics.length > 1) createParams.value.dimensionImageUrl = pics[1];
      if (pics.length > 2) createParams.value.prototypeUrl = pics[2];
      if (pics.length > 3) createParams.value.detailImageUrl = pics[3];
			// if (pics.length > 3) createParams.value.imageUrl = pics[3];

			console.log(createParams.value);
      let data:any={}
      if(isEdit.value){
        data = await editFridgeModelApi(createParams.value);
      }else{
        data = await createFridgeModelApi(createParams.value);
      }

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

const goDetail = (data: any) => {
	DepositStore.save(data);
	router.push(`/depositRuleConfiguration/dealerBorrowingDeposit/detail/${data.id}`);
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
				key !== 'pageSize'&&key!=='orderFlag'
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
	const { data } = await fetchFridgeModelListApi(listQuery.value);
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
