<template>
	<div class="">
		<!-- 采购申请 -->
		<div class="flex align-content page-header">
			<div class="title">采购申请</div>
			<!-- <el-button type="primary" size="small">申请</el-button> -->
			<el-button type="info" size="small" @click="daoru()">导入</el-button>
		</div>
		<!-- 搜索功能 -->
		<PageMain>
			<el-row>
				<el-col :span="20">
					<el-input v-model="searchKey" :placeholder="searchType == '0' ? '采购申请单号' : '备货通知单号'" class="input-with-select" clearable>
						<template #prepend>
							<el-select v-model="searchType" placeholder="搜索类型" class="prepend-select">
								<el-option label="采购申请单号" value="0" />
								<el-option label="备货通知单号" value="1" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="handleSearch5()" />
						</template>
					</el-input>
				</el-col>
				<el-col :span="4" align="right">
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
				<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
					<div class="drawer-body">
						<el-form class="form-box" label-position="top" label-width="auto">
							<!-- <el-form-item v-if="organization1Show" label="选择营销中心">
								<el-select v-model="organization1" clearable placeholder="选择营销中心" @change="organization1Change">
									<el-option v-for="item in organization1Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item> -->
							<el-form-item v-if="organization2Show" label="选择战区">
								<el-select v-model="organization2" clearable placeholder="选择战区" @change="organization2Change">
									<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="选择年月">
								<el-select v-model="yearAndMonth" clearable placeholder="选择年月">
									<el-option v-for="item in yearAndMonthOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="购买模式">
								<el-select v-model="value2" clearable placeholder="购买模式">
									<el-option v-for="item in options2" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>

							<el-form-item label="付款方式">
								<el-select v-model="value4" clearable placeholder="付款方式">
									<el-option v-for="item in options4" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="厂商">
								<el-select v-model="value5" clearable placeholder="厂商">
									<el-option v-for="item in options5" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="品牌">
								<el-select v-model="value6" clearable placeholder="品牌" @change="handleBrandChange">
									<el-option v-for="item in options6" :key="item.brand" :label="item.brand" :value="item.brand" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="value6" label="设备规格">
								<el-select v-model="value7" clearable placeholder="设备规格">
									<el-option v-for="item in selectedBrandSpecifications" :key="item" :label="item" :value="item" />
								</el-select>
							</el-form-item>
							<el-form-item label="状态">
								<el-select v-model="value8" clearable placeholder="状态" multiple collapse-tags>
									<el-option v-for="item in options10" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
						</el-form>
						<div class="drawer-footer">
							<el-button type="primary" @click="handleSearch5()">查询</el-button>
							<el-button type="info" @click="chongzhi('重置')">重置</el-button>
						</div>
					</div>
				</el-drawer>
			</el-row>
		</PageMain>
		<!-- 表单 -->
		<PageMain>
			<div class="biaodan">
				<div>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
						:data="tableData"
						style="width: 100%"
						v-loading="loading"
						max-height="calc(100vh - 320px)"
					>
						<!-- 添加序号列 -->
						<!-- <el-table-column
				show-overflow-tooltip label="序号" width="70">
							<template v-slot="{ $index }">
								{{ $index + 1 }}
							</template>
						</el-table-column> -->

						<!-- 循环渲染其他列 -->
						<el-table-column
				show-overflow-tooltip v-for="column in tableColumns" :key="column.label" :prop="column.prop" :label="column.label" :min-width="column.width">
							<template v-if="column.label === '采购申请单号'" v-slot="{ row }">
								<span @click="handleClick(row)" class="blue-link">{{ row.purchaseNum }}</span>
							</template>
						</el-table-column>
					</el-table>
				</div>
				<div class="fenye">
					<div v-if="tableData.length > 0" class="pagination-container">
						<el-pagination
							v-model:current-page="obj.currentPage"
							background
							:page-sizes="[10, 20, 30, 40]"
							prev-text="上一页"
							next-text="下一页"
							:page-size="obj.pageSize"
							layout="slot, prev, pager, next,sizes"
							:total="obj.total"
							@size-change="handleSizeChange"
							@current-change="handleCurrentChange"
						>
							<span style="font-weight: 500; margin-right: 15px">共 {{ obj.total }} 条 </span>
							<button type="button" class="btn-prev" @click="firstPage">
								<span>首页</span>
							</button>
						</el-pagination>
					</div>
				</div>
			</div>
		</PageMain>
		<!-- 采购申请对话框 -->
		<div>
			<el-dialog v-model="centerDialogVisible" :close-on-click-modal="false" title="采购申请导入" width="40%" align-center>
				<div class="dhk">
					<div class="xiazai">
						<span>1、下载导入模板</span>
						<span @click="DownloadTemplate()">下载导入模板</span>
						<p>请按照导入模板的格式导入数据，模板的表头名称不可更改，列表头行不能删除。</p>
					</div>
					<div class="nianfen">
						<span>2、选择需求年份：</span>
						<el-select v-model="query.year" clearable placeholder="请选择需求年份">
							<el-option v-for="item in options8" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</div>
					<div class="nianfen">
						<span>3、选择到货月份：</span>
						<el-select v-model="query.time" clearable placeholder="请选择到货月份">
							<el-option v-for="item in options12Months" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</div>
					<!-- <div class="nianfen">
						<span>3、选择部门：</span>
						<el-select v-model="value9" clearable placeholder="请选择战区">
							<el-option v-for="item in options9" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</div> -->
					<div class="daoru">
						<span>4、上传导入文件（大小不超过5M）：</span>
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
							:data="wenjian"
							v-model:file-list="fileList"
							:multiple="false"
							accept=".xlsx, .xls"
							:on-exceed="handleExceed"
							:on-success="handleSuccess"
							:on-error="handleError"
							:before-upload="beforeAvatarUpload1"
						>
							<el-button default="trigger" type="primary" @click="choseFile">浏览文件</el-button>
							<!-- <el-button class="ml-3" type="success" @click="submitUpload">
			upload to server
				</el-button> -->
						</el-upload>
						<p>请在此确认需要导入的数据（确认后只保存校验通过的数据）</p>
					</div>
					<!-- <div class="daoru">
						<span>5、上传审批附件（大小不超过5M）：</span>
						<el-upload
							ref="uploadRef"
							class="upload-demo"
							accept=".xlsx"
							action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
							:before-upload="beforeAvatarUpload"
						>
							<template #trigger>
								<span>浏览文件</span>
							</template>
						</el-upload>
						<div style="width: 40%; display: flex" class="ml-8">
							<div style="width: 60%; line-height: 60px">请输入OA案号</div>
							<el-input v-model="input2" class="w-50 m-2" placeholder="输入OA案号" />
						</div>
					</div> -->
				</div>
				<template #footer>
					<span class="dialog-footer">
						<el-button @click="centerDialogVisible = false">取消</el-button>
						<el-button type="primary" @click="handleConfirm()" :disabled="disabled"> 确定 </el-button>
					</span>
				</template>
			</el-dialog>
		</div>
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="watchQuery1"
			:exportFuc="stockUpRequisitionExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<!-- <PrepareGoodsImport
			v-if="isVisiblePrepareGoodsImport"
			:isVisible="isVisiblePrepareGoodsImport"
			@deleteVisible="deleteVisiblePrepareGoodsImport"
		></PrepareGoodsImport> -->
	</div>
