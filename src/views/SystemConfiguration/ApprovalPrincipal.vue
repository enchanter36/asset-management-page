<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">审批负责人</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						
						<el-form-item label="选择战区">
							<el-select v-model="zhanquValue" clearable placeholder="选择战区" filterable @change="changeGetSubdivision">
								<el-option v-for="item in zhanquOption" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="zhanquValue" label="选择大区">
							<el-select v-model="daquValue" clearable placeholder="选择大区" filterable>
								<el-option v-for="item in daquOption" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="设备主管">
							<el-select v-model="devSupervisorId" clearable placeholder="设备主管" filterable>
								<el-option v-for="item in devSupervisorOption" :key="item.value" :label="item.label" :value="item.value" />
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
				<!-- <el-table-column type="index" :index="fetchIndex" label="序号" min-width="80" align="center" show-overflow-tooltip> </el-table-column> -->
				
				<el-table-column prop="regionCode" label="战区编码" min-width="140" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.regionCode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.regionCode }}
					</template>
				</el-table-column>
				<el-table-column prop="region" label="战区名称" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.region == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.region }}
					</template>
				</el-table-column>
				<el-table-column prop="regionPartitionCode" label="大区编码" min-width="110" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.regionPartitionCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.regionPartitionCode }}
					</template>
				</el-table-column>
				<el-table-column prop="regionPartition" label="大区名称" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.regionPartition == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.regionPartition }}
					</template>
				</el-table-column>
				<el-table-column  label="设备主管" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-select
							v-model="editableRowData.devSupervisorIdList"
							placeholder="请选择"
							multiple
							collapse-tags
							collapse-tags-tooltip
							size="large"
							v-if="editRowIndex == scope.$index "
							>
							<el-option
								v-for="item in devSupervisorOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							/>
						</el-select>
						<div  v-if="editRowIndex !== scope.$index">
							<el-divider v-if="scope.row.devSupervisor == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.devSupervisor  }}</span>	
						</div>	
					</template>
				</el-table-column>
				<el-table-column label="负责总监" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-select
							v-model="editableRowData.majordomoIdList"
							placeholder="请选择"
							size="large"
							multiple
							collapse-tags
							collapse-tags-tooltip
							clearable
							v-if="editRowIndex == scope.$index "
							>
							<el-option
								v-for="item in majordomoOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							/>
						</el-select>
						<div  v-if="editRowIndex !== scope.$index">
							<el-divider v-if="scope.row.majordomo == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.majordomo  }}</span>	
						</div>	
					</template>
				</el-table-column>
				<el-table-column prop="updateAt" label="更新时间" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.updateAt }}
					</template>
				</el-table-column>
				<el-table-column prop="applyName" label="操作" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-button v-if="editRowIndex !== scope.$index" type="text" class="look-button" @click="handleEdit(scope.$index, scope.row)">修改</el-button>
						<el-button v-if="editRowIndex === scope.$index" type="text" class="look-button" @click="handleSave()">确认</el-button>
						<el-button v-if="editRowIndex === scope.$index" type="text" class="look-button" @click="handleCancel()">取消</el-button>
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
			:query="query"
			:exportFuc="assetManagementWorkflowApproverConfigExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="审批负责人">
import { configControllerGetSubdivision } from '../../api/assetList';

import { 
    assetManagementWorkflowApproverConfigFetchList,
    assetManagementWorkflowApproverConfigFetchDevSupervisorByRegionId,
    assetManagementWorkflowApproverConfigFetchMajordomoByRegionId,
	assetManagementWorkflowApproverConfigSaveWorkflowApproverConfig,
	assetManagementWorkflowApproverConfigExport,
	workflowApproverConfigFetchDevSupervisorAll
} from '../../api/systemConfiguration';
import {
	putInApplyDeptList,
	getAllSalesRegion,
	GetSubdivision
} from '/@/api/common'
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';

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
	if (zhanquValue.value) count++;
	if (daquValue.value) count++;
	if (devSupervisorId.value) count++;
	return count ? count : '';
});
const zhanquValue = ref()
const zhanquOption =  ref<options1[]>([]); // 战区
const daquValue = ref()
const daquOption =  ref<options1[]>([]); // 大区
const devSupervisorId = ref() // 设备主管
const devSupervisorOption =  ref<options1[]>([]);
// const editableRow = ref()
const editableRowData = ref()
const editRowIndex = ref();
const editStatus = ref(false);
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);


const devSupervisorOptions = ref<options1[]>([]);
const majordomoOptions = ref<options1[]>([]);


let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const query = ref({
	regionId: zhanquValue.value,
	regionPartitionId: daquValue.value,
	devSupervisorId: devSupervisorId.value,
 	devSupervisor: ''

});

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	regionId: zhanquValue.value,
	regionPartitionId: daquValue.value,
	devSupervisorId: devSupervisorId.value,
	devSupervisor: ''

});
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};
const getAssetManagementWorkflowApproverConfigFetchDevSupervisorByRegionId = async (id:any)=> {
    const data = await assetManagementWorkflowApproverConfigFetchDevSupervisorByRegionId({regionId:id })
	if(data.success) {
		devSupervisorOptions.value = data.data.map((item:any )=> {
			return {
				label: item.name,
				value: item.id
			}
		})
	}
	
}
const getAssetManagementWorkflowApproverConfigFetchMajordomoByRegionId = async (id:any)=> {
    const data = await assetManagementWorkflowApproverConfigFetchMajordomoByRegionId({regionId:id })
	if(data.success) {
		majordomoOptions.value = data.data.map((item:any )=> {
			return {
				label: item.name,
				value: item.id
			}
		})
	}
	
}
const getPutInApplyDeptList = async ()=> {
	const params ={
		id: ''
	}
	const data = await putInApplyDeptList(params)
}

