<template>
	<div>
		<!-- E站查询 -->
		<div class="flex align-content page-header">
			<div class="title"><span>E站信息</span><span style="color:#ff0005;"> (E站信息更改请联系今麦郎总部-冰箱管理组调整)</span></div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button  class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button v-if="[1,13,34].some(item => userInfo.roleIds.includes(item)) ? true : false"  class="m-1" type="primary" @click="openAdd">新增</el-button>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item v-if="organization2Show" label="选择战区">
							<el-select v-model="organization2" clearable placeholder="选择战区">
								<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>

						<el-form-item label="E站类型">
							<el-select v-model="type" clearable placeholder="E站类型">
								<el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="E站归属">
							<el-select
								collapse-tags
								:max-collapse-tags="2"
								multiple
								filterable
								v-model="listQuery.belongTos"
								clearable
								class="w100"
								placeholder="E站归属"
							>
								<el-option v-for="item in shopInfo?.belongTos" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="状态">
							<el-select v-model="listQuery.state" clearable placeholder="状态">
								<el-option v-for="item in stateOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="E站编号">
							<el-input v-model="listQuery.warehouseCode" class="input-with-select" clearable placeholder="E站编号">
								<template #append>
									<el-button class="inp" :icon="Search" />
								</template>
							</el-input>
						</el-form-item>
						<el-form-item label="E站名称">
							<el-input v-model="listQuery.warehouseName" class="input-with-select" clearable placeholder="E站名称">
								<template #append>
									<el-button class="inp" :icon="Search" />
								</template>
							</el-input>
						</el-form-item>
						<el-form-item label="服务商名称">
							<el-input v-model="listQuery.wmName" class="input-with-select" clearable placeholder="服务商名称">
								<template #append>
									<el-button class="inp" :icon="Search" />
								</template>
							</el-input>
						</el-form-item>
						<el-form-item label="服务商电话">
							<el-input v-model="listQuery.warehouseMobile" class="input-with-select" clearable placeholder="服务商电话">
								<template #append>
									<el-button class="inp" :icon="Search" />
								</template>
							</el-input>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="clickSearch()">查询</el-button>
						<el-button type="info" @click="clickResetButton()">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</div>
		<!-- 表格 -->
		<PageMain >
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="tableData"
				v-loading="loading"
				style="width: 100%; overflow-x: auto; text-align: center"
				max-height="calc(100vh - 250px)"
			>
				<el-table-column show-overflow-tooltip type="index" fixed :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column fixed  show-overflow-tooltip prop="regionName" label="战区" min-width="140" align="center" />
				<el-table-column fixed show-overflow-tooltip prop="date" label="E站编号" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope == undefined" style="width: 20%; margin-left: 40%" />
						<span v-else class="blue-link" @click="clicKorderNumber(scope.row)">{{ scope.row.warehouseCode }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="name" label="E站名称" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="type" label="E站类型" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="belongTo" label="E站归属" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="address" label="E站地址" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="wmName" label="服务商名称" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="mobile" label="服务商电话" min-width="160" align="center" />
				
				<el-table-column show-overflow-tooltip prop="province" label="省份" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="city" label="城市" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="county" label="区/县" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="lon" label="经度" min-width="140" align="center">
					<template #default="scope">
						<span>{{ parseFloat(scope.row.lon).toString() }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="lat" label="纬度" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.lat == undefined" style="width: 20%; margin-left: 40%" />

						<span>{{ parseFloat(scope.row.lat).toString() }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseNum" label="库位数" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseNum == undefined" style="width: 20%; margin-left: 40%" />

						<span>{{ scope.row.warehouseNum }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="lockNum" label="锁定库位数" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="useNum" label="已使用库位数" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.useNum == undefined" style="width: 20%; margin-left: 40%" />

						<span>{{ scope.row.useNum }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="state" label="状态" min-width="80" align="center">
					<template #default="scope">
						<span v-if="scope.row.state === '0'">有效</span>
						<span v-if="scope.row.state === '1'">无效</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createByName" label="创建人" min-width="210" align="center" />
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="210" align="center" />
				<el-table-column show-overflow-tooltip prop="updateByName" label="更新人" min-width="210" align="center" >
					<template #default="scope">
						<el-divider v-if="scope.row.updateByName == undefined" style="width: 20%; margin-left: 40%" />

						<span>{{ scope.row.updateByName }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="updateAt" label="更新时间" min-width="210" align="center" >
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />

						<span>{{ scope.row.updateAt }}</span>
					</template>
				</el-table-column>
				<!-- <el-table-column show-overflow-tooltip label="操作" min-width="120" fixed="right" align="center"  v-if="[1,13,14].some(item => userInfo.roleIds.includes(item)) ? true : false">
					<template #default="{ row }">
						<div >
							<span style="color: #23a8f2; cursor: pointer" @click="editEStation(row)">编辑</span>
							<span style="color: #c71414; cursor: pointer; margin-left: 10px" @click="deleteRow(row.id)">删除</span>
						</div>
					</template>
				</el-table-column> -->
			</el-table>
			<div class="fenye">
				<div v-if="tableData.length > 0" class="pagination-container">
					<el-pagination
						v-model:current-page="listQuery.page"
						background
						:page-sizes="[10, 20, 30, 40]"
						prev-text="上一页"
						next-text="下一页"
						:page-size="listQuery.pageSize"
						layout="slot, prev, pager, next,sizes"
						:total="listQuery.total"
						@size-change="handleSizeChange"
						@current-change="handleCurrentChange"
					>
						<span style="font-weight: 500; margin-right: 15px">共 {{ listQuery.total }} 条 </span>
						<button type="button" class="btn-prev" @click="firstPage">
							<span>首页</span>
						</button>
					</el-pagination>
				</div>
			</div>
		</PageMain>
		<!--		<ExportModal-->
		<!--			v-if="showExport"-->
		<!--			:name="exportModalName()"-->
		<!--			:query="query"-->
		<!--			:exportFuc="warehouseManageExportList"-->
		<!--			:modelValue="showExport"-->
		<!--			@deleteVisible="showExport = false"-->
		<!--		></ExportModal>-->
		<el-dialog v-model="showExport" title="请选择要导出的表格" width="30%" append-to-body destroy-on-close>
			<el-checkbox-group v-model="exportArr" size="large">
				<el-checkbox label="E站信息" :value="1" size="large"></el-checkbox>
				<el-checkbox label="营业部E站" :value="2"></el-checkbox>
				<el-checkbox label="营业部E站覆盖城市" :value="3"></el-checkbox>
				<el-checkbox label="E站服务价格" :value="4"></el-checkbox>
			</el-checkbox-group>
			<div style="display: flex; justify-content: center; align-items: center; margin-top: 20px">
				<el-button @click="showExport = false">取消</el-button>
				<el-button type="primary" style="margin-left: 40px !important" @click="confirmExport">确定</el-button>
			</div>
		</el-dialog>
		<el-dialog v-model="addDia" :title="isEdit ? '修改E站' : '新增E站'" width="60%" align-center destroy-on-close append-to-body @close="addCancel">
			<div style="display: flex; justify-content: center; align-items: center; flex-wrap: wrap">
				<el-form ref="ruleFormRef" :model="addForm" :rules="rules" label-width="100" class="add-form">
					<el-form-item prop="regionId" label="战区">
						<el-select :disabled="(userInfo.deptLevel == 1 || userInfo.deptLevel == 2) && (isEdit ==  false ) ? false : true" v-model="addForm.regionId"  placeholder="选择战区" clearable filterable>
							<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="E站编号" v-if="isEdit">
						<el-input v-model="addForm.warehouseCode" placeholder="请输入E站编号" disabled></el-input>
					</el-form-item>
					<el-form-item prop="name" label="E站名称">
						<el-input v-model="addForm.name" placeholder="请输入E站名称"></el-input>
					</el-form-item>
					<el-form-item prop="wmName" label="服务商名称">
						<el-input v-model="addForm.wmName" placeholder="请输入服务商名称"></el-input>
					</el-form-item>
					<el-form-item prop="mobile" label="服务商电话">
						<el-input v-model="addForm.mobile" placeholder="请输入服务商电话"></el-input>
					</el-form-item>
					<el-form-item prop="address" label="E站地址">
						<el-input v-model="addForm.address" placeholder="请输入E站地址"></el-input>
						<el-button type="primary" @click="searchMap" style="margin-left: 10px">搜索</el-button>
					</el-form-item>
					<el-form-item label="E站经纬度">
						<el-input v-model="lonLat" disabled></el-input>
					</el-form-item>
					<el-form-item label="省市区">
						<el-input v-model="pCD" disabled></el-input>
					</el-form-item>
					<el-form-item prop="warehouseNum" label="库位数">
						<el-input v-model.number="addForm.warehouseNum" placeholder="请输入库位数"></el-input>
					</el-form-item>
				</el-form>
				<div style="width: 100%; margin-top: 20px">
					<div style="margin-left: 10%; margin-top: 20px" v-if="!isEdit">
						<el-button type="primary" @click="addRow">新增</el-button>
					</div>
					<el-table border :data="addForm.distancePos" :row-key="(row) => row.key" v-if="!isEdit" style="width: 80%; margin-left: 10%">
						<el-table-column show-overflow-tooltip type="index" label="序号" min-width="60" align="center"></el-table-column>
						<el-table-column show-overflow-tooltip label="营业部" align="center" min-width="120">
							<template #default="{ row }">
								<el-select v-model="row.departmentId" placeholder="选择营业部" clearable filterable>
									<el-option v-for="item in dept" :key="item.id" :label="item.deptName" :value="item.id" />
								</el-select>
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="省市区" min-width="170" align="center">
							<template #default="{ row }">
								<el-cascader
									style="width: 100%"
									:props="props"
									ref="ssqcascader"
									:options="ssqOptions"
									:show-all-levels="true"
									filterable
									v-model="row.areaCodes"
									@change="areaCodesChange($event, row)"
									clearable
								/>
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="操作" align="center">
							<template #default="{ $index }">
								<span style="color: #c71414; cursor: pointer" @click="deleteV($index)">删除</span>
							</template>
						</el-table-column>
					</el-table>
					<div class="btn-row">
						<el-button @click="addCancel">取消</el-button>
						<el-button type="primary" style="margin-left: 40px" @click="addConfirm(ruleFormRef)">确定</el-button>
					</div>
				</div>
			</div>
			<el-dialog v-model="addressShow" title="选择地址" width="35%" append-to-body destroy-on-close>
				<div id="container" class="map" style="height: 280px; border-radius: 5px"></div>
				<el-radio-group v-model="radio">
					<el-radio v-for="(item, index) in resultAddress" :value="item.id" :key="item.id">
						{{ index + 1 + ' ' + item.pname + item.cityname + item.adname + item.address }}
					</el-radio>
				</el-radio-group>
				<div class="btn-row">
					<el-button @click="addressShow = false">取消</el-button>
					<el-button type="primary" style="margin-left: 40px" @click="selectAddress">确定</el-button>
				</div>
			</el-dialog>
		</el-dialog>
		<el-dialog width="500" v-model="showTelError" title="提示">
			<div class="text-center">AMS经销商电话需要与网点通以及报单系统保持一致,若需要更改电话请联系所长/部长进行维护。建议与报单系统电话一致</div>
			<div class="text-center mt-5">
				联系电话：{{ errorInfo.directorName }} {{ errorInfo.directorMobile }} {{ errorInfo.managerName }} {{ errorInfo.managerMobile }}
			</div>
		</el-dialog>
	</div>
</template>
<script lang="ts" setup  name="E站信息">
import { useRoute, useRouter } from 'vue-router';
import {
	warehouselist,
	warehouseManageExportList,
	fetchEshopInfoApi,
	exportDistances,
	exportPrices,
	exportVirtuallyList,
	getAllDepartmentsByRegion,
} from '/@/api/cgsq';
import { getDeptList } from '/@/api/relocation';
import { Search } from '@element-plus/icons-vue';
import { Local } from '../../utils/storage';
import utils from '/@/utils';
import AddFormBo from '/@/views/warehouse/bo/AddFormBo';
import AMapLoader from '@amap/amap-jsapi-loader';
import { ElMessage, FormInstance, FormRules } from 'element-plus';
import AddFormTableBo from '/@/views/warehouse/bo/AddFormTableBo';
import { ref, reactive } from 'vue';
import { addEStation, deleteEStation, editStation, getProvinceCityAreaTree } from '/@/api/WareHouse';

interface options {
	value: number | string | null;
	label: number | string | null;
}

window._AMapSecurityConfig = {
	securityJsCode: 'e3bf10a01ba9d202367c014ecb28729e', // 安全密钥
};

const showTelError = ref<boolean>(false);
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const selectType = ref(1);
const radio = ref(null);
const searchKey = ref();
const showExport = ref<boolean>(false);
const addressShow = ref<boolean>(false);
const shopInfo = ref<any>({});
const badges = computed(() => {
	let count = 0;
	if (organization2.value) count++;
	if (type.value) count++;
	if (listQuery.value.belongTos.length > 0) count++;

	if (listQuery.value.warehouseName) count++;
	if (listQuery.value.wmName) count++;
	if (listQuery.value.warehouseMobile) count++;
	if (listQuery.value.warehouseCode) count++;
	if (listQuery.value.state) count++;


	return count ? count : '';
});
const router = useRouter();
const route = useRoute();
const loading = ref(false);
const ruleFormRef = ref<FormInstance>();
const addDia = ref(false);
const addForm = ref<AddFormBo>(new AddFormBo());
const mapKey = ref();
const lonLat = ref();
const pCD = ref();
const isEdit = ref(false);
const tableData = ref([]);
const addData = ref([]);
const exportArr = ref<Array<number>>([]);
const wareHouseId = ref(null); // 仓库id
const type = ref();
const organization2 = ref();
const organization2Show = ref();
const errorInfo = ref<any>({});

const rules = reactive<FormRules>({
	regionId: [{ required: true, message: '请选择战区', trigger: 'blur' }],
	name: [{ required: true, message: '请填写E站名称', trigger: 'blur' }],
	wmName: [{ required: true, message: '请填写服务商名称', trigger: 'blur' }],
	mobile: [
		{ required: true, message: '请填写服务商电话', trigger: 'blur' },
		{
			validator: (rule, value, callback) => {
				const phoneRegex = /^1[3-9]\d{9}$/;
				if (!phoneRegex.test(value)) {
					callback(new Error('手机号格式不正确'));
				} else {
					callback();
				}
			},
			trigger: 'blur',
		},
	],
	address: [{ required: true, message: '请选择地址', trigger: 'blur' }],
	warehouseNum: [
		{ required: true, message: '请填写库位数', trigger: 'blur' },
		{
			validator: (rule, value, callback) => {
				if (value <= 0) {
					callback(new Error('库位数必须大于0'));
				} else {
					callback();
				}
			},
			trigger: 'blur',
		},
	],
});
const typeOptions = ref<options[]>([
	{
		value: 'E站A',
		label: 'E站A',
	},
	{
		value: 'E站B',
		label: 'E站B',
	},
]);
const stateOptions =  ref<options[]>([
	{
		value: '有效',
		label: '有效',
	},
	{
		value: '无效',
		label: '无效',
	},
]);
const organization2Options = ref<options[]>([]);
const props = {
	checkStrictly: false,
	label: 'name',
	value: 'code',
};
const ssqOptions = ref([]);
const areaCode = ref<any>([]);
// 分页
const listQuery = ref({
	searchKey: searchKey.value,
	selectType: selectType.value,
	regionId: organization2.value,
	type: type.value,
	belongTos: [],
	total: 200, // 总条数
	page: 1, // 页码，默认第一页
	pageSize: 20, // 每页多少条数据
	warehouseName: null,
	wmName: null,
	warehouseMobile: null,
	warehouseCode: null,
	state: '有效'
});
const query = ref<any>({
	searchKey: searchKey.value,
	selectType: selectType.value,
	wareHouseId: wareHouseId.value,
	regionId: organization2.value,
	type: type.value,
	belongTos: listQuery.value.belongTos,
	warehouseName: listQuery.value.warehouseName,
	wmName: listQuery.value.wmName,
	warehouseMobile: listQuery.value.warehouseMobile,
	warehouseCode: listQuery.value.warehouseCode,
	state: listQuery.value.state == '有效' ? 0 :  listQuery.value.state == '无效' ? 1 : '',
});
const getDeptLists = async (p0?: null) => {
	const data = await getDeptList(null);
	organization2Options.value = data.data.map((res: any, index: any) => {
		res.value = res.id;
		res.label = res.deptName;
		return res;
	});
};
const handleSizeChange = (val: number) => {
	listQuery.value.pageSize = val;
	// console.log(`每页${val}条`);
	handleSearch();
};

const fetchEshopInfo = async () => {
	const { data } = await fetchEshopInfoApi();
	const outputObject: any = {};
	for (const key in data) {
		if (data.hasOwnProperty(key)) {
			outputObject[key] = data[key].map((item: any) => ({ label: item, value: item }));
		}
	}
	shopInfo.value = outputObject;
};
fetchEshopInfo();

const handleCurrentChange = (val: number) => {
	listQuery.value.page = val;
	// console.log(`第${val}页`);
	handleSearch();
};
const firstPage = () => {
	listQuery.value.page = 1;
	handleSearch();
};
const clicKorderNumber = (val: any) => {
	router.push({
		path: '/EStation/warehouse/detail',
		query: { id: val.id, warehouseCode: val.warehouseCode },

	});
};
const handleSearch = async () => {
	loading.value = true;
	const params = {
		wareHouseId: wareHouseId.value,
		searchKey: listQuery.value.searchKey,
		selectType: listQuery.value.selectType,
		regionId: listQuery.value.regionId,
		pageNum: listQuery.value.page,
		pageSize: listQuery.value.pageSize,
		type: listQuery.value.type,
		belongTos: listQuery.value.belongTos,

		warehouseName: listQuery.value.warehouseName,
		wmName: listQuery.value.wmName,
		warehouseMobile: listQuery.value.warehouseMobile,
		warehouseCode: listQuery.value.warehouseCode,
		state: listQuery.value.state == '有效' ? 0 :  listQuery.value.state == '无效' ? 1 : '',
	};
	const response = await warehouselist(params);
	tableData.value = response.data.rows;
	listQuery.value.total = response.data.total;
	loading.value = false;
	drawerShow.value = false;
};
const clickSearch = () => {
	listQuery.value.selectType = selectType.value;
	listQuery.value.searchKey = searchKey.value;
	listQuery.value.regionId = organization2.value;
	listQuery.value.type = type.value;
	listQuery.value.page = 1

	query.value.warehouseName = listQuery.value.warehouseName
	query.value.wmName = listQuery.value.wmName
	query.value.warehouseCode = listQuery.value.warehouseCode
	query.value.warehouseMobile = listQuery.value.warehouseMobile
	query.value.state = listQuery.value.state == '有效' ? 0 :  listQuery.value.state == '无效' ? 1 : '',

	query.value.searchKey = searchKey.value;
	query.value.selectType = selectType.value;
	query.value.regionId = organization2.value;
	query.value.type = type.value;
	query.value.wareHouseId = null;
	query.value.belongTos = listQuery.value.belongTos;
	wareHouseId.value = null;
	handleSearch();
};
const clickResetButton = () => {
	(organization2.value = null), (type.value = null);
	selectType.value = 1;
	searchKey.value = null;
	listQuery.value.searchKey = null;
	listQuery.value.selectType = 1;
	listQuery.value.regionId = null;
	listQuery.value.type = null;
	listQuery.value.belongTos = [];
	listQuery.value.warehouseName = null
	listQuery.value.wmName = null
	listQuery.value.warehouseCode = null
	listQuery.value.warehouseMobile = null
	listQuery.value.state = '有效'




	query.value.warehouseName = null
	query.value.wmName = null
	query.value.warehouseCode = null
	query.value.warehouseMobile = null
	query.value.state = listQuery.value.state == '有效' ? 0 :  listQuery.value.state == '无效' ? 1 : '',
	query.value.searchKey = searchKey.value;
	query.value.selectType = selectType.value;
	query.value.regionId = organization2.value;
	query.value.type = type.value;
	query.value.belongTos = [];
	handleSearch();
};
const clickExport = () => {
	showExport.value = true;
};
const exportModalName = () => {
	let name = '';
	name += userInfo.deptName + 'E站查询.xls';
	return name;
};
onMounted(() => {
	wareHouseId.value = route.query.entityWarehouseId;
	addForm.value.regionId = userInfo.deptLevel == 1 || userInfo.deptLevel == 2 ?  null : userInfo.deptId 
	organization2Show.value = userInfo.deptLevel == 1 || userInfo.deptLevel == 2 ? true : false;
	getDeptLists();
	handleSearch();
	fetchDept();
	getPutInApplyOrderAreasTree();
});
const openAdd = () => {
	addForm.value.regionId = userInfo.deptLevel == 1 || userInfo.deptLevel == 2 ?  null : userInfo.deptId 
	organization2Show.value = userInfo.deptLevel == 1 || userInfo.deptLevel == 2 ? true : false;
	isEdit.value = false;
	// addDia.value = true;
	router.push({
		path: '/EStation/warehouse/add',
		query: {
			// assetCode: ''
		},
	})
};
const confirmExport = () => {
	console.log(exportArr.value);
	const Dictionaries_Arr = [
		{
			name: 'E站信息.xls',
			fuc: () => warehouseManageExportList(query.value),
		},
		{
			name: '营业部E站.xls',
			fuc: () => exportVirtuallyList(query.value),
		},
		{
			name: '营业部E站覆盖城市.xls',
			fuc: () => exportDistances(query.value),
		},
		{
			name: 'E站服务价格.xls',
			fuc: () => exportPrices(query.value),
		},
	];
	const arr: any = [];
	Dictionaries_Arr.forEach((item, index) => {
		if (exportArr.value.includes(index + 1)) {
			arr.push(item);
		}
	});
	console.log('func', arr);
	Promise.all(arr.map((i: any) => i.fuc())).then((res) => {
		arr.forEach((item: any, index: any) => {
			utils.exportDocument(res[index], item.name);
		});
	});
};
const MapInstance = ref<any>(null);
const resultAddress = ref<any>([]);
	// 
const loadMap = () => {
	AMapLoader.load({
		key: '7bd139a7104ba521daec31c25dde9bbb', //key值
		version: '1.4.15',
		plugins: ['AMap.PlaceSearch'],
	})
		.then((AMap) => {
			const mapInstance = new AMap.Map('container', {
				viewMode: '2D',
				zoom: 11,
				center: [113.984358, 35.288668],
				layers: [new AMap.TileLayer.Satellite(), new AMap.TileLayer.RoadNet()],
			});
			mapInstance.on('click', (e: any) => {
				const lng = e.lnglat.getLng();
				const lat = e.lnglat.getLat();
				console.log(lng, lat);
			});
			MapInstance.value = mapInstance;
			nextTick(() => {
				const placeSearch = new AMap.PlaceSearch({
					city: '',
					map: MapInstance.value,
				});
				console.log(addForm.value.address);
				placeSearch.search(addForm.value.address, (status: any, result: any) => {
					console.log('a', result);
					if (status === 'complete' && result.info === 'OK') {
						const pois = result.poiList.pois;
						resultAddress.value = pois;
						if (pois.length > 0) {
							const { location } = pois[0];
							MapInstance.value.setCenter(location);
						}
					} else {
						ElMessage.error('搜索失败或无结果');
					}
				});
			});
		})
		.catch((e) => {
			console.log(e);
		});
};
const searchMap = () => {
	addressShow.value = true;
	nextTick(() => {
		loadMap();
	});
};
const selectAddress = () => {
	let info: any = {};
	resultAddress.value.forEach((item: any) => {
		if (item.id == radio.value) {
			info = item;
		}
	});
	addForm.value = Object.assign(addForm.value, {
		address: info.pname + info.cityname + info.adname + info.address,
		countyCode: info.adcode + '000000',
		lat: info.location.lat,
		lon: info.location.lng,
	});
	lonLat.value = info.location.lat + ',' + info.location.lng;
	pCD.value = info.pname + info.cityname + info.adname;
	addressShow.value = false;
	nextTick(() => {
		radio.value = null;
		resultAddress.value = [];
	});
};
const addRow = () => {
	const bo = new AddFormTableBo();
	if (addForm.value.distancePos.length == 0) {
		bo.key = 1;
	} else {
		bo.key = addForm.value.distancePos[addForm.value.distancePos.length - 1].key + 1;
	}
	addForm.value.distancePos.push(bo);
};
const dept = ref<any>([]);
const fetchDept = async () => {
	const { data } = await getAllDepartmentsByRegion(userInfo.deptId);
	dept.value = data;
};
const getPutInApplyOrderAreasTree = async () => {
	const data = await getProvinceCityAreaTree();
	ssqOptions.value = data.data;
};
const areaCodesChange = (e: any, row: any) => {
	console.log(e, row);
	if (e.length == 3) {
		row.provinceCode = e[0];
		row.cityCode = e[1];
		row.areaCode = e[2];
		row.province = filterTree(e[0]);
		row.city = filterTree(e[1]);
		row.area = filterTree(e[2]);
	}
};
const filterTree = (code: any) => {
	let name = null;
	function recursion(arr: Array<any>) {
		arr.forEach((item) => {
			if (item.code == code) {
				console.log(1);
				name = item.name;
			}
			if (item.children.length > 0) {
				recursion(item.children);
			}
		});
	}
	recursion(ssqOptions.value);
	return name;
};
const addConfirm = async (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	await formEl.validate((valid, fields) => {
		if (valid) {
			if (!lonLat.value) {
				ElMessage.warning('请选择E站地址');
				return;
			}
			if (isEdit.value) {
				editStation(addForm.value).then((res) => {
					console.log(res);
					if (res.success && res.code !== '-1') {
						ElMessage.success('修改成功');
						addDia.value = false;
						handleSearch();
						nextTick(() => {
							addForm.value = new AddFormBo();
							lonLat.value = null;
							pCD.value = null;
						});
					} else {
						ElMessage.error('修改失败');
						showTelError.value = true;
						errorInfo.value = res.data;
					}
				});
			} else {
				addEStation(addForm.value).then((res) => {
					if (res.success) {
						ElMessage.success('添加成功');
						addDia.value = false;
						handleSearch();
						nextTick(() => {
							addForm.value = new AddFormBo();
							lonLat.value = null;
							pCD.value = null;
						});
					} else {
						ElMessage.warning(res.message);
					}
				});
			}
		}
	});
};
const addCancel = () => {
	addForm.value = new AddFormBo();
	lonLat.value = null;
	pCD.value = null;
	addDia.value = false;
};
const deleteRow = (id: string) => {
	ElMessageBox.confirm('确定要删除吗？', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
	}).then(() => {
		deleteEStation(id).then((res) => {
			if (res.success) {
				ElMessage.success('删除成功');
				handleSearch();
			} else {
				ElMessage.error(res.message);
			}
		});
	});
};
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.page
	const pageSize = listQuery.value.pageSize
	return (pageNum - 1) * pageSize + index + 1;
};
const editEStation = (row: any) => {
	// row.regionId = Number( row.regionId)
	// addForm.value = Object.assign(addForm.value, row);
	// lonLat.value = addForm.value.lat + ',' + addForm.value.lon;
	// pCD.value = row.province + row.city + row.county;
	// isEdit.value = true;
	// addDia.value = true;

	router.push({
		path: '/EStation/warehouse/edit',
		state: { id: row.id },
	});
};
const deleteV = (index: number) => {
	addForm.value.distancePos.splice(index, 1);
};
</script>
<style lang="scss" scoped>
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
.page-header {
	padding: 20px 20px 0 20px;
	font-size: 28px;
	font-weight: bold;
	display: flex;
	align-items: center;
	justify-content: space-between;
	.title {
		margin-right: 10px;
		font-size: 22px;
		font-weight: bold;
	}
}
.fenye {
	display: flex;
	justify-items: center;
	align-items: center;
	flex-direction: column;
	padding: 30px 0;
}
.blue-link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
.add-form {
	width: 80%;
	.el-input, .el-select {
		width: 80%;
	}

}
.btn-row {
	display: flex;
	justify-content: center;
	align-items: center;
	margin-top: 30px;
}
</style>