</template>
<script lang="ts" setup name="旧采购申请">
import router from '/@/router';
import { useRoute, useRouter } from 'vue-router';
import {
	cgsqList,
	download,
	changshang,
	pinpai,
	guige,
	shangchuan,
	stockUpRequisitionExport,
	stockUpRequisitionImportList,
	purchasingRequisitionFetchPurchaseMonth,
} from '/@/api/cgsq';
import { ref, reactive, toRefs, watch, onMounted } from 'vue';
import { ElMessageBox, ElMessage, UploadInstance, UploadProps, UploadRawFile, genFileId } from 'element-plus';
import utils from '/@/utils/index';
// import { error } from 'console';
import { Local } from '/@/utils/storage';
import { Search } from '@element-plus/icons-vue';
import { configControllerGetSubdivision } from '../../api/assetList';
import { error } from 'console';
const searchKey = ref();
const badges = computed(() => {
	let count = 0;
	//   if(organization1.value) count++;
	if (organization2.value) count++;
	if (yearAndMonth.value) count++;
	if (value2.value) count++;
	if (value4.value) count++;
	if (value5.value) count++;
	if (value6.value) count++;
	if (value7.value) count++;
	//@ts-ignore
	if (value8.value && value8.value.length > 0) count++;
	return count ? count : '';
});
const searchType = ref('0');
const route = useRoute();
const drawerShow = ref(false);
const disabled = ref(false);
const userInfo = Local.get('userInfo');
interface options {
	value: number | string | null;
	label: number | string | null;
}
const organization1Show = ref(false);
const organization2Show = ref(false);
const organization1 = ref();
const organization2 = ref();
const organization1Name = ref<number | string | null>('');
const organization2Name = ref<number | string | null>('');
const organization1Options = ref<options[]>([]);
const organization2Options = ref<options[]>([]);
let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
let listQuery = ref({
	deptId: deptId,
});
const getinfo = () => {
	if (deptLevel === 1 || deptLevel === 2) {
		organization2Show.value = true;
		organization1.value = userInfo.deptId;
		getSubdivision('战区');
	}
};
const getSubdivision = async (name: any) => {
	const params = {
		id: listQuery.value.deptId,
	};
	const data = await configControllerGetSubdivision(params);
	if (name === '营销中心') {
		organization1Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '战区') {
		organization2Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	}
};
const organization1Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization2Show.value = true;
		getSubdivision('战区');

		organization1Name.value = organization1Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		organization2Show.value = false;
		organization1Name.value = '';
	}
	organization2.value = '';
};
const organization2Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		getSubdivision('大区');
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization1.value;
		organization2Name.value = '';
	}
};
// import { list } from '/@/api/login';
const uploadRef = ref(null);
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
	if (rawFile.size / 1024 / 1024 > 5) {
		ElMessage.error('文件大小不能超过5MB!');
		return false;
	}
	return true;
};
// 获取用户信息
const cachedData = ref(JSON.parse(localStorage.getItem('system-management-page:userInfo')!) || 'null');
const daqupanduan = () => {
	if (cachedData.value.regionName !== null) {
		return cachedData.value.regionName;
	} else {
		return cachedData.value.deptName;
	}
};
// 文件参数
const wenjian = computed(() => {
	return {
		year: query.value.year,
		month: query.value.time,
	};
});
const exportModalName = () => {
	let name = '';
	name += daqupanduan() + yearAndMonth.value + '采购通知单.xls';
	return name;
};
const loading = ref(false);
//导入
const daoru = () => {
	centerDialogVisible.value = true;
	query.value.time = '';
	query.value.year = '';
	query.value.fileName = '';
};
const query = ref({
	fileName: '',
	time: '',
	year: '',
});
// 监听品牌变化
const handleBrandChange = (newValue: any) => {
	// console.log("监听品牌",newValue)
	value7.value = '';
};

