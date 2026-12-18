<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title flex align-content" >
                <div>年度需求计划</div>
                <div><el-button  v-if="[1,14].some(item => userInfo.roleIds.includes(item)) ? true : false" type="primary" class="m-1"  size="small" @click="clickAddDialogVisible">新建</el-button></div>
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
						<el-form-item  >
							<el-input :suffix-icon="Search" v-model="listQuery.serialNumber" class="w100" placeholder="请输入需求单号" clearable/>
						</el-form-item>
						<el-form-item  >
							<el-select v-model="listQuery.yearList" :loading="loadingSelect" clearable placeholder="请选择需求年份" multiple collapse-tags>
								<el-option v-for="item in yearListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item  >
							<el-select v-model="listQuery.brandList" :loading="loadingSelect" clearable placeholder="请选择品牌"  multiple collapse-tags>
								<el-option v-for="item in brandListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>

						<el-form-item  >
							<el-select v-model="listQuery.specificationList" :loading="loadingSelect" clearable placeholder="请选择规格型号"  multiple collapse-tags>
								<el-option v-for="item in specificationListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item >
							<el-select v-model="listQuery.statusList" :loading="loadingSelect" clearable placeholder="请选择状态"   multiple collapse-tags>
								<el-option v-for="item in statusListOptions" :key="item.value" :label="item.label" :value="item.value" />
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
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				style="width: 100%"
				:header-cell-class-name="tableHeaderClassName"
				max-height="75vh"
			>
                <el-table-column
                show-overflow-tooltip fixed type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column fixed show-overflow-tooltip prop="serialNumber" label="需求单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.serialNumber == undefined" style="width: 20%; margin-left: 40%" />
						<span @click="handleClick(scope.row)" class="blue-link">{{  scope.row.serialNumber }}</span>
					</template>
				</el-table-column>
				
				<el-table-column fixed show-overflow-tooltip prop="year" label="需求年份" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.year == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.year }}
					</template>
				</el-table-column>
				<el-table-column fixed show-overflow-tooltip prop="brand" label="品牌" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.brand }}
					</template>
				</el-table-column>
				<el-table-column fixed show-overflow-tooltip prop="specification" label="规格型号" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.specification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.specification }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="demandNum" label="需求数量(台)" min-width="240" align="center">
					<template #default="scope">
						<el-input-number 	v-if="editRowIndex === scope.$index" v-model="editableRowData.demandNum" :min="0" :precision="0" :step="1"   />
						<div v-if="editRowIndex !== scope.$index">{{ scope.row.demandNum }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="leftDemandNum" label="剩余需求数量(台)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.leftDemandNum == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.leftDemandNum }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="monthDemandNum" label="月度需求数量(台)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.monthDemandNum == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.monthDemandNum }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="purchaseNum" label="采购数量(台)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.purchaseNum == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.purchaseNum }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="purchaseCompletion" label="采购完成度(%)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.purchaseCompletion == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.purchaseCompletion }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="acceptanceNum" label="验收数量(台)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.acceptanceNum == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.acceptanceNum }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="acceptanceCompletion" label="验收完成度(%)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.acceptanceCompletion == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.acceptanceCompletion }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="statusName" label="状态" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.statusName == undefined" style="width: 20%; margin-left: 40%" />              
						{{ scope.row.statusName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.manufacturer == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.manufacturer }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createByName" label="创建人" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createByName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createByName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createAt }}
					</template>
				</el-table-column>
				<el-table-column v-if="[1,14].some(item => userInfo.roleIds.includes(item)) ? true : false" fixed="right" label="操作" min-width="150" align="center">
					<template #default="scope">
						<div >
							<el-button
								class="edit-button"
								v-if="(editRowIndex !== scope.$index) && (scope.row.statusName == '进行中')"
								type="primary"
								link
								@click="clickEditRow(scope.row, scope.$index)"
								>编辑</el-button
							>
							<el-button
								class="edit-button"
								v-if="editRowIndex === scope.$index"
								type="primary"
								link
								@click="clickconfirmButton(scope.row, scope.$index)"
								>确定
							</el-button>
							<el-button v-if="editRowIndex === scope.$index" type="primary" link @click="clickCancelButton(scope.row, scope.$index)"
								>取消
							</el-button>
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
			:exportFuc="demandYearExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="addDialogVisible" title="新建年度需求计划" min-width="1000" align-center class="dialog-add">
			<div class="content-box">
				<div>
					<span>1、请选择需求计划年度：</span>
					<el-select v-model="addYear" class="select-width" :loading="loadingSelect" clearable placeholder="请选择" @change="changeAddYear()" >
						<el-option v-for="item in addYearOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
				</div>
				<div>
					<div>2、请维护需求计划：</div>
					<div class="fuTishi">默认展示计划年度允许采购且未下需求的品牌&规格型号，需求量为0的不生成需求单</div>
				</div>
				<div>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
						v-loading="loading"
						:data="addXuQiuList"
						style="width: 100%"
						:header-cell-class-name="tableHeaderClassName"
						max-height="55vh"
					>
						<el-table-column
						show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
						<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="180" align="center">
							<template #default="scope">
								<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />
								{{ scope.row.brand }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="180" align="center">
							<template #default="scope">
								<el-divider v-if="scope.row.specification == undefined" style="width: 20%; margin-left: 40%" />
								{{ scope.row.specification }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="demandNum" label="需求数量" min-width="180" align="center">
							<template #default="scope">
								<el-input-number v-model="scope.row.demandNum" :min="0" :precision="0" :step="1"   @change="handleDemandNumChange" />
							</template>
						</el-table-column>
					</el-table>
				</div>
				<div>总计台数: <span style="color:#ff4c50 ;">{{ demandNumSum }}</span> 台</div>
			</div>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="addDialogVisible = false">取消</el-button>
					<el-button type="primary" @click="clickAddConfirm()"> 确定 </el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="年度需求计划">
import { demandYearFetchPageList, demandYearExport ,demandYearGetPageYearList,configControllerAmsConfigSpecification, configControllerAmsConfigBrand, demandYearGetDemandYearDetailList, demandYearSaveYearDemand, demandYearUpdateDemandNum } from '../../api/PurchasingManagement';


import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
const router = useRouter();
const route = useRoute();
interface options {
	value: number | string | null;
	label: number | string | null;
	level: number | string | null;
}
const addYear = ref(dayjs().format('YYYY'))
const addYearOptions = ref([
	{
		label: dayjs().format('YYYY'),
		value: dayjs().format('YYYY')
	},
	{
		label: dayjs().add(1, 'y').format('YYYY') ,
		value: dayjs().add(1, 'y').format('YYYY') 
	},
])
const badges = computed(() => {
	let count = 0;

	if (listQuery.value.serialNumber) count++;
	if (listQuery.value.yearList.length > 0) count++;
	if (listQuery.value.brandList.length > 0) count++;
	if (listQuery.value.specificationList.length > 0) count++;
	if (listQuery.value.statusList.length > 0) count++;
	
	
	return count ? count : '';
});
const addDialogVisible = ref(false)
const demandNumSum = ref(0)
const drawerShow = ref(false);
const editableRowData = ref({
	demandNum: 0,
})
const editStatus = ref(false)
const editRowIndex = ref();
const userInfo = Local.get('userInfo');
const loading = ref(false);
const yearListOptions = ref<options[]>([]); // 需求年份
const brandListOptions = ref<options[]>([]); // 品牌
const specificationListOptions = ref<options[]>([]); // 规格型号
const statusListOptions = ref([
	{
		value: 1,
		label: '进行中'
	},
	{
		value: 2,
		label: '已取消'
	},
	{
		value: 3,
		label: '已完成'
	},
]); // 状态
const addXuQiuList = ref([])

let deptId = userInfo.deptId;

const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const query = ref({

});

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	serialNumber: null,
	yearList: [ dayjs().format('YYYY')],
	brandList: [],
	specificationList: [],
	statusList: [1,2],
});

const getPageYearList = () => {
	demandYearGetPageYearList().then(res => {
		yearListOptions.value = res.data.map((item:any) => {
			return {
				lable: item.toString() ,
				value: item.toString()
			}
		})
	})
}
const getConfigControllerAmsConfigBrand = () => {
	configControllerAmsConfigBrand().then(res => {
		brandListOptions.value = res.data.map((item:any) => {
			return {
				lable: item,
				value: item
			}
		})
	})
}
const getConfigControllerAmsConfigSpecification = () => {
	configControllerAmsConfigSpecification().then(res => {
		specificationListOptions.value = res.data.map((item:any) => {
			return {
				lable: item,
				value: item
			}
		})
	})
}
const clickAddDialogVisible = () => {
	addYear.value = dayjs().format('YYYY')
	demandNumSum.value = 0
	changeAddYear()
	addDialogVisible.value = true
}
const changeAddYear = () => {
	const params = {
		year: addYear.value
	}
	demandYearGetDemandYearDetailList(params).then(res => {
		addXuQiuList.value = res.data
		console.log('ddddddddd', res)
	})
}
const handleDemandNumChange = () => {
	demandNumSum.value = 0
	 addXuQiuList.value.map(item => {
		demandNumSum.value += item.demandNum
	 })
}
const clickAddConfirm = () => {

	demandYearSaveYearDemand({year: addYear.value,detailPo: []}).then(res => {
		ElMessage.success('创建成功');
		addDialogVisible.value = false
		getDemandYearFetchPageList()
	})
}
const clickEditRow = (row:any, index:any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		editableRowData.value.demandNum = row.demandNum;
		editRowIndex.value = index;
		editStatus.value = true;
	}
	
}
const clickconfirmButton = async (row: any, index: any) => {
	const params = {
		demandNum: editableRowData.value.demandNum,
		id: row.id,
	};
	const data = await demandYearUpdateDemandNum(params);
	if (data.success === true) {
		ElMessage.success({
			message: '编辑成功',
			type: 'success',
		});
		editStatus.value = false;
		editRowIndex.value = -1;
		listQuery.value.pageNum = 1;
		getDemandYearFetchPageList();
	}
	
};
const clickCancelButton = (row: any, index: any) => {
	editStatus.value = false;
	editRowIndex.value = -1;
	ElMessage.success({
		message: '取消成功',
		type: 'success',
	});
};
const getDemandYearFetchPageList = async () => {
	loading.value = true;
	const data = await demandYearFetchPageList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	
	listQuery.value.pageNum = 1;
	getDemandYearFetchPageList();
	drawerShow.value = false;
};
const isEditRowSave = () => {
	ElMessageBox.confirm('是否放弃当前正在编辑的需求数量?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			editRowIndex.value = -1;
			editStatus.value = false;
			listQuery.value.pageNum = 1;
			getDemandYearFetchPageList();
		})
		.catch(() => {});
};
const clickResetButton = () => {
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
		serialNumber: null,
		yearList: [],
		brandList: [],
		specificationList: [],
		statusList: [1,2],
	};
	clickSearch();

};
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
const loadingSelect = ref(false)


