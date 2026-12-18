<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">
				采购发货申请
				<el-button v-if="addButtonShow" type="primary"  size="Default" @click="clickAddButton()">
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
							<el-input :suffix-icon="Search" v-model="listQuery.code" class="w100" placeholder="申请单号" clearable maxlength="50" />
						</el-form-item>
						<el-form-item>
							<el-input :suffix-icon="Search" v-model="listQuery.borrowOrderNo" class="w100" placeholder="借用申请单号" clearable maxlength="50" />
						</el-form-item>
						
						<el-form-item >
							<el-select v-model="listQuery.statusList" clearable placeholder="单据状态" filterable   multiple collapse-tags>
								<el-option v-for="item in statusListOption" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item >
							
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
							<el-cascader :options="options" :props="props" placeholder="组织" :show-all-levels="false" v-model="listQuery.deptId" filterable clearable />
						</el-form-item>
						<el-form-item >
							<el-input :suffix-icon="Search" v-model="listQuery.virtuallyKey" class="w100" placeholder="营业部E站" clearable maxlength="50" />
						</el-form-item>
						<el-form-item >
							<el-select v-model="listQuery.buyWay" clearable placeholder="购买模式" filterable>
								<el-option v-for="item in buyWayOption" :key="item.value" :label="item.label" :value="item.value" />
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
				
				<el-table-column prop="code" label="申请单号" min-width="240" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.code == undefined" style="width: 20%; margin-left: 40%" />
						<span @click="handleClick(scope.row)" class="blue-link">{{ scope.row.code }}</span>
					</template>
				</el-table-column>
				<el-table-column prop="statusStr" label="申请状态" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.statusStr == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.statusStr }}
					</template>
				</el-table-column>
				<el-table-column prop="year" label="年度" min-width="110" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.year == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.year }}
					</template>
				</el-table-column>
				<el-table-column prop="buyWayStr" label="购买模式" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.buyWayStr == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.buyWayStr }}
					</template>
				</el-table-column>
				<el-table-column prop="borrowOrderNo" label="借用申请单号" min-width="240" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.borrowOrderNo == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.borrowOrderNo }}
					</template>
				</el-table-column>
				<el-table-column  label="营业部E站编号" min-width="220" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.virtuallyCode == undefined" style="width: 20%; margin-left: 40%" /> 
						<span>{{ scope.row.virtuallyCode  }}</span>	
					</template>
				</el-table-column>
				<el-table-column label="营业部E站名称" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.virtuallyName == undefined" style="width: 20%; margin-left: 40%" /> 
						<span>{{ scope.row.virtuallyName  }}</span>	
					</template>
				</el-table-column>
				<el-table-column  label="申请数量(台)" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.num == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.num }}
					</template>
				</el-table-column>
				<el-table-column  label="已发货数量(台)" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.deliverNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.deliverNum }}
					</template>
				</el-table-column>
				<el-table-column label="验收完成数量(台)" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.acceptanceNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.acceptanceNum }}
					</template>
				</el-table-column>
				<el-table-column  label="E站地址" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.address == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.address }}
					</template>
				</el-table-column>
				<el-table-column  label="营业部" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column  label="大区" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				<el-table-column  label="战区" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.regionName }}
					</template>
				</el-table-column>
				<el-table-column  label="申请人" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.createUser == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createUser }}
					</template>
				</el-table-column>
				<el-table-column  label="创建时间" min-width="240" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createAt }}
					</template>
				</el-table-column>
				<el-table-column  label="审批完成时间" min-width="240" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.approveCompleteTime == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.approveCompleteTime }}
					</template>
				</el-table-column>
				<el-table-column label="取消时间" min-width="240" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.cancelApproveCompleteTime == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.cancelApproveCompleteTime }}
					</template>
				</el-table-column>
				<el-table-column label="数据更新时间" min-width="240" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.updateAt }}
					</template>
				</el-table-column>
				<el-table-column prop="applyName" label="操作" min-width="180" fixed="right" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-button v-if="scope.row.statusStr == '审批中' || scope.row.statusStr == '已完成'" type="text" class="look-button" @click="handleCancel(scope.row)">取消</el-button>
						
						<el-button v-if="scope.row.statusStr == '取消审批中'" type="text" class="look-button" @click="handleCancelWithdrawal(scope.row)">取消撤回</el-button>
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
			:query="exportParams"
			:exportFuc="shipmentExportList"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog
			v-model="dialogVisible"
			title="取消"
			width="650"
			:show-close="false"
			:before-close="handleClose"
		>
			<div class="dialog-body">
				<div class="d-row">
					<span>取消原因：</span>
					<el-input
						v-model="textarea"
						class="ml-4"
						maxlength="50"
						style="width: 440px"
						placeholder="请输入取消原因"
						show-word-limit
						word-limit-position="outside"
						type="textarea"
					/>
				</div>
				<div>
					<el-upload
						:data="{ type: 1 }"
						:action="apiUrl"
						:headers="header"
						ref="uploadRef"
						class="w-full"
						:limit="5"
						:multiple="false"
						:on-preview="handlePreviewReceipt"
						:on-exceed="(files: any,uploadFiles:any)=>{handleExceed(files,uploadFiles)}"
						:on-error="handleError"
						v-model:file-list="uploadList"
						:on-success="handleSuccess"
						:before-upload="beforeUpload"
						accept=".jpg,.jpeg,.png"
					>
						<template #trigger>
							<el-button default="trigger" size="small" type="primary" plain>上传文件</el-button>
						</template>
					</el-upload>
				</div>
			</div>
			<template #footer>
			<div class="dialog-footer">
				<el-button @click="dialogCancel">取消</el-button>
				<el-button type="primary" @click="dialogConfirm">
					确认
				</el-button>
			</div>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="采购发货申请">
