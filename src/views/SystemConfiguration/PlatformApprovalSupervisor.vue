<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">平台审批负责人</div>
			<div>
                
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
                <el-button type="primary" class="m-1" @click="clickAdd()">新增</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						
						<el-form-item >
							<el-select v-model="type" clearable placeholder="请选择审批类型" filterable  multiple collapse-tags>
								<el-option v-for="item in workflowTypeOption" :key="item.typeCode" :label="item.typeName" :value="item.typeCode" />
							</el-select>
						</el-form-item>
						<el-form-item >
							<el-select v-model="status" clearable placeholder="请选择状态" filterable>
								<el-option v-for="item in statusOption" :key="item.value" :label="item.label" :value="item.value" />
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
				
				<el-table-column prop="typeName" label="审批类型" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.typeName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.typeName }}
					</template>
				</el-table-column>
				<el-table-column prop="statusName" label="状态" min-width="140" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.statusName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.statusName }}
					</template>
				</el-table-column>
				<el-table-column prop="roleName1" label="审批角色1" min-width="130" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.roleName1 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.roleName1 }}
					</template>
				</el-table-column>
				<el-table-column prop="userNames1" label="审批人1" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.userNames1 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.userNames1 }}
					</template>
				</el-table-column>
                <el-table-column prop="roleName2" label="审批角色2" min-width="130" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.roleName2 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.roleName2 }}
					</template>
				</el-table-column>
				<el-table-column prop="userNames2" label="审批人2" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.userNames2 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.userNames2 }}
					</template>
				</el-table-column>
                <el-table-column prop="roleName3" label="审批角色3" min-width="130" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.roleName3 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.roleName3 }}
					</template>
				</el-table-column>
				<el-table-column prop="userNames3" label="审批人3" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.userNames3 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.userNames3 }}
					</template>
				</el-table-column>
                <el-table-column prop="roleName4" label="审批角色4" min-width="130" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.roleName4 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.roleName4 }}
					</template>
				</el-table-column>
				<el-table-column prop="userNames4" label="审批人4" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.userNames4 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.userNames4 }}
					</template>
				</el-table-column>
                <el-table-column prop="roleName5" label="审批角色5" min-width="130" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.roleName5 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.roleName5 }}
					</template>
				</el-table-column>
				<el-table-column prop="userNames5" label="审批人5" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.userNames5 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.userNames5 }}
					</template>
				</el-table-column>
                <el-table-column prop="roleName6" label="审批角色6" min-width="130" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.roleName6 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.roleName6 }}
					</template>
				</el-table-column>
				<el-table-column prop="userNames6" label="审批人6" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.userNames6 == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.userNames6 }}
					</template>
				</el-table-column>
				<el-table-column prop="createByName" label="创建人" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.createByName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createByName }}
					</template>
				</el-table-column>
                <el-table-column prop="createAt" label="创建日期" min-width="220" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createAt }}
					</template>
				</el-table-column>
                <el-table-column prop="updateByName" label="修改人" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.updateByName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.updateByName }}
					</template>
				</el-table-column>
                <el-table-column prop="updateAt" label="修改日期" min-width="220" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.updateAt }}
					</template>
				</el-table-column>
				<el-table-column prop="applyName" label="操作" min-width="180" align="center" show-overflow-tooltip fixed="right">
					<template #default="scope">
						<el-button v-if="scope.row.statusName == '生效中'" type="text" class="look-button" @click="handleEdit(scope.$index, scope.row)">编辑</el-button>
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
			:exportFuc="workflowPlatformApproverConfigExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog
			:show-close="false"
			v-model="addDialogVisible"
			:title="addData.id ? '平台审批负责人-编辑' : '平台审批负责人-新建'"
			width="800"
			:before-close="addHandleClose"
		>
			<div class="dialog-body">
				<div class="dialog-body-row">
					<div>1、审批类型：</div>
					<el-select v-model="addData.type" clearable placeholder="请选择审批类型" filterable class="select-class" @change="typeChange">
						<el-option v-for="item in workflowTypeOption" :key="item.typeCode" :label="item.typeName" :value="item.typeCode" />
					</el-select>
				</div>
				<div class="dialog-body-row">
					<div>2、配置平台审批人</div>
					 <el-button type="primary"  size="small" @click="clickAddRow()">新增</el-button>
				</div>
				<div>
					 <el-table 
					 	:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
					 	:data="addData.roleUserList" 
						style="width: 100%">
						<el-table-column type="index" label="序号" width="80" />
						<el-table-column prop="roleId" label="角色" min-width="150" >
							<template #default="scope">
								<el-select v-model="scope.row.roleId" clearable placeholder="请选择角色" filterable class="select-class" @change="scope.row.userIdList = [] , userIdOption = []">
									<el-option v-for="item in roleIdOption" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</template>
						</el-table-column>
						<el-table-column prop="userIdList" label="审批人" min-width="180">
							<template #default="scope">
								<el-select v-model="scope.row.userIdList" clearable placeholder="请选择审批人" filterable multiple collapse-tags class="select-class" @visible-change="userIdVisibleChange($event,scope.row)">
									<el-option v-for="item in userIdOption" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</template>
						</el-table-column>
					</el-table>
				</div>
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="cancelAddDialogVisible">取消</el-button>
					<el-button type="primary" @click="commitAddDialogVisible">提交</el-button>
					<el-button v-if="addData.id" type="primary" @click="disableAddDialogVisible">禁用</el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="平台审批负责人">