const manufacturer = ref();
const manufacturerOptions = ref([]);
const brand = ref();
const brandOptions = ref([]);
const devSpecification = ref();
const isVisiblePrepareGoodsImport = ref<boolean>(false);
const devSpecificationOptions = ref([]);
const purchaseNum = ref();
const stockUpNo = ref<any>(''); // 备货通知单号
const yearAndMonth = ref<any>(''); // 年月 yyyy-MM
const yearAndMonthOptions = ref<options[]>([]);
const getPurchasingRequisitionFetchPurchaseMonth = async () => {
	const data = await purchasingRequisitionFetchPurchaseMonth();
	yearAndMonthOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res,
			label: res,
		};
	});
	console.log('data', yearAndMonthOptions.value);
};
const importButton = () => {
	isVisiblePrepareGoodsImport.value = true;
};
const deleteVisiblePrepareGoodsImport = () => {
	isVisiblePrepareGoodsImport.value = false;
	getPurchasingRequisitionFetchPurchaseMonth();
	handleSearch();
};
// 重置
const chongzhi = (val: any) => {
	value1.value = '';
	value2.value = '';
	value3.value = '';
	value4.value = '';
	value5.value = '';
	value6.value = '';
	value7.value = '';
	value8.value = [0, 1, 2];
	input.value = '';
	stockUpNo.value = '';
	organization1.value = '';
	organization2.value = '';
	yearAndMonth.value = '';
	searchType.value = '';
	searchKey.value = '';
	if (deptLevel === 1 || deptLevel === 2) {
		organization2Show.value = true;
		organization1.value = userInfo.deptId;
	}
	if (val === '重置') {
		handleSearch();
	}
};
// 跳转
const handleClick = (row: any) => {
	console.log('点击了', row);
	router.push({
		path: '/equipment_procurement/cgsq/detail',
		query: {
			id: row.id,
			// shenqinghao:val9,
			// leixing: val1,
			// nianfei:val2,
			// pinpai:val3,
			// shenqing:val4,
			// shenqingren:val5,
			// daqu:val6,
			// guige:val7,
			// changshang:val8,
			// zhuangtai:val10,
			// xuqiuliang:val11,
		},
		state: { id: JSON.stringify(row) },
	});
};
const handleClick1 = (val: any) => {
	console.log('点击了撤回', val.id);
};
const DownloadTemplate = async () => {
	const data = await download();
	utils.exportDocument(data, '采购申请导入模板.xlsx');
};
const input = ref('');
const input2 = ref('');
const value1 = ref('');
const options1 = [
	{
		value: '正式订单',
		label: '正式订单',
	},
	{
		value: '预约订单',
		label: '预约订单',
	},
];
const value2 = ref('');
const options2 = [
	{
		value: '自采',
		label: '自采',
	},
	{
		value: '转卖(经销商订单)',
		label: '转卖(经销商订单)',
	},
];
const value3 = ref('');
const options3 = [
	{
		value: '现货',
		label: '现货',
	},
	{
		value: '量产',
		label: '量产',
	},
];
const value4 = ref('');
const options4 = [
	{
		value: '全款',
		label: '全款',
	},
	{
		value: '融资租赁',
		label: '融资租赁',
	},
];
const value8 = ref([0, 1, 2]);
const options10 = [
	{
		value: 0,
		label: '未开始',
	},
	{
		value: 1,
		label: '已接收',
	},
	{
		value: 2,
		label: '发货中',
	},
	{
		value: 3,
		label: '已完成',
	},
	{
		value: 4,
		label: '已取消',
	},
];
interface Option {
	value: string;
	label: string;
}
const options8: Option[] = [];
const currentYear1 = new Date().getFullYear();
for (let i = 0; i < 2; i++) {
	const year = currentYear1 + i;
	options8.push({ value: String(year), label: String(year) });
}

