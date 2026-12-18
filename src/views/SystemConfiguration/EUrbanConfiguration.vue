<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="flex align-items-center">
				<div class="title">营业部E站覆盖城市配置</div>
				<el-button
					v-if="[1, 13,34].some((item) => userInfo.roleIds.includes(item)) ? true : false"
					type="primary"
					size="small"
					@click="addVisible = true"
					>新建</el-button
				>
			</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="clickdrawerShow()">筛选</el-button>
				</el-badge>
				<el-button
					v-if="[1, 13, 34].some((item) => userInfo.roleIds.includes(item)) ? true : false"
					type="warning"
					class="m-1"
					@click="importButton()"
					>导入</el-button
				>
				<el-button type="primary" class="m-1" @click="clickExport()" >导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="E站名称">
							<el-select
								v-model="listQuery.invName"
								placeholder="请选择"
								:remote-method="invCodeRemoteMethod"
								:loading="deptLoading"
								filterable
								remote
								remote-show-suffix
								clearable
								:debounce="300"
							>
								<el-option v-for="item in EOptions" :key="item.id" :label="item.name + '(' + item.warehouseCode + ')'" :value="item.name" />
							</el-select>
						</el-form-item>
						<el-form-item label="E站编号">
							<el-select
								v-model="listQuery.invCode"
								placeholder="请选择"
								:remote-method="invNameRemoteMethod"
								:loading="deptLoading"
								filterable
								remote
								remote-show-suffix
								clearable
								:debounce="300"
							>
								<el-option v-for="item in EOptions" :key="item.id" :label="item.warehouseCode" :value="item.warehouseCode" />
							</el-select>
						</el-form-item>
						<el-form-item label="营业部E站编号">
							<el-select
								v-model="listQuery.virtuallyCode"
								placeholder="请选择"
								:remote-method="virtuallyCodeRemoteMethod"
								:loading="deptLoading"
								filterable
								remote
								remote-show-suffix
								clearable
								:debounce="300"
							>
								<el-option v-for="item in virtuallyOptions" :key="item.id" :label="item.virtuallyCode" :value="item.virtuallyCode" />
							</el-select>
						</el-form-item>
						<el-form-item label="营业部E站名称">
							<el-select
								v-model="listQuery.virtuallyName"
								placeholder="请选择"
								:remote-method="virtuallyNameRemoteMethod"
								:loading="deptLoading"
								filterable
								remote
								remote-show-suffix
								clearable
								:debounce="300"
							>
								<el-option v-for="item in virtuallyOptions" :key="item.id" :label="item.name + '(' + item.virtuallyCode + ')'" :value="item.name" />
							</el-select>
						</el-form-item>
						<el-form-item label="省名称">
							<el-select
								v-model="listQuery.provinceCode"
								:loading="deptLoading"
								filterable
								clearable
								placeholder="请选择"
								@change="(visible) => changeProvinceCodeQuery(visible)"
								@visible-change="(visible) => visibleChangeProvinceCodeQuery(visible)"
							>
								<el-option v-for="item in provinceOptions" :key="item.code" :label="item.name" :value="item.code" />
							</el-select>
						</el-form-item>
						<el-form-item label="市名称">
							<el-select
								v-model="listQuery.cityCode"
								:loading="deptLoading"
								filterable
								clearable
								placeholder="请选择"
								@change="(visible) => changeCityCodeQuery(visible)"
								@visible-change="(visible) => visibleChangeCityCodeQuery(visible)"
							>
								<el-option v-for="item in cityOptions" :key="item.code" :label="item.name" :value="item.code" />
							</el-select>
						</el-form-item>
						<el-form-item label="区县名称">
							<el-select
								v-model="listQuery.areaCode"
								:loading="deptLoading"
								filterable
								clearable
								placeholder="请选择"
								@change="(visible) => changeAreaCodeQuery(visible)"
								@visible-change="(visible) => visibleChangeAreaCodeQuery(visible)"
							>
								<el-option v-for="item in areaOptions" :key="item.code" :label="item.name" :value="item.code" />
							</el-select>
						</el-form-item>
						<el-form-item label="选择状态">
							<el-select v-model="listQuery.states" multiple clearable placeholder="选择状态">
								<el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="clickSearch()">查询</el-button>
						<el-button type="info" @click="clickResetButton('重置')">重置</el-button>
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
				:data="tableData"
				v-loading="loading"
				style="width: 100%"
				max-height="calc(100vh - 220px)"
			>
				<el-table-column show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="invCode" label="E站编号" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.invCode == undefined" style="width: 20%; margin-left: 40%" />

						<span>{{ scope.row.invCode }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="invName" label="E站名称" min-width="200" align="center" />
				<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" min-width="200" align="center" />
				<el-table-column show-overflow-tooltip prop="virtuallyName" label="营业部E站名称" min-width="200" align="center" />

				<el-table-column show-overflow-tooltip prop="provinceCode" label="省编号" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="province" label="省名称" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="cityCode" label="市编号" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="city" label="市名称 " min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="areaCode" label="区县编号" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="area" label="区县名称" min-width="160" align="center" />
				<el-table-column show-overflow-tooltip prop="coefficient" label="距离系数" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.coefficient == undefined" style="width: 20%; margin-left: 40%" />

						<span>{{ scope.row.coefficient }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="serviceTime" label="服务时效(天)" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="start" label="生效日期" min-width="220" align="center" />
				<el-table-column show-overflow-tooltip prop="end" label="失效日期" min-width="220" align="center" />
				<el-table-column show-overflow-tooltip prop="state" label="状态" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="createByName" label="创建人" min-width="100" align="center" >
					<template #default="{ row }">
						<el-divider v-if="row.createByName == undefined" style="width: 20%; margin-left: 40%" />
						{{ row.createByName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="220" align="center" >
					<template #default="{ row }">
						<el-divider v-if="row.createAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ row.createAt }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="updateByName" label="更新人" min-width="100" align="center" >
					<template #default="{ row }">
						<el-divider v-if="row.updateByName == undefined" style="width: 20%; margin-left: 40%" />
						{{ row.updateByName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="updateAt" label="更新时间" min-width="220" align="center" >
					<template #default="{ row }">
						<el-divider v-if="row.updateAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ row.updateAt }}
					</template>
				</el-table-column>

				<el-table-column show-overflow-tooltip label="操作" min-width="150" align="center" fixed="right">
					<template #default="scope">
						<div v-if="[1, 13, 34].some((item) => userInfo.roleIds.includes(item)) ? true : false">
							<el-button
								v-if="getBbuttonShow(scope.row)"
								class="edit-button"
								type="primary"
								link
								@click="clickEditButton(scope.row, scope.$index)"
								>编辑</el-button
							>
						</div>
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
			:query="listQuery"
			:exportFuc="storageFeeExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<EurbanImport v-if="isVisibleEurbanImport" :isVisible="isVisibleEurbanImport" @deleteVisible="isVisibleEurbanImport = false"></EurbanImport>
		<el-dialog
			v-model="addVisible"
			:close-on-click-modal="false"
			:show-close="false"
			:title="addRuleForm.id ? '营业部E站覆盖城市配置-编辑' : '营业部E站覆盖城市配置-新建'"
			width="50%"
			:before-close="handleCloseAdd"
		>
			<div>
				<el-form ref="ruleFormRef" style="max-width: 600px" :model="addRuleForm" label-width="auto" :rules="rules">
					<template v-if="addRuleForm.id">
						<el-form-item label="E站编号" prop="invCode">
							{{ addRuleForm.invCode }}
						</el-form-item>
						<el-form-item label="E站名称" prop="invCode">
							{{ addRuleForm.invName }}
						</el-form-item>
						<el-form-item label="营业部E站编号" >
							{{ addRuleForm.virtuallyCode }}
						</el-form-item>
						<el-form-item label="营业部E站名称">
							{{ addRuleForm.virtuallyName }}
						</el-form-item>
					</template>
					<template v-else>
						<el-form-item label="E站编号" prop="invCode">
							<el-select
								v-model="addRuleForm.invCode"
								placeholder="请选择"
								:remote-method="invCodeRemoteMethod"
								:loading="deptLoading"
								filterable
								remote
								remote-show-suffix
								:debounce="300"
								:disabled="getdisabled()"
								@change="invCodeChange"
							>
								<el-option v-for="item in EOptions" :key="item.id" :label="item.warehouseCode + '(' + item.name +  ')'" :value="item.warehouseCode" />
							</el-select>
						</el-form-item>
						<el-form-item label="E站名称" prop="invName">
							<el-input v-model="addRuleForm.invName" readonly />
						</el-form-item>
						<el-form-item label="营业部" prop="departmentId">
							<el-select
								v-model="addRuleForm.departmentId"
								placeholder="请选择"
								:loading="deptLoading"
								filterable
								:disabled="getdisabled()"
								@change="departmentChange"
							>
								<el-option v-for="item in departmentOptions" :key="item.id" :label="item.deptName" :value="item.id" />
							</el-select>
						</el-form-item>
						
					</template>
					<el-form-item label="省名称" prop="provinceCode">
						<el-select
							v-model="addRuleForm.provinceCode"
							:loading="loading"
							filterable
							clearable
							placeholder="请选择"
							:disabled="getdisabled()"
							@change="(visible) => changeProvinceCode(visible)"
							@visible-change="(visible) => visibleChangeProvinceCode(visible)"
						>
							<el-option v-for="item in provinceOptions" :key="item.code" :label="item.name" :value="item.code" />
						</el-select>
					</el-form-item>
					<el-form-item label="市名称" prop="cityCode">
						<el-select
							v-model="addRuleForm.cityCode"
							:loading="loading"
							filterable
							clearable
							placeholder="请选择"
							:disabled="getdisabled()"
							@change="(visible) => changeCityCode(visible)"
							@visible-change="(visible) => visibleChangeCityCode(visible)"
						>
							<el-option v-for="item in cityOptions" :key="item.code" :label="item.name" :value="item.code" />
						</el-select>
					</el-form-item>
					<el-form-item label="区县名称" prop="areaCode">
						<el-select
							v-model="addRuleForm.areaCode"
							:loading="loading"
							filterable
							clearable
							placeholder="请选择"
							:disabled="getdisabled()"
							@change="(visible) => changeAreaCode(visible)"
							@visible-change="(visible) => visibleChangeAreaCode(visible)"
						>
							<el-option v-for="item in areaOptions" :key="item.code" :label="item.name" :value="item.code" />
						</el-select>
					</el-form-item>
					<el-form-item label="距离系数" prop="coefficient">
						<el-input-number
							v-model="addRuleForm.coefficient"
							:min="0.1"
							:step="0.1"
							:precision="1"
							step-strictly
							controls-position="right"
							:disabled="getdisabled()"
						/>
						
					</el-form-item>
					<el-form-item label="服务时效(天)" prop="serviceTime">
						<el-input-number
							v-model="addRuleForm.serviceTime"
							:min="1"
							:step="1"
							step-strictly
							controls-position="right"
							:disabled="getdisabled()"
						/>
						
					</el-form-item>
					<el-form-item label="生效日期" prop="start">
						<el-date-picker
							v-model="addRuleForm.start"
							type="date"
							placeholder="请选择"
							value-format="YYYY-MM-DD"
							:disabled-date="(date) => disabledStartDate(date)"
							:disabled="getdisabled()"
							@change="() => handleStartChange()"
						/>
					</el-form-item>

					<el-form-item label="失效日期" prop="end">
						<el-date-picker
							v-model="addRuleForm.end"
							type="date"
							placeholder="请选择"
							value-format="YYYY-MM-DD"
							:disabled-date="(date) => disabledEndDate(date)"
						/>
					</el-form-item>
				</el-form>
			</div>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="handleCloseAdd(ruleFormRef)">取消</el-button>
					<el-button type="primary" @click="handleConfirm(ruleFormRef)"> 确定 </el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="营业部E站覆盖城市配置">
import { storageFeePageList, storageFeeExport, storageFeeAdd, storageFeeEdit, manageDistanceQueryWarehouse, queryVirtuallyWarehouse, manageDistanceQueryDepartment } from '/@/api/EUrbanConfiguration';
import { getLinkedProvinceCityArea } from '/@/api/common';
const shopInfo = ref<any>({});
const EurbanImport = defineAsyncComponent(() => import('./components/eurban_import.vue'));
import { Search, Download, Upload, MoreFilled } from '@element-plus/icons-vue';
import router from '/@/router';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref } from 'vue';
import { Local } from '../../utils/storage';
const userInfo = Local.get('userInfo');
const ruleFormRef = ref();
const addRuleForm = ref<any>({
	invCode: null,
	invName: null,
	departmentId: null,
	departmentName: null,
	province: null,
	provinceCode: null,
	city: null,
	cityCode: null,
	area: null,
	areaCode: null,
	serviceTime: 2,
	coefficient: 1,
	end: null,
	start: null,
	state: null,
	type: null,
	id: null,
	virtuallyCode: null,
	virtuallyName: null,

	belongTo: '',

	warehouseId: null,
	regionId: null,
	location: null,
	facilitator: null,

});
const getBbuttonShow = (row:any) => {
	if(([13].some((item) => userInfo.roleIds.includes(item)) ? true : false) && row.warehouseType == 'E站B' && (row.state == '生效中' || row.state == '待生效' )) {
		return true
	} else if(([34].some((item) => userInfo.roleIds.includes(item)) ? true : false) && row.warehouseType == 'E站A' && (row.state == '生效中' || row.state == '待生效' )) {
		return true
	} else if(([1].some((item) => userInfo.roleIds.includes(item)) ? true : false) && (row.state == '生效中' || row.state == '待生效' )) {
		return true
	} else {
		return false
	}

}
const loading = ref(false);
const deptLoading = ref(false);
const isVisibleEurbanImport = ref(false);
const addVisible = ref(false);
const EOptions = ref<any>([]);
const belongTosOptions = ref<any>([]);
const departmentOptions = ref<any>([]); // 营业部
const virtuallyOptions = ref<any>([]); // 营业部E站
const provinceOptions = ref<any>([]); // 省
const cityOptions = ref<any>([]); // 市
const areaOptions = ref<any>([]); // 县、区

const statusOptions = ref<any>([
	{
		value: '待生效',
		label: '待生效',
	},
	{
		value: '生效中',
		label: '生效中',
	},
	{
		value: '已失效',
		label: '已失效',
	},
]);

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	invCode: '',
	invName: '',
	states: ['生效中'],

	provinceCode: null,
	province: null,
	cityCode: null,
	city: null,
	areaCode: null,
	area: null,
	virtuallyCode: null,
	virtuallyName: null,

	
});
const badges = computed(() => {
	let count = 0;
	if (listQuery.value.invCode) count++;
	if (listQuery.value.invName) count++;
	if (listQuery.value.states.length > 0) count++;

	if (listQuery.value.provinceCode) count++;
	if (listQuery.value.cityCode) count++;
	if (listQuery.value.areaCode) count++;
	if (listQuery.value.virtuallyCode) count++;
	if (listQuery.value.virtuallyName) count++;

	return count ? count : '';
});

const rules = reactive({
	invCode: [{ required: true, message: '请选择E站编号', trigger: 'change' }],
	invId: [{ required: true, message: '请选择E站名称', trigger: 'change' }],
	departmentId: [{ required: true, message: '请选择营业部', trigger: 'change' }],
	provinceCode: [{ required: true, message: '请选择省名称', trigger: 'change' }],
	cityCode: [{ required: true, message: '请选择市名称', trigger: 'change' }],
	areaCode: [{ required: true, message: '请选择区县名称', trigger: 'change' }],
	serviceTime: [{ required: true, message: '请输入服务时效', trigger: 'blur' }],
	coefficient: [{ required: true, message: '请输入距离系数', trigger: 'blur' }],
	start: [{ required: true, message: '请选择生效日期', trigger: 'change' }],
	end: [{ required: true, message: '请选择失效日期', trigger: 'change' }],
});
// 获取列表
const getstorageFeePageList = async () => {
	loading.value = true;
	const data = await storageFeePageList(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
	drawerShow.value = false;
};

const invCodeRemoteMethod = async (query: any) => {
	if (query) {
		deptLoading.value = true;
		try {
			const params = {
				searchKey: query,
			};
			const { data } = await manageDistanceQueryWarehouse(params);
			EOptions.value = data;
			
		} finally {
			deptLoading.value = false;
		}
	} else {
		EOptions.value = [];
	}
};
const invNameRemoteMethod = async (query: any) => {
	if (query) {
		deptLoading.value = true;
		try {
			const params = {
				searchKey: query,
			};
			const { data } = await manageDistanceQueryWarehouse(params);
			EOptions.value = data;
		} finally {
			deptLoading.value = false;
		}
	} else {
		EOptions.value = [];
	}
};
const virtuallyCodeRemoteMethod = async (query: any) => {
	if (query) {
		deptLoading.value = true;
		try {
			const params = {
				virtuallyCode: query,
			};
			const { data } = await queryVirtuallyWarehouse(params);
			virtuallyOptions.value = data;
		} finally {
			deptLoading.value = false;
		}
	} else {
		virtuallyOptions.value = [];
	}
};
const virtuallyNameRemoteMethod = async (query: any) => {
	if (query) {
		deptLoading.value = true;
		try {
			const params = {
				name: query,
			};
			const { data } = await queryVirtuallyWarehouse(params);
			virtuallyOptions.value = data;
		} finally {
			deptLoading.value = false;
		}
	} else {
		virtuallyOptions.value = [];
	}
};
const getmanageDistanceQueryDepartment = async() => {
	const params = {
		warehouseId: addRuleForm.value.warehouseId,
	};
	const { data } = await manageDistanceQueryDepartment(params);
	departmentOptions.value = data;
}
const drawerShow = ref(false);

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	getstorageFeePageList();
};
const clickResetButton = (val: any) => {
	if (val === '重置') {
		listQuery.value = {
			pageNum: 1,
			pageSize: 20,
			invCode: '',
			invName: '',
			states: ['生效中'],

			provinceCode: null,
			province: null,
			cityCode: null,
			city: null,
			areaCode: null,
			area: null,
			virtuallyCode: null,
			virtuallyName: null,
		}
		clickSearch();
	}
};
const clickdrawerShow = () => {
	drawerShow.value = true;
};

// 获取今日凌晨时间
const getTodayZero = () => {
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	return today.getTime();
};
const todayTime = getTodayZero();
const disabledStartDate = (date: any) => {
	return date.getTime() < todayTime;
};
// ========== 失效日期禁用规则：不能小于生效日期 ==========
const disabledEndDate = (date: any) => {
	 // 先拦截历史日期
    if (date.getTime() < todayTime) return true
    // 没有生效日期，全部未来可选
    if (!addRuleForm.value.start) return false

    // ✅关键：把生效日期也置为当天0点，消除时分秒干扰
    const startDate = new Date(addRuleForm.value.start)
    startDate.setHours(0,0,0,0)
    const startTime = startDate.getTime()

    // 失效日期 严格小于生效日期就禁用，【等于可以选】
    return date.getTime() < startTime
};
// 生效日期
const handleStartChange = () => {
	if (!addRuleForm.value.end) return;
	if (new Date(addRuleForm.value.end) < new Date(addRuleForm.value.start)) {
		addRuleForm.value.end = null;
	} else {
	}
};
const changeTaxExcludedPrice = (data: any) => {
	let taxPrice = addRuleForm.value.taxExcludedPrice * (1 + addRuleForm.value.taxRate / 100);
	addRuleForm.value.taxIncludedPrice = Math.round(taxPrice * 100) / 100;
};
const changeRaxRate = (data: any) => {
	let taxPrice = addRuleForm.value.taxExcludedPrice * (1 + addRuleForm.value.taxRate / 100);
	addRuleForm.value.taxIncludedPrice = Math.round(taxPrice * 100) / 100;
};
const departmentChange = (val: any) => {
	const item = departmentOptions.value.find((res: any) => res.id == val);
	addRuleForm.value.departmentName = item.deptName;
	// addRuleForm.value.virtuallyCode = item.virtuallyCode;
	// addRuleForm.value.virtuallyName = item.name;

}
const invCodeChange = (val: any) => {
	const item = EOptions.value.find((res: any) => res.warehouseCode == val);  
	addRuleForm.value.invCode = item.warehouseCode;
	addRuleForm.value.invName = item.name;
	addRuleForm.value.belongTo = item.belongTo;
	addRuleForm.value.type = item.type

	addRuleForm.value.warehouseId = item.id
	addRuleForm.value.regionId = item.deptId
	addRuleForm.value.location = item.address
	addRuleForm.value.facilitator = item.wmName
	addRuleForm.value.state = item.state

	addRuleForm.value.departmentName = null
	addRuleForm.value.departmentId = null
	
	getmanageDistanceQueryDepartment()
	

	addRuleForm.value.invId = item.warehouseCode;
};
const invNameChange = (val: any) => {
	const item = EOptions.value.find((res: any) => res.warehouseCode == val);
	addRuleForm.value.invCode = item.warehouseCode;
	addRuleForm.value.invName = item.name;
	addRuleForm.value.belongTo = item.belongTo;
};
const getdisabled = () => {
	if (addRuleForm.value.id) {
		if (addRuleForm.value.state == '待生效') {
			return false;
		} else {
			return true;
		}
	} else {
		return false;
	}
};
const handleConfirm = async (formEl: any) => {
	if (!formEl) return;
	await formEl.validate((valid: any, fields: any) => {
		if (valid) {
			console.log('submit!',  addRuleForm.value);
			if (!addRuleForm.value.id) {
				
				storageFeeAdd(addRuleForm.value).then((res) => {
					ElMessage.success({
						message: '新建成功',
						type: 'success',
					});
					getstorageFeePageList();
					addVisible.value = false
				});
			} else {
				storageFeeEdit(addRuleForm.value).then((res) => {
					ElMessage.success({
						message: '编辑成功',
						type: 'success',
					});
					getstorageFeePageList();
					addVisible.value = false
				});
			}
		} else {
			console.log('error submit!', fields);
		}
	});
};
const handleCloseAdd = (formEl: any) => {
	if (!formEl) return;
	formEl.resetFields();
	addRuleForm.value = {
		invCode: null,
		invName: null,
		departmentId: null,
		departmentName: null,
		province: null,
		provinceCode: null,
		city: null,
		cityCode: null,
		area: null,
		areaCode: null,
		serviceTime: 2,
		coefficient: 1,
		end: null,
		start: null,
		state: null,
		type: null,
		id: null,
		virtuallyCode: null,
		virtuallyName: null,

		belongTo: '',

		warehouseId: null,
		regionId: null,
		location: null,
		facilitator: null,
	};
	addVisible.value = false;
};

// 获取省市区
const getLinkedProvinceCityAreas = (province: any, city: any, district: any, name: any) => {
	deptLoading.value = true
	const params = {
		province: province,
		city: city,
		district: district,
	};
	getLinkedProvinceCityArea(params).then((res) => {
		deptLoading.value = false;
		provinceOptions.value = res.data.provinceList;
		cityOptions.value = res.data.cityList;
		areaOptions.value = res.data.districtList;
		if (province && !city && !district) {
		}
		if (city && name == '添加') {
			addRuleForm.value.province = res.data.province.name;
			addRuleForm.value.provinceCode = res.data.province.code;
			addRuleForm.value.city = res.data.city.name;
			addRuleForm.value.cityCode = res.data.city.code;
		}
		if (district && name == '添加') {
			addRuleForm.value.province = res.data.province.name;
			addRuleForm.value.provinceCode = res.data.province.code;
			addRuleForm.value.city = res.data.city.name;
			addRuleForm.value.cityCode = res.data.city.code;
			addRuleForm.value.area = res.data.district.name;
			addRuleForm.value.areaCode = res.data.district.code;
		}
		if (city && name == '筛选') {
			listQuery.value.province = res.data.province.name;
			listQuery.value.provinceCode = res.data.province.code;
			listQuery.value.city = res.data.city.name;
			listQuery.value.cityCode = res.data.city.code;
		}
		if (district && name == '筛选') {
			listQuery.value.province = res.data.province.name;
			listQuery.value.provinceCode = res.data.province.code;
			listQuery.value.city = res.data.city.name;
			listQuery.value.cityCode = res.data.city.code;
			listQuery.value.area = res.data.district.name;
			listQuery.value.areaCode = res.data.district.code;
		}
	});
};
// 省
const changeProvinceCode = (e: any) => {
	addRuleForm.value.province = e ? provinceOptions.value.filter((res: any) => res.code == e)[0].name : '';
	getLinkedProvinceCityAreas(addRuleForm.value.province, '', '', '添加');
};
const visibleChangeProvinceCode = (e: any) => {
	if (e) {
		getLinkedProvinceCityAreas(addRuleForm.value.province, '', '', '添加');
	}
};
// 市
const changeCityCode = (e: any) => {
	addRuleForm.value.city = e ? cityOptions.value.filter((res: any) => res.code == e)[0].name : '';
	getLinkedProvinceCityAreas(addRuleForm.value.province, addRuleForm.value.city, '', '添加');
};
const visibleChangeCityCode = (e: any) => {
	if (e) {
		getLinkedProvinceCityAreas(addRuleForm.value.province, addRuleForm.value.city, '', '添加');
	}
};
// 县区
const changeAreaCode = (e: any) => {
	addRuleForm.value.area = e ? areaOptions.value.filter((res: any) => res.code == e)[0].name : '';
	getLinkedProvinceCityAreas(addRuleForm.value.province, addRuleForm.value.city, addRuleForm.value.area, '添加');
};
const visibleChangeAreaCode = (e: any) => {
	if (e) {
		getLinkedProvinceCityAreas(addRuleForm.value.province, addRuleForm.value.city, addRuleForm.value.area, '添加');
	}
};
/// 筛选 
// 省
const changeProvinceCodeQuery= (e: any) => {
	listQuery.value.province = e ? provinceOptions.value.filter((res: any) => res.code == e)[0].name : '';
	getLinkedProvinceCityAreas(listQuery.value.province, '', '', '筛选');
};
const visibleChangeProvinceCodeQuery = (e: any) => {
	if (e) {
		getLinkedProvinceCityAreas(listQuery.value.province, '', '', '筛选');
	}
};
// 市
const changeCityCodeQuery = (e: any) => {
	listQuery.value.city = e ? cityOptions.value.filter((res: any) => res.code == e)[0].name : '';
	getLinkedProvinceCityAreas(listQuery.value.province, listQuery.value.city, '', '筛选');
};
const visibleChangeCityCodeQuery = (e: any) => {
	if (e) {
		getLinkedProvinceCityAreas(listQuery.value.province, listQuery.value.city, '', '筛选');
	}
};
// 县区
const changeAreaCodeQuery = (e: any) => {
	listQuery.value.area = e ? areaOptions.value.filter((res: any) => res.code == e)[0].name : '';
	getLinkedProvinceCityAreas(listQuery.value.province, listQuery.value.city, listQuery.value.area, '筛选');
};
const visibleChangeAreaCodeQuery = (e: any) => {
	if (e) {
		getLinkedProvinceCityAreas(listQuery.value.province, listQuery.value.city, listQuery.value.area, '筛选');
	}
};
const changeInvNameQuery = (e: any) => {
	const item = EOptions.value.find((res: any) => res.name == e);  
	listQuery.value.invCode = item.warehouseCode;
	listQuery.value.invName = item.name;
}
const changeInvCodeQuery = (e: any) => {
	const item = EOptions.value.find((res: any) => res.warehouseCode == e);  
	listQuery.value.invCode = item.warehouseCode;
	listQuery.value.invName = item.name;
}
const changeVirtuallyCodeQuery = (e: any) => {
	const item = virtuallyOptions.value.find((res: any) => res.virtuallyCode == e);  
	listQuery.value.virtuallyCode = item.virtuallyCode;
	listQuery.value.virtuallyName = item.name;
}
const changeVirtuallyNameQuery = (e: any) => {
	const item = virtuallyOptions.value.find((res: any) => res.name == e);  
	listQuery.value.virtuallyCode = item.virtuallyCode;
	listQuery.value.virtuallyName = item.name;
}

onMounted(() => {
	getstorageFeePageList();
	
	// getstorageFeeQueryBelongTos()
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getstorageFeePageList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getstorageFeePageList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getstorageFeePageList();
};

const importButton = () => {
	isVisibleEurbanImport.value = true;
};
const clickExport = () => {
	if (total.value > 30000) {
		isEditRowSave();
	} else {
		showExport.value = true;
	}
};

const isEditRowSave = () => {
	ElMessageBox.confirm('超出后提示“最多导出30000条，请联系系统人员?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {})
		.catch(() => {});
};

const clickEditButton = (row: any, index: any) => {
	console.log('tttttttttttttttttttttttt', row)
	addVisible.value = true;
	addRuleForm.value.invCode = row.invCode;
	addRuleForm.value.invName = row.invName;

	addRuleForm.value.departmentId = row.departmentId;
	addRuleForm.value.departmentName = row.departmentName;

	addRuleForm.value.province = row.province;
	addRuleForm.value.provinceCode = row.provinceCode;
	addRuleForm.value.city = row.city;
	addRuleForm.value.cityCode = row.cityCode;
	addRuleForm.value.area = row.area;
	addRuleForm.value.areaCode = row.areaCode;
	addRuleForm.value.serviceTime = row.serviceTime;
	addRuleForm.value.coefficient = row.coefficient;
	addRuleForm.value.start = row.start;
	addRuleForm.value.end = row.end;
	addRuleForm.value.id = row.id;
	addRuleForm.value.virtuallyCode = row.virtuallyCode;
	addRuleForm.value.virtuallyName = row.virtuallyName;
	addRuleForm.value.state = row.state;

	getLinkedProvinceCityAreas(addRuleForm.value.province, '', '', '添加');
	getLinkedProvinceCityAreas(addRuleForm.value.province, addRuleForm.value.city, '', '添加');
	getLinkedProvinceCityAreas(addRuleForm.value.province, addRuleForm.value.city, addRuleForm.value.area, '添加');

};

const exportModalName = () => {
	let name = '';
	name += 'AMS-营业部E站覆盖城市配置' + dayjs().format('YYYY-MM-DD') + '.xls';
	return name;
};
</script>
<style scoped>
.auto-width-select .el-select-dropdown {
	width: auto !important;
}
</style>

<style lang="scss" scoped>
:deep(.el-drawer.rtl) {
	height: calc(100% - 135px) !important;
	top: 135px !important;
}
:deep(.el-dialog__footer) {
	text-align: center;
}
.page-header {
	padding: 20px 20px 0 20px;
	font-size: 28px;
	font-weight: bold;
	display: flex;
	align-items: center;
	.title {
		font-size: 22px;
		font-weight: bold;
		margin-right: 10px;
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
</style>