import { 
    approveRoleList,
	approveUserList,
	workflowTypeList,
	workflowPlatformApproverConfigFetchPageList,
	workflowPlatformApproverConfigSave,
	fetchDetail,
	workflowPlatformApproverConfigExport,
	updateStatus
} from '../../api/systemConfiguration';

import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
const addDialogVisible = ref(false)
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
	if (status.value) count++;
	if (type.value.length > 0) count++;
	return count ? count : '';
});
const addData = ref({
	type: '',
	typeName: '',
	id: '',
	roleUserList: [
		{
			roleId: '',
			userIdList: []
		}
	]
})
const status = ref('')
const type = ref([])
const workflowTypeOption = ref<any>([]); // 审批类型列表
const roleIdOption = ref<any>([]); // 角色
const userIdOption = ref<any>([]); // 审批人
const statusOption = ref<any>([
	{
		value: '0',
		label: '生效中'
	},
	{
		value: '1',
		label: '已失效'
	},
])
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);




let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const query = ref({
 	// devSupervisor: ''

});

const showExport = ref<boolean>(false);
const tableData = ref([]);

const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	devSupervisor: ''

});
//获取审批角色列表
const getApproveRoleList = () => {
	const params = {

	}
	approveRoleList(params).then(res => {
		roleIdOption.value = res.data.map((item:any) => {
			return {
				value: item.id,
				label: item.name
			}
		})
	})
}
//获取审批用户列表
const getApproveUserList = (row:any) => {
	const params = {
		roleId: row.roleId
	}
	approveUserList(params).then(res => {
		userIdOption.value = res.data.map((item:any) => {
			return {
				value: item.id,
				label: item.name
			}
		})
	})
}
//获取回显审批用户列表
const getApproveUserListHuiXian = (roleId:any) => {
	const params = {
		roleId: roleId
	}
	approveUserList(params).then(res => {
		res.data.map((item:any) => {
			userIdOption.value.push({
				value: item.id,
				label: item.name
			})
			
		})
	
	})
}
//获取审批类型列表
const getWorkflowTypeList = () => {
	const params = {

	}
	workflowTypeList(params).then(res => {
		workflowTypeOption.value = res.data
	})
}
const typeChange = (e:any) => {
	addData.value.typeName = workflowTypeOption.value.filter((item:any) => item.typeCode == e)[0].typeName
	console.log('eeeeeeeeeeeeeee', addData.value.typeName)
}
const userIdVisibleChange = (e:any, row:any) => {
	if(e) {
		if(row.roleId) {
			getApproveUserList(row)
		} else {
			ElMessage({
				type: 'warning',
				message: '请选择角色',
			});
		}
		
	}
}
//分页获取平台审批负责人列表
const getWorkflowPlatformApproverConfigFetchPageList = () => {
	const params = {
		pageNum: listQuery.value.pageNum,
		pageSize: listQuery.value.pageSize,
		statusList: status.value ? [status.value] : [],
		typeList: type.value
	}
	workflowPlatformApproverConfigFetchPageList(params).then(res => {
		tableData.value = res.data.records
		total.value = res.data.total
	})
}
//提交平台审批负责人(编辑)
const getWorkflowPlatformApproverConfigSave = () => {

	const params = {
		type: addData.value.type,
		typeName: addData.value.typeName,
		roleUserList: addData.value.roleUserList,
		id: ''
	}
	if(addData.value.id) {
		params.id = addData.value.id
	} else {
		delete params.id
	}
	workflowPlatformApproverConfigSave(params).then(res => {
		if(res.success) {{
			if(addData.value.id) {
				ElMessage({
					type: 'success',
					message: '编辑成功',
				});
				cancelAddDialogVisible()
			} else {
				ElMessage({
					type: 'success',
					message: '创建成功',
				});
				cancelAddDialogVisible()
			}
		}}
		
	})
}
// 详情
const getfetchDetail = () => {
	userIdOption.value = []
	addData.value.roleUserList = []
	const params = {
		id: addData.value.id
	}
	fetchDetail(params).then(res => {
		console.log('wwwwwwwww', res.data)
		addData.value.type = res.data.type
		addData.value.typeName = res.data.typeName
		if(res.data.roleId1) {
			addData.value.roleUserList.push({
				roleId: res.data.roleId1,
				userIdList: res.data.userIdList1
			})
			getApproveUserListHuiXian(res.data.roleId1)
		} 
		if(res.data.roleId2) {
			addData.value.roleUserList.push({
				roleId: res.data.roleId2,
				userIdList: res.data.userIdList2
			})
			getApproveUserListHuiXian(res.data.roleId2)
		}
		if(res.data.roleId3) {
			addData.value.roleUserList.push({
				roleId: res.data.roleId3,
				userIdList: res.data.userIdList3
			})
			getApproveUserListHuiXian(res.data.roleId3)
		}
		if(res.data.roleId4) {
			addData.value.roleUserList.push({
				roleId: res.data.roleId4,
				userIdList: res.data.userIdList4
			})
			getApproveUserListHuiXian(res.data.roleId4)
		}
		if(res.data.roleId5) {
			addData.value.roleUserList.push({
				roleId: res.data.roleId5,
				userIdList: res.data.userIdList5
			})
			getApproveUserListHuiXian(res.data.roleId5)
		}
		if(res.data.roleId6) {
			addData.value.roleUserList.push({
				roleId: res.data.roleId6,
				userIdList: res.data.userIdList6
			})
			getApproveUserListHuiXian(res.data.roleId6)
		}
	})
}
const cancelAddDialogVisible = () => {
	addData.value.type = ''
	addData.value.typeName = ''
	addData.value.id = ''
	addData.value.roleUserList = [
		{
			roleId: '',
			userIdList: []
		}
	]
	addDialogVisible.value = false
	getWorkflowPlatformApproverConfigFetchPageList()
}
const commitAddDialogVisible = () => {
	console.log('wwwwwwwww', addData.value.type)
	if(addData.value.type === 'IMPREST_EXTRACT_APPLY') {
		if(addData.value.roleUserList.length > 0) {
			const valid = addData.value.roleUserList.every(item => {
				return !!item.roleId && Array.isArray(item.userIdList) && item.userIdList.length > 0;
			});
			if (!valid) {
				ElMessage({
					type: 'warning',
					message: '角色和审批人不能为空',
				});
				return;
			}

			getWorkflowPlatformApproverConfigSave()
		} else {
			ElMessage({
				type: 'warning',
				message: '平台审批人不能为空',
			});
		}
	} else {
		if(addData.value.roleUserList.filter((res:any) => res.roleId == 14).length > 0) {
			getWorkflowPlatformApproverConfigSave()
		} else {
			ElMessage({
				type: 'warning',
				message: '必须选择市场设备经理角色',
			});
		}
	}
	
}
// 禁用
const disableAddDialogVisible = () => {
	const params = {
		id: addData.value.id,
		status: 1
	}
	updateStatus(params).then(res => {
		if(res.success) {{
			ElMessage({
				type: 'success',
				message: '禁用成功',
			});
			cancelAddDialogVisible()
		}}
	})
}
const handleEdit = (index:any,row:any) => {
	addData.value.id = row.id
	getfetchDetail()
	addDialogVisible.value = true
}
const clickSearch = () => {
	listQuery.value.pageNum = 1
	getWorkflowPlatformApproverConfigFetchPageList()
	drawerShow.value = false
}
const clickResetButton = () => {
	type.value = []
	status.value = ''
	clickSearch()
}
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
const exportModalName = () => {
	let name = '';
	name +=
		'平台审批负责人.xls';
	return name;
};
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getWorkflowPlatformApproverConfigFetchPageList()
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getWorkflowPlatformApproverConfigFetchPageList()
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getWorkflowPlatformApproverConfigFetchPageList()
};