const value5 = ref('');
const options5 = ref<any>([]);
const value6 = ref('');
const options6 = ref<any>([]);
const value7 = ref('');
const options7 = ref([]);
// 使用 reactive 创建新对象
const valuesObject = reactive({
	//   value1,
	//   value2,
	//   value3,
	//   value4,
	value5,
	value6,
	value7,
	value8,
});
// 调取筛选的接口
// 监听新对象的变化
watch(
	valuesObject,
	(newValues, oldValues) => {
		// 这里处理新对象中每个值的变化逻辑
		// console.log('新对象发生了变化：', newValues);
		const sift = reactive({
			// 1:newValues.value1,
			// 2:newValues.value2,
			// 3:newValues.value3,
			// 4:newValues.value4,
			5: newValues.value5,
			6: newValues.value6,
			7: newValues.value7,
			8: newValues.value8,
		});
		// console.log(sift);
		//调取筛选的接口
	},
	{ deep: true }
);
// 调取查询接口
const options12Months = ref([]);
const currentYear = new Date().getFullYear();
const currentMonth = new Date().getMonth() + 1; // 注意：getMonth() 返回的是0-11，所以要加1
for (let i = 0; i < 12; i++) {
	// const year = currentMonth + i > 12 ? currentYear + 1 : currentYear;
	// const month = (currentMonth + i) % 12 || 1;
	// console.log('wwwwwwwwwwwwwww', ((ddd + i ) % 12) + 1)
		const month = ((currentMonth + i ) % 12) + 1
	const option = { value: `${month.toString().padStart(2, '0')}`, label: `${month.toString().padStart(2, '0')}` };
	options12Months.value.push(option);
	
}
const value9 = ref('');
const options9 = [
	{
		value: '山东战区',
		label: '山东战区',
	},
];
const tableColumns = [
	{ prop: 'purchaseNum', label: '采购申请单号', width: '190', slot: true },
	{ prop: 'purchaseMonth', label: '年月', width: '120' },
	{ prop: 'purchasingPattern', label: '购买模式', width: '100' },
	{ prop: 'paymentMethod', label: '付款方式', width: '100' },
	{ prop: 'manufacturer', label: '厂商', width: '120' },
	{ prop: 'regionId', label: '战区', width: '120' },
	{ prop: 'devSpecification', label: '设备型号', width: '120' },
	{ prop: 'brand', label: '品牌', width: '120' },
	{ prop: 'demandNum', label: '需求量', width: '120' },
	{ prop: 'applicationTime', label: '申请时间', width: '180' },
	{ prop: 'orderStatus', label: '状态', width: '120' },
	{ prop: 'stockUpId', label: '备货通知单号', width: '180' },
];
const tableData = ref([]);
const handleSearch1 = async () => {
	const response = await changshang();
	// console.log(response);
	options5.value = response.data.map((value: any) => ({ value, label: value }));
};
const handleSearch2 = async () => {
	const response = await pinpai();
	// console.log('品牌', response.data);
	options6.value = response.data;
};
// 监听选择的品牌
const selectedBrandSpecifications = computed(() => {
	// 根据选中的品牌找到相应的规格
	const selectedData = options6.value.find((item) => item.brand === value6.value);
	return selectedData ? selectedData.specifications : [];
});
const handleSearch3 = async () => {
	// const response = await guige();
	// console.log(response);
	// options7.value = response.data.map((value: any) => ({ value, label: value }));
};
const obj = ref({
	currentPage: 1, // 默认选中第一页
	total: 0, // 总条数
	page: 1, // 页码，默认第一页
	pageSize: 20, // 每页多少条数据
});
const handleSearch = async () => {
	loading.value = true;
	let data = {
		pageNum: obj.value.page,
		pageSize: obj.value.pageSize,
		// purchaseNum: input.value,
		documentType: value1.value,
		pattern: value2.value,
		productionMode: value3.value,
		paymentMethod: value4.value,
		manufacturer: value5.value,
		brand: value6.value,
		devSpecification: value7.value,
		orderStatus: [],
		// stockUpNo: stockUpNo.value,
		yearAndMonth: yearAndMonth.value,
		regionId: organization2.value,
		searchType: searchType.value,
		searchKey: searchKey.value,
	};
	const response = await cgsqList(data);
	// console.log(response.data.rows);
	obj.value.total = response.data.total;
	tableData.value = response.data.rows;
	loading.value = false;
};