const getAssetManagementWorkflowApproverConfigFetchList = async () => {
	loading.value = true;
	const data = await assetManagementWorkflowApproverConfigFetchList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		listQuery.value.regionId = zhanquValue.value
		listQuery.value.regionPartitionId = daquValue.value
		listQuery.value.devSupervisorId = devSupervisorId.value
		
		listQuery.value.devSupervisor =  devSupervisorId.value ? devSupervisorOption.value.filter(item => item.value == devSupervisorId.value )[0].label : ''
		query.value.regionId = zhanquValue.value
		query.value.regionPartitionId = daquValue.value
		query.value.devSupervisorId = devSupervisorId.value
		query.value.devSupervisor =  devSupervisorId.value ? devSupervisorOption.value.filter(item => item.value == devSupervisorId.value )[0].label : ''


		getAssetManagementWorkflowApproverConfigFetchList();
	}
	drawerShow.value = false;
};
const clickResetButton = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		
		zhanquValue.value = ''
	 	daquValue.value = ''
		devSupervisorId.value = ''
		listQuery.value.devSupervisor  = ''
		query.value.devSupervisor  = ''
		
		clickSearch();
	}
};
const tableHeaderClassName = ({ row, rowIndex, column }) => {};

// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageSize = val;
		getAssetManagementWorkflowApproverConfigFetchList();
	}
};
const handleCurrentChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = val;
		getAssetManagementWorkflowApproverConfigFetchList();
	}
};
const firstPage = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		getAssetManagementWorkflowApproverConfigFetchList();
	}
};

const clickExport = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		showExport.value = true;
	}
};

const isEditRowSave = () => {
	ElMessageBox.confirm('是否放弃当前正在编辑审批负责人?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			editRowIndex.value = -1;
			editStatus.value = false;
			editableRowData.value = {}
			listQuery.value.pageNum = 1;
			getAssetManagementWorkflowApproverConfigFetchList();
		})
		.catch(() => {});
};
const exportModalName = () => {
	let name = '';
	name +=
		'审批负责人.xls';
	return name;
};
const router = useRouter();
const handleEdit = (index: any,row: any) => {
	if(editStatus.value) {
		isEditRowSave();
	} else {
		console.log('row', row)
		editableRowData.value = row
		editRowIndex.value = index;
		editStatus.value = true;
		getAssetManagementWorkflowApproverConfigFetchDevSupervisorByRegionId(row.regionId)
		getAssetManagementWorkflowApproverConfigFetchMajordomoByRegionId(row.regionId)
	}
	
}
const devSupervisor = ref<any>([])
const majordomo = ref<any>([])
const handleSave = async () => {
	devSupervisor.value = []
	majordomo.value = []
	if(editableRowData.value.devSupervisorIdList.length > 0) {
		devSupervisorOptions.value.map((item:any) => {
			editableRowData.value.devSupervisorIdList.map((resp:any) => {
				if(item.value == resp) {
					devSupervisor.value.push(item.label)
					return
				}
			})
		})
	} else {
		ElMessage({
			type: 'warning',
			message: '设备主管不能为空',
		});
		return
	}
	if(editableRowData.value.majordomoIdList.length > 0) {
		majordomoOptions.value.map((item:any) => {
			editableRowData.value.majordomoIdList.map((resp:any) => {
				if(item.value == resp) {
					majordomo.value.unshift(item.label)
					return
				}
			})
		})
	} else {
		// ElMessage({
		// 	type: 'warning',
		// 	message: '负责总监不能为空',
		// });
		// return
	}
	const params = {
		devSupervisor: devSupervisor.value.join(','),
		devSupervisorId: editableRowData.value.devSupervisorIdList.join(','),
		majordomo: majordomo.value.join(','),
		majordomoId: editableRowData.value.majordomoIdList.join(','),
		regionId: editableRowData.value.regionId,
		regionPartitionId: editableRowData.value.regionPartitionId,
	}
	ElMessageBox.confirm('正在更新审批流程相关负责人，关闭弹窗不影响后台更新?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then( async() => {
			const data = await assetManagementWorkflowApproverConfigSaveWorkflowApproverConfig(params)
			if(data.success) {
				handleCancel()
			}
		})
		.catch(() => {});
	
	
}
const getWorkflowApproverConfigFetchDevSupervisorAll = async() => {
	const data = await workflowApproverConfigFetchDevSupervisorAll()
	devSupervisorOption.value = data.data.map((item:any) => {
		return {
			label: item.name,
			value: item.id
		}
	})
}
const getAllSalesRegions = async () => {
	const data = await getAllSalesRegion()
	zhanquOption.value = data.data.map((item:any) => {
		return {
			label: item.deptName,
			value: item.id
		}
	})
}
const changeGetSubdivision = (e:any) => {
	if(e) {
		getSubdivision(e)
		daquValue.value = ''
	} else {
		daquValue.value = ''
		daquOption.value = []
	}
}
const getSubdivision = async (id:any) => {
	const params = {
		id: id
	}
	const data = await GetSubdivision(params)
	daquOption.value = data.data.map((item:any) => {
		return {
			label: item.deptName,
			value: item.id
		}
	})
}
const handleCancel = () => {
	editRowIndex.value = -1;
	editStatus.value = false;
	editableRowData.value = {}
	listQuery.value.pageNum = 1;
	tableData.value = []
	getAssetManagementWorkflowApproverConfigFetchList();
}
onMounted(() => {
	// getinfo();
	getAllSalesRegions()
	getPutInApplyDeptList()
	getAssetManagementWorkflowApproverConfigFetchList();
	getWorkflowApproverConfigFetchDevSupervisorAll()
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