import { 
	shipmentQueryLList,
	shipmentExportList,
	shipmentCancel,
	shipmentCancelRevoke,
	shipmentCheckPurchaseOrder,
	
} from '../../api/equipment_procurement';
import { uploadFridgeModelPicsApi } from '/@/api/fridgeConfig';
import {
	configControllerGetDeptTree
} from '/@/api/common'
import { dayjs,UploadProps, ElMessage, ElMessageBox, CascaderProps } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search, Plus } from '@element-plus/icons-vue';
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/config-controller/upload-attachment'
		: import.meta.env.VITE_API_URL + 'config-controller/upload-attachment';
const header = { 'Access-Token': `${Local.get('token')}` };
const uploadRefs = ref<any>([]);
const fileList = ref<any>([]);
const uploadList = ref<any>([])
const handlePreviewReceipt = (uploadFile: any) => window.open(uploadFile.response ? uploadFile.response.data : uploadFile.data);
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

const handleExceed = async (files: any, _: any) => {
	if (!files[0].type.includes('image')) {
		ElMessage.error('请上传图片!');
		return;
	}
	ElMessage.error('最多上传5张图片!');
	
};
const dialogCancel = () => {
	textarea.value = ''
	uploadList.value = []
	dialogVisible.value = false
}
const dialogConfirm = () => {
	
	if(!textarea.value) {
		ElMessage({
			message: '请输入备注',
			type: 'warning',
		})
		return
	}
	if(uploadList.value.length == 0) {
		ElMessage({
			message: '请上传图片',
			type: 'warning',
		})
		return
	}
	const params = {
		id: editableRowData.value.id,
		reason: textarea.value
	}
	let list:any = []
	console.log('uploadList.value', uploadList.value)
	uploadList.value.forEach((item:any) => {
		list.push(item.response.data)
	})
	shipmentCancel(params, list).then(res => {
		if(res.success) {
			ElMessage({
				message: '取消成功',
				type: 'success',
			})
			dialogCancel()
			getshipmentQueryLList()
		}
		
	})
	console.log('xxxxxxxxxxxxxxxx', uploadList.value)
}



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
	if (listQuery.value.borrowOrderNo) count++;
	if (listQuery.value.statusList.length > 0) count++;
	if (listQuery.value.year) count++;
	if (listQuery.value.deptId) count++;
	if (listQuery.value.virtuallyKey) count++;
	if (listQuery.value.buyWay) count++;
	return count ? count : '';
});
const dialogVisible = ref<any>(false)
const editableRow = ref()
const editableRowData = ref()
const editRowIndex = ref();
const editStatus = ref(false);
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);

let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const roles = Local.get('userInfo').roleIds;
const addButtonShow = [1,13,14].some((item) => roles.includes(item)) ? true : false;
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos',
};
const options = ref([]);


const query = ref({


});
const pickerOptions = (time: any) => {
    return new Date().getFullYear() > time.getFullYear();
};

const showExport = ref<boolean>(false);
const tableData = ref([
	// {
	// 	index: 0,
	// 	serialNum: 445145
	// }
]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	code: '',
	borrowOrderNo: '',
	statusList: [10,30,40,50],
	year: '',
	deptId: '',
	virtuallyKey: '',
	buyWay: ''

});
const textarea = ref('')
const statusListOption = ref([
	{
		label: '审批中',
		value: 10
	},
	{
		label: '已取消(审批拒绝)',
		value: 20
	},
	{
		label: '取消审批中',
		value: 30
	},
	{
		label: '取消厂商确认中',
		value: 40
	},
	{
		label: '已完成',
		value: 50
	},
	{
		label: '已取消',
		value: 60
	},
])
const buyWayOption = ref([
	{
		label: '自采',
		value: 1
	},
	{
		label: '经销商直购',
		value: 2
	}
])
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};