const handleSearch5 = async () => {
	loading.value = true;
	let data = {
		pageNum: 1,
		pageSize: obj.value.pageSize,
		// purchaseNum: input.value,
		documentType: value1.value,
		pattern: value2.value,
		productionMode: value3.value,
		paymentMethod: value4.value,
		manufacturer: value5.value,
		brand: value6.value,
		devSpecification: value7.value,
		orderStatus: value8.value,
		// stockUpNo: stockUpNo.value,
		yearAndMonth: yearAndMonth.value,
		regionId: organization2.value,
		searchType: searchType.value,
		searchKey: searchKey.value,
	};
	const response = await cgsqList(data);
	// console.log(response.data.rows);
	obj.value.total = response.data.total;
	tableData.value = response.data.rows;
	loading.value = false;
	drawerShow.value = false;
};
// 分页
// 点击首页
const firstPage = () => {
	obj.value.page = 1;
	console.log('首页', obj.value.page);
	handleSearch();
};
// 导出
const showExport = ref<boolean>(false);
const clickExport = () => {
	// query1.value.purchaseNum=input.value
	(query1.value.pattern = value2.value),
		(query1.value.paymentMethod = value4.value),
		(query1.value.manufacturer = value5.value),
		(query1.value.brand = value6.value),
		(query1.value.devSpecification = value7.value),
		(query1.value.orderStatus = value8.value),
		(query1.value.yearAndMonth = yearAndMonth.value),
		// query1.value.stockUpNo=stockUpNo.value,
		(query1.value.regionId = organization2.value),
		(query1.value.searchType = searchType.value),
		(query1.value.searchKey = searchKey.value);
	showExport.value = true;
};
// 导出文件参数
const query1 = ref({
	// purchaseNum: input.value,
	pattern: value2.value,
	paymentMethod: value4.value,
	manufacturer: value5.value,
	brand: value6.value,
	devSpecification: value7.value,
	orderStatus: value8.value,
	yearAndMonth: yearAndMonth.value,
	// stockUpNo: stockUpNo.value,
	regionId: organization2.value,
	searchType: searchType.value,
	searchKey: searchKey.value,
});
const watchQuery1 = computed(() => {
	console.log('query1 对象发生变化：', query1.value);
	// 在这里执行实时更新数据信息的操作
	// 你可以调用一个方法或者触发其他操作
	// 请注意，computed 的返回值在模板中使用
	return query1.value;
});
const handleSizeChange = (val: number) => {
	obj.value.pageSize = val;
	// console.log(`每页${val}条`);
	handleSearch();
};
// 当前点击了哪一页
const handleCurrentChange = (val: number) => {
	obj.value.page = val;
	// console.log(`第${val}页`);
	handleSearch();
};
onMounted(() => {
	stockUpNo.value = route.query.purchaseNum;
	getinfo();
	getPurchasingRequisitionFetchPurchaseMonth();
	handleSearch();
	handleSearch1();
	handleSearch2();
	handleSearch3();
});
// 采购申请导入对话框
const beforeAvatarUpload1: UploadProps['beforeUpload'] = (rawFile) => {
	file = null;
	file = rawFile;
	if (!query.value.time) {
		ElMessage.error('请选择到货月份');
		return false;
	} else if (!query.value.year) {
		ElMessage.error('请选择需求年份');
		return  false;
	}
	if (rawFile.size / 1024 / 1024 > 5) {
		ElMessage.error('文件大小超过5MB!');
		return false;
	} else {
		query.value.fileName = rawFile.name;
		return true;
	}
};

