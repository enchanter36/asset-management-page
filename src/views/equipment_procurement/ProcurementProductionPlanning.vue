<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">
				采购备产计划
				<el-button type="primary"  size="Default" @click="clickAddButton()">
					<el-icon :size="20" color="#FFFFFF">
						<Plus />
					</el-icon>
					 新增
				</el-button>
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
							<el-input v-model="listQuery.code" :suffix-icon="Search" class="w100" placeholder="请输入备产计划单号" />
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.status" clearable placeholder="请选择单据状态" filterable @change="changeGetSubdivision">
								<el-option v-for="item in statusOption" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.manufacturer" clearable placeholder="请选择冰箱厂商" filterable>
								<el-option v-for="item in manufacturerOption" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-date-picker
							 	class="w100"
								v-model="listQuery.year"
								value-format="YYYY"
								type="year"
								placeholder="请选择年度"
								:disabled-date="pickerOptions"
							/>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.arrivalMonth" clearable placeholder="请选择到货月度" filterable>
								<el-option v-for="item in arrivalMonthOption" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.brand" clearable placeholder="请选择品牌" filterable>
								<el-option v-for="item in brandOption" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.devSpecification" clearable placeholder="请选择规格型号" filterable>
								<el-option v-for="item in devSpecificationOption" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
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
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				style="width: 100%"
				:header-cell-class-name="tableHeaderClassName"
				max-height="75vh"
			>
				<el-table-column type="index" :index="fetchIndex" label="序号" min-width="80" align="center" show-overflow-tooltip> </el-table-column>
				
				<el-table-column prop="code" label="备产计划单号" min-width="240" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.code == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.code }}
					</template>
				</el-table-column>
				<el-table-column prop="statusStr" label="单据状态" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.statusStr == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.statusStr }}
					</template>
				</el-table-column>
				<el-table-column prop="manufacturer" label="冰箱厂商" min-width="110" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.manufacturer == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.manufacturer }}
					</template>
				</el-table-column>
				<el-table-column prop="year" label="年度" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.year == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.year }}
					</template>
				</el-table-column>
				<el-table-column  label="到货月份" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<div >
							<el-divider v-if="scope.row.arrivalMonth == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.arrivalMonth  }}</span>	
						</div>	
					</template>
				</el-table-column>
				<el-table-column label="规格型号" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<div>
							<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.devSpecification  }}</span>	
						</div>	
					</template>
				</el-table-column>
				<el-table-column label="版本" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<div>
							<el-divider v-if="scope.row.version == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.version  }}</span>	
						</div>	
					</template>
				</el-table-column>
				<el-table-column label="品牌" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<div>
							<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.brand  }}</span>	
						</div>	
					</template>
				</el-table-column>
				<el-table-column label="备产数量(台)" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<div>
							<el-divider v-if="scope.row.stockUpNum == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.stockUpNum  }}</span>	
						</div>	
					</template>
				</el-table-column>
				<el-table-column label="发货申请数量(台)" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<div>
							<el-divider v-if="scope.row.deliverNum == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.deliverNum  }}</span>	
						</div>	
					</template>
				</el-table-column>
				<el-table-column label="验收完成数量" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<div>
							<el-divider v-if="scope.row.acceptanceNum == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.acceptanceNum  }}</span>	
						</div>	
					</template>
				</el-table-column>
				<el-table-column label="备产计划PDF" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
							<el-divider v-if="scope.row.pdfUrl == undefined" style="width: 20%; margin-left: 40%" /> 
							<el-link :href="scope.row.pdfUrl" type="primary" target="_blank">{{ scope.row.pdfUrl }}</el-link>
					</template>
				</el-table-column>
				<el-table-column label="创建人" min-width="220" align="center" show-overflow-tooltip>
					<template #default="scope">
							<el-divider v-if="scope.row.createUser == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.createUser  }}</span>	
					</template>
				</el-table-column>
				<el-table-column label="创建时间" min-width="220" align="center" show-overflow-tooltip>
					<template #default="scope">
							<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.createAt  }}</span>	
					</template>
				</el-table-column>
				<el-table-column prop="confirmTime" label="厂商确认/取消时间" min-width="220" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.confirmTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.confirmTime }}
					</template>
				</el-table-column>
				<el-table-column prop="updateAt" label="数据更新时间" min-width="220" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.updateAt }}
					</template>
				</el-table-column>
				<el-table-column prop="applyName" label="操作" min-width="180" fixed="right" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-button  type="text" class="look-button" @click="handleEdit(scope.$index, scope.row)">修改</el-button>
						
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
			:exportFuc="stockUpPlanExportList"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="采购备产计划">
import { configControllerGetSubdivision } from '../../api/assetList';

import { 
   
} from '../../api/systemConfiguration';
import {
	stockUpPlanQueryList,
	stockUpPlanExportList
} from '../../api/equipment_procurement'
import {
	fetchBrandListApi,
	fetchSpecificationListApi,
	fetchManufacturerListApi
} from '/@/api/fridgeConfig'
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search, Plus } from '@element-plus/icons-vue';