const getParams = () => {
	let params:any = {}
	params.pageNum = listQuery.value.pageNum
	params.pageSize = listQuery.value.pageSize

	params.code = listQuery.value.code
	params.borrowOrderNo = listQuery.value.borrowOrderNo
	params.statusList = listQuery.value.statusList
	params.year = listQuery.value.year

	params.deptId = listQuery.value.deptId  ? listQuery.value.deptId[listQuery.value.deptId.length - 1] : ''
	params.virtuallyKey = listQuery.value.virtuallyKey
	params.buyWay = listQuery.value.buyWay
	return params
	
}
const getshipmentQueryLList = async () => {
	loading.value = true;
	const params = getParams()
	const data = await shipmentQueryLList(params);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	drawerShow.value = false;
	getshipmentQueryLList()
};
const clickResetButton = () => {
	listQuery.value.code = ''
	listQuery.value.borrowOrderNo = ''
	listQuery.value.statusList = [10,30,40,50]
	listQuery.value.year = ''
	listQuery.value.deptId = ''
	listQuery.value.virtuallyKey = ''
	listQuery.value.buyWay = ''
	getyear()
	clickSearch()
	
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
		getshipmentQueryLList();
	}
};
const handleCurrentChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = val;
		getshipmentQueryLList();
	}
};
const firstPage = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		getshipmentQueryLList();
	}
};
const exportParams = ref()
const clickExport = () => {
	exportParams.value = getParams()
	listQuery.value.deptId =  listQuery.value.deptId  ? listQuery.value.deptId[listQuery.value.deptId.length - 1] : ''
	if (total.value > 30000) {
		isEditRowSave();
	} else {
		showExport.value = true;
	}
};

const isEditRowSave = () => {
	ElMessageBox.confirm('最多导出30000条，请联系系统人员?', '提示', {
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
	(listQuery.value.year ? listQuery.value.year : '') +	'采购发货申请.xls';
	return name;
};
const router = useRouter();

const handleCancel = (row:any) => {
	editableRowData.value = row
	// listQuery.value.pageNum = 1;
	// tableData.value = []
	// getshipmentQueryLList();
	// if(row.statusStr == '审批中') {
	ElMessageBox.confirm('请问是否取消?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			if(row.statusStr == '审批中') {
				const params = {
					id: row.id,
					reason: ''
				}
				let data = []
				shipmentCancel(params, data).then(res => {
					if(res.success) {
						ElMessage({
							message: '取消成功',
							type: 'success',
						})
						getshipmentQueryLList()
					}
					
				})
			} 
			if(row.statusStr == '已完成') {
				const params = {
					id: row.id
				}
				shipmentCheckPurchaseOrder(params).then(res => {
					if(!res.data) {
						ElMessage({
							message: '该订单暂不允许操作，如订单未到货可协调厂商进行取消',
							type: 'warning',
						})
					} else {
						dialogVisible.value = true
					}
				})
			}
			
		})
		.catch(() => {});
		
	// } else if(row.statusStr == '已完成') {
	// 	// shipmentCheckPurchaseOrder
	// }
	
}
const handleCancelWithdrawal = (row:any) => {
	ElMessageBox.confirm('请问是否取消?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	}).then(() => {
		const params = {
			id: row.id,
		}
		shipmentCancelRevoke(params).then(res => {
			if(res.success) {
				ElMessage({
					message: '取消成功',
					type: 'success',
				})
				getshipmentQueryLList()
			}
			
		})
	}).catch(() => {

	})
	
}
// 新增
const clickAddButton = () => {
	router.push({
		path: '/equipment_procurement/PurchaseShippingApplication/add',
		query: {
			// processId: val.processId,
			// id: val.id,
		},
	});
}
// 详情
const handleClick = (e:any) => {
	router.push({
		path: '/equipment_procurement/PurchaseShippingApplication/details',
		query: {
			// processId: val.processId,
			id: e.id,
		},
	});
}
const getyear = () => {
	if(new Date().getMonth() <=10 ) {
		let date = new Date().getFullYear()
		listQuery.value.year = date.toString()
	} else if(new Date().getMonth() > 10) {
		let date = new Date().getFullYear() + 1
		listQuery.value.year = date.toString()
	}
}
// 组织
const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: '',
	};
	configControllerGetDeptTree(params).then((res) => {
		options.value =  removeSpecificLevel(res.data)
	});
};
const removeSpecificLevel = (options:any) => {
	 return options.map((item:any) => {
      const newItem = { ...item };
      
      if (newItem.childrenVos && newItem.childrenVos.length > 0) {
        if (newItem.level !== 5) {
          // 还没到目标层级，继续递归
          newItem.childrenVos = removeSpecificLevel(
            newItem.childrenVos, 
          );
        } else {
          // 到达目标层级的父级，删除 childrenVos
          delete newItem.childrenVos;
        }
      }
      
      return newItem;
    });
}
const handleClose = () => {

}
const handleChange = (file:any, fileList:any) => {
	console.log('file', file)
	console.log('fileList', fileList)
}
onMounted(() => {
	getyear()
	getshipmentQueryLList();

	getConfigControllerGetDeptTree()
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
.dialog-body {
	.d-row {
		display: flex;
	}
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