onMounted(() => {
	getPageYearList()
	getConfigControllerAmsConfigBrand()
	getConfigControllerAmsConfigSpecification()
	getDemandYearFetchPageList()

});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	
	listQuery.value.pageSize = val;
	getDemandYearFetchPageList();
};
const handleCurrentChange = (val: any) => {
	
	listQuery.value.pageNum = val;
	getDemandYearFetchPageList();
};
const firstPage = () => {
	
	listQuery.value.pageNum = 1;
	getDemandYearFetchPageList();
};

const clickExport = () => {
	if(total.value > 10000) {
		ElMessageBox.confirm('最大导出数据量为10000条，请筛选后重试', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
		})
		.catch(() => {});
	} else  {
		showExport.value = true;
	}
};


const exportModalName = () => {
	let name = '';
	name +=
		'AMS年度需求计划.xls';
	return name;
};



// 跳转
const handleClick = (row: any) => {
	console.log('点击了', row);
	router.push({
		path: '/PurchasingManagement/MonthRequirementsPlanning',
		query: {
			id: row.id,
		},
		state: { id: JSON.stringify(row) },
	});
};

</script>
<style lang="scss" scoped>

:deep(.el-dialog__header.show-close) {
	border-bottom: 1px solid #dcdfe6;
}

.el-link-style {
	color: #0091ff !important;
	text-align: left !important;
	font-size: 18px;
}
:deep .el-timeline-item__wrapper {
	padding-left: 40px !important;
}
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
.dialog-add {
	
	.content-box {
		>div {
			margin: 10px;
			font-size: 16px;
			font-weight: 600;
			color: #333333;
			line-height: 22px;
			.fuTishi {
				color: #838383;
				margin-top: 10px;
				font-weight: 400;
			}
		}
		.select-width {
			width: 150px;
		}
	} 
	
	
}
:deep .dialog-add .el-dialog__footer {
	text-align: center;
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