const clickExport = () => {
	if (total.value > 30000) {
		isExport();
	} else {
		showExport.value = true;
	}
};
const isExport = () => {
    ElMessageBox.confirm('最多导出30000，请联系系统人员?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			
		})
		.catch(() => {});
}
const clickAdd  = () => {
	addDialogVisible.value = true
}
const addHandleClose = () => {
	addDialogVisible.value = false
}
const clickAddRow = () => {
	if(addData.value.roleUserList.length < 6) {
		addData.value.roleUserList.push({
			roleId: '',
			userIdList: []
		})
	} else {
		ElMessage({
			type: 'warning',
			message: '最多添加六个审批人',
		});
		return
	}
}
onMounted(() => {
	getApproveRoleList()
	// getApproveUserList()
	getWorkflowTypeList()
	listQuery.value.pageNum = 1
	getWorkflowPlatformApproverConfigFetchPageList()
});
</script>
<style lang="scss" scoped>
.dialog-footer {
	text-align: center;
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
.look-button {
	color: #0091ff;
	cursor: pointer;
}
.dialog-body {
	.dialog-body-row {
		margin-bottom: 10px;
		display: flex;
		font-weight: bold;
		font-size: 16px;
		.select-class {
			width: 200px;
		}
	}
}
</style>
<style>
/* .table-header-dongxiao-class-rowIndex1 {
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
} */
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