const choseFile = () => {
	// if (!query.value.time) {
	// 	ElMessage.error('请选择到货月份');
	// 	return;
	// } else if (!query.value.year) {
	// 	ElMessage.error('请选择需求年份');
	// 	return;
	// } else {
	// 	// fileList.value = [];
	// }
	fileList.value = [];
	
};
const centerDialogVisible = ref(false);
const fileList = ref([]);
const upload = ref<UploadInstance>();
const handleExceed: UploadProps['onExceed'] = (files) => {
	upload.value!.clearFiles();
	const file = files[0] as UploadRawFile;
	file.uid = genFileId();
	upload.value!.handleStart(file);
};

let file: any = null;
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/purchasing/requisition/import/check'
		: import.meta.env.VITE_API_URL + 'purchasing/requisition/import/check';
// 假设你使用的是 fetch 进行异步请求
// fetch(apiUrl)
// .then(Response=>Response.json())
// .then(data=>{
// 	if(!data.success){
// 		alert(data.ElMessage);
// 	}else{
// 		console.log('成功')
// 	}
// }).catch(error=>{
// 	console.error('发生错误',error)
// })
const header = {
	'Access-Token': `${Local.get('token')}`,
};
let filesuccess = true;
const Daoru = ref();
const handleSuccess = (response: any, file: any, fileList: any) => {
	console.log('response', response);
	// console.log(response)
	Daoru.value = response;
	// console.log(Daoru.value.data)
	if (!response.success) {
		query.value.fileName = '';
		filesuccess = false;
		ElMessage.error(response.message);
	} else {
		filesuccess = true;
		ElMessage.success(response.message);
	}
};
const handleError = (error:any) => {

	ElMessage.error(JSON.parse(error.message).message);
}
// 	query.value.fileName = '';
const handleConfirm = async () => {
	console.log('filesuccess', filesuccess);
	if (!query.value.time) {
		ElMessage.error('请选择到货月份');
		return;
	} else if (!query.value.year) {
		ElMessage.error('请选择需求年份');
		return;
	} else if (!query.value.fileName) {
		ElMessage.error('请上传文件');
		return;
	} else if (filesuccess === false) {
		ElMessage.error('请上传成功文件');
		return;
	}
	disabled.value = true;
	let formData = {
		year: query.value.year,
		month: query.value.time,
	};
	if (Daoru.value.data) {
		stockUpRequisitionImportList(formData, Daoru.value.data).then(item => {
			ElMessage.success({
				message: item.message,
				type: 'success',
			});
			handleSearch();
			getPurchasingRequisitionFetchPurchaseMonth();
			centerDialogVisible.value = false;
			setTimeout(() => {
				disabled.value = false;
			}, 3000);
		}).catch(error => {
			setTimeout(() => {
				disabled.value = false;
			}, 3000);
			query.value.fileName = '';
		})
	
	} else if (Daoru.value.data == null) {
		ElMessage.error(Daoru.value.message);
	}
};
</script>
<style lang="scss" scoped>
// * {
// 	padding: 0;
// 	margin: 0;
// }
.box {
	background-color: #f8f8f8;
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
.cgsq {
	padding: 20px;
	display: flex;
}

.cgsq h3 {
	padding: 10px;
	font-size: 30px;
}

.span {
	padding: 10px;
}

.span > span:nth-child(1) {
	margin-right: 10px;
	background-color: #cc1115;
	color: white;
	font-size: 12px;
	padding: 3px 10px;
	border-radius: 5px;
	cursor: pointer;
}

.span > span:nth-child(2) {
	font-size: 12px;
	padding: 3px 8px;
	cursor: pointer;
}
.sousuo {
	padding: 0;
	margin: 0;
}
.sousuo-left {
	width: 90%;
	padding-top: 4px;
	// white-space: nowrap;
}

:deep(.sousuo-left .el-input__inner) {
	// text-align: center;
}

:deep(.select-trigger) {
	// width: 120px;
	// margin-left: 10px;
}
:deep(.dhk .select-trigger) {
	width: 145px;
}

.sousuo {
	width: 100%;
	display: flex;
	//padding: 10px;
	background-color: white;
	border-radius: 8px;
	position: relative;
}

.input {
	//margin-left: 10px;
	padding-top: 4px;
}
:deep(.upload-box) {
	display: inline-block;
}
:deep(.input .el-input__wrapper) {
	width: 300px;
}

:deep(.el-button) {
	width: 70px;
}

.anniu {
	//margin-left: 10px;
	white-space: nowrap;
}

:deep(.biaodan .cell) {
	text-align: center;
	padding: 0 7px;
}

.biaodan {
	margin-top: 20px;
	border-radius: 8px;
}

.fenye {
	display: flex;
	justify-items: center;
	align-items: center;
	flex-direction: column;
	padding: 20px 0 0;
}

:deep(.el-pagination button) {
	box-shadow: 0 0 0 1px #dcdfe6;
	margin-right: 1px;
}

:deep(.el-pager li) {
	box-shadow: 0 0 0 1px #dcdfe6;
	margin: 0 5px;
}

:deep(.el-pagination.is-background .el-pager li) {
	background-color: white;
}

:deep(.el-dialog__footer) {
	text-align: right;
}

:deep(.el-dialog__header) {
	border-bottom: 1px solid #f2f2f2;
}

// :deep(.el-dialog__footer .el-button:nth-child(2)) {
// 	// background-color: #c81415;
// 	// border-color: #c81415;
// }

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

.daoru {
	margin-top: 60px;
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

:deep(.upload-demo) {
	display: inline;
}

:deep(.upload-demo span) {
	color: white;
	background-color: #bb1b1b;
	border-radius: 5px;
	cursor: pointer;
}

.daoru p {
	margin-top: 4px;
	padding: 7px 10px;
	color: #a7a7a7;
}

.blue-link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
.chehui {
	color: #ff0005;
	cursor: pointer;
}
:deep(.daochu) {
	background-color: #c81415;
	border: 1px solid #c81415;
}
:deep(.el-dialog__footer) {
	text-align: center;
}
:deep(.el-dialog__footer) {
	text-align: center;
}
</style>