interface options {
	value: number | string | null;
	label: number | string | null;
	level?: number | string | null;
}
interface options1 {
	value: number | string | null;
	label: number | string | null;
}
const badges = computed(() => {
	let count = 0;
	if (listQuery.value.code) count++;
	if (listQuery.value.status) count++;
	if (listQuery.value.manufacturer) count++;
	if (listQuery.value.year) count++;
	if (listQuery.value.arrivalMonth) count++;
	if (listQuery.value.brand) count++;
	if (listQuery.value.devSpecification) count++;
	return count ? count : '';
});
const statusOption = ref<any>([
	{
		value: '0',
		label: '待确认'
	},
	{
		value: '1',
		label: '已确认'
	},
	{
		value: '2',
		label: '已拒绝'
	},
	{
		value: '3',
		label: '已取消'
	},
	{
		value: '4',
		label: '已作废'
	}
])
const manufacturerOption = ref<any>([])
const arrivalMonthOption = ref<any>([
	{
		value: '01',
		label: '01'
	},
	{
		value: '02',
		label: '02'
	},
	{
		value: '03',
		label: '03'
	},
	{
		value: '04',
		label: '04'
	},
	{
		value: '05',
		label: '05'
	},
	{
		value: '06',
		label: '06'
	},
	{
		value: '07',
		label: '07'
	},
	{
		value: '08',
		label: '08'
	},
	{
		value: '09',
		label: '09'
	},
	{
		value: '10',
		label: '10'
	},
	{
		value: '11',
		label: '11'
	},
	{
		value: '12',
		label: '12'
	},
])
const brandOption = ref<any>([])
const devSpecificationOption = ref<any>([])
const zhanquValue = ref()
const daquValue = ref()

const editStatus = ref(false);
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);

const pickerOptions = (time: any) => {
    return new Date().getFullYear() > time.getFullYear();
};

let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;


const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref<any>({
	pageNum: 1,
	pageSize: 20,
	code: '',
	status: '',
	manufacturer: '',
	year: '',
	arrivalMonth: '',
	brand: '',
	devSpecification: ''
});
// 获取厂商
const getfetchManufacturerListApi = () => {
	fetchManufacturerListApi().then(res => {
		manufacturerOption.value = res.data.map((item:any) => {
			return {
				label: item,
				value: item
			}
		})
	})
}
//获取品牌
const getfetchBrandListApi = () => {
	fetchBrandListApi().then(res => {
		brandOption.value = res.data.map((item:any) => {
			return {
				label: item,
				value: item
			}
		})
	})
}
//获取型号
const getfetchSpecificationListApi = () => {
	fetchSpecificationListApi().then(res => {
		devSpecificationOption.value = res.data.map((item:any) => {
			return {
				label: item,
				value: item
			}
		})
	})
}

const getstockUpPlanQueryList = async() => {
	loading.value = true;
	const data = await stockUpPlanQueryList(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	getstockUpPlanQueryList();
	drawerShow.value = false;
};
const clickResetButton = () => {
	listQuery.value.pageNum = '';
	listQuery.value.code = '';
	listQuery.value.status = '';
	listQuery.value.manufacturer = '';
	listQuery.value.year = '';
	listQuery.value.arrivalMonth = '';
	listQuery.value.brand = '';
	listQuery.value.devSpecification = '';
	getyear()
	clickSearch();
};
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
const getyear = () => {
	if(new Date().getMonth() <=10 ) {
		let date = new Date().getFullYear()
		listQuery.value.year = date.toString()
	} else if(new Date().getMonth() > 10) {
		let date = new Date().getFullYear() + 1
		listQuery.value.year = date.toString()
	}
}
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getstockUpPlanQueryList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getstockUpPlanQueryList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getstockUpPlanQueryList();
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
		.then(() => {
			
		})
		.catch(() => {});
};
const exportModalName = () => {
	let name = '';
	name +=
		'采购备产计划.xls';
	return name;
};
const router = useRouter();
const handleEdit = (index: any,row: any) => {
	console.log('wwwwwwwwwwwwwwwwrow', row)
	//  router.push({ name: 'viewAttendPerson', params: { list: JSON.stringify(row) } })
	router.push({
		path: '/equipment_procurement/ProcurementProductionPlanning/edit',
		// query: {
		// 	row: JSON.stringify(row),
		// 	// id: val.id,
		// },
		state: { row: JSON.stringify(row) }
	});
	
}

const clickAddButton = () => {
	router.push({
		path: '/equipment_procurement/ProcurementProductionPlanning/add',
		query: {
			// processId: val.processId,
			// id: val.id,
		},
	});
}
onMounted(() => {
	
	getyear()
	getstockUpPlanQueryList();
	getfetchBrandListApi()
	getfetchSpecificationListApi()
	getfetchManufacturerListApi()

});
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
</style>
