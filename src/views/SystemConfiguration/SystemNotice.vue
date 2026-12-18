<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">系统公告</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickDialogVisible()">新建</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="公告类型">
							<el-select v-model="listQuery.typeList" clearable placeholder="公告类型" filterable multiple collapse-tags>
								<el-option v-for="item in typeListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="公告通知版本">
							<el-select v-model="listQuery.moduleList" clearable placeholder="公告通知版本" filterable multiple collapse-tags>
								<el-option v-for="item in moduleListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="公告状态">
							<el-select v-model="listQuery.statusList" clearable placeholder="公告状态" filterable multiple collapse-tags>
								<el-option v-for="item in statusListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="公告开始结束时间">
							<el-date-picker
								v-model="ApplyTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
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
				<el-table-column show-overflow-tooltip  type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip  prop="serialNumber" label="公告类型" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.type == undefined" style="width: 20%; margin-left: 40%" />
                        <span >{{ scope.row.typeName }}</span>
						
					</template>
				</el-table-column>
			
				<el-table-column  prop="moduleNames" label="公告通知版本" min-width="300" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.moduleNames == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.moduleNames }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="title" label="提示标题" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.title == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.title }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="greetings" label="提示问候" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.greetings == undefined" style="width: 20%; margin-left: 40%" />
						<span v-else > {{ scope.row.greetings }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="content" label="提示内容" min-width="340" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.content == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.content }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="conditionName" label="提示条件" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.conditionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.conditionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="times" label="提示频次" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.times == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.times  }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="startTime" label="开始时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.startTime == undefined" style="width: 20%; margin-left: 40%" />
						<span > {{ scope.row.startTime }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="endTime" label="结束时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.endTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.endTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="statusName" label="状态" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.statusName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.statusName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createByName" label="创建人" min-width="120" align="center">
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
               
                <el-table-column fixed="right" label="操作" min-width="100" align="center">
					<template #default="scope">
						<el-button link type="primary" v-if="scope.row.statusName == '进行中' || scope.row.statusName == '未开始'" size="small" style="color: #0091FF;" @click="clickEdit(scope.row)">修改</el-button>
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
		<el-dialog
			v-model="dialogVisible"
			:title="titleDialog"
			:before-close="handleClose"
			class="dialog-box"
		>
			<div class="center-box">
				<el-form 
					ref="ruleFormRef"
					:model="ruleForm"
					:rules="rules"
					label-width="auto"
					class="demo-ruleForm"
					:size="formSize"
					status-icon
				>
					<el-form-item label="公告类型" prop="type">
						<el-radio-group v-model="ruleForm.type" @change="changeType">
							<el-radio value="1">发版前</el-radio>
							<el-radio value="2">发版中</el-radio>
							<el-radio value="3">日常公告</el-radio>
						</el-radio-group>
					</el-form-item>
					<el-form-item label="通知版本" prop="moduleCodeList">
						<el-checkbox-group v-model="ruleForm.moduleCodeList">
							<el-checkbox value="1" name="店主版">
								店主版
							</el-checkbox>
							<el-checkbox value="2" name="店主小程序">
								店主小程序
							</el-checkbox>
							<el-checkbox value="3" name="网点通/管理版">
								网点通/管理版
							</el-checkbox>
							<el-checkbox value="4" name="E站版">
								E站版
							</el-checkbox>
							<el-checkbox value="5" name="商贸版">
								商贸版
							</el-checkbox>
							<el-checkbox value="6" name="到货小程序">
								到货小程序
							</el-checkbox>
						</el-checkbox-group>
					</el-form-item>
					<el-form-item label="提示标题" prop="title">
						<el-input v-model="ruleForm.title" clearable maxlength="15"  show-word-limit/>
					</el-form-item>
					<el-form-item label="提示问候" prop="greetings">
						<el-input v-model="ruleForm.greetings" type="textarea"    maxlength="100" :rows="2" show-word-limit/>
					</el-form-item>
					<el-form-item label="提示内容" prop="content">
						<el-input v-model="ruleForm.content" type="textarea" maxlength="500"  :rows="6"  show-word-limit/>
					</el-form-item>
					<el-form-item label="提示条件" prop="conditionCode">
						<el-radio-group v-model="ruleForm.conditionCode" disabled>
							<el-radio value="1">打开APP</el-radio>
							<el-radio value="2">功能点击</el-radio>
						</el-radio-group>
					</el-form-item>
					<el-form-item label="提示频次" prop="times">
						<el-input-number v-model="ruleForm.times" :min="0" :max="1000" />
					</el-form-item>
					<el-form-item label="有效期" prop="date">
						<div>
							<el-date-picker
								v-model="ruleForm.date"
								type="datetimerange"
								range-separator="-"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
								format="YYYY-MM-DD HH:mm:ss"
								value-format="YYYY-MM-DD HH:mm:ss"
								:disabled-date="disableCurrent"
								:size="'default'"
							/>
						</div>
					</el-form-item>
				</el-form>
				<div class="yangshi-img-box"  v-if="ruleForm.type == 1 || ruleForm.type == 3">
					<div class="content-box">
						 <div class="informUpdate-img">{{ ruleForm.title }}</div>
						 <div class="footer">
							<div>{{ruleForm.greetings}}</div>
							<div>{{ruleForm.content}}</div>
							<div class="button">好的,我已知晓</div>
						</div>
					</div>
					

				</div>
				<div class="yangshi-img-box-1" v-if="ruleForm.type == 2">
					<div class="title">
						{{ruleForm.title}}
					</div>
					<div>
						<img  class="img-none"  src="../../assets//img_none.png" alt="">
					</div>
					<div class="content">
						{{ruleForm.greetings}} {{ruleForm.content}}
					</div>
				</div>
			</div>
			<template #footer>
			<div class="dialog-footer">
				<el-button type="primary" @click="submitForm(ruleFormRef)">
					确定
				</el-button>
				<el-button @click="resetForm(ruleFormRef)">取消</el-button>
			</div>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="系统公告">
import { systemNoticeFetchPageList, systemNoticeSave } from '../../api/distributorManagement';
import {  ElMessage, ElMessageBox } from 'element-plus';
import { ref,reactive, onMounted, computed } from 'vue';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus'
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';

import utils from '/@/utils/index';
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
dayjs.locale('zh-cn')

const disableCurrent = (time: any) => {
	return time.getTime() < Date.now() - 8.64e7;
};

// const pickerOptions = () =>{
//    disabledDate(time) {
//       return time.getTime() < Date.now() - 8.64e7;
//    }
// }
const titleDialog = ref('新建系统公告')
const defaultTime1 = new Date(2000, 1, 1, 12, 0, 0)
const dialogVisible = ref<any>(false)
interface options {
	value: number | string | null;
	label: number | string | null;
	level?: number | string | null;
}
const badges = computed(() => {
	let count = 0;

	if (listQuery.value.typeList.length > 0) count++;
	if (listQuery.value.moduleList.length > 0) count++;
	if (listQuery.value.statusList.length > 0) count++;
	if (ApplyTime.value) count++;
	return count ? count : '';
});
const ApplyTime = ref(null); // 创建时间
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);

const typeListOptions = ref<options[]>([
	{
		label: '发版前',
		value: 1
	},
	{
		label: '发版中',
		value: 2
	},
	{
		label: '日常公告',
		value: 3
	}
	
]);
const moduleListOptions = ref<options[]>([
	{
		label: '店主版',
		value: 1
	},
	{
		label: '店主小程序',
		value: 2
	},
	{
		label: '网点通/管理版',
		value: 3
	},
	{
		label: 'E站版',
		value: 4
	},
	{
		label: '商贸版',
		value: 5
	},
	{
		label: '到货小程序',
		value: 6
	}
]);
const statusListOptions = ref<options[]>([
	{
		label: '未开始',
		value: 1
	},
	{
		label: '进行中',
		value: 2
	},
	{
		label: '已完成',
		value: 3
	}
	
]);


const tableData = ref([
	
]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	typeList: [],
	moduleList: [],
	statusList: [1,2],
	noticeDateStart: '',
	noticeDateEnd: ''
	
});

const clickDialogVisible = () => {
	ruleForm.value.type = '1'
	ruleForm.value.moduleCodeList = []
	ruleForm.value.title = '系统公告'
	ruleForm.value.greetings = '尊敬的用户，您好：'
	ruleForm.value.content = `今晚(${dayjs().format('MM月DD日')}-${dayjs().format('ddd')})18:00-21:00将对APP进行升级维护,届时系统将无法使用。请您合理规划APP的使用时间,谢谢!`,
	ruleForm.value.conditionCode = '1'
	ruleForm.value.times = null
	ruleForm.value.date = [dayjs().format('YYYY-MM-DD') + ' ' + '18:00:00', dayjs().format('YYYY-MM-DD') + ' ' + '21:00:00']
	ruleForm.value.startTime = ''
	ruleForm.value.endTime = ''
	ruleForm.value.id = null
	dialogVisible.value = true
	titleDialog.value = '新建系统公告'
}

const formSize = ref<ComponentSize>('default')
const ruleFormRef = ref<FormInstance>()
let ruleForm = ref<any>({
	type: '1',
	moduleCodeList: [],
	title: '系统公告',
	greetings: '尊敬的用户，您好：',
	content: `今晚(${dayjs().format('MM月DD日')}-${dayjs().format('ddd')})18:00-21:00将对APP进行升级维护,届时系统将无法使用。请您合理规划APP的使用时间,谢谢!`,
	conditionCode: '1',
	times: null,
	date: [dayjs().format('YYYY-MM-DD') + ' ' + '18:00:00', dayjs().format('YYYY-MM-DD') + ' ' + '21:00:00'],
	startTime: '',
	endTime: '',
	id: null

})


const rules = reactive<FormRules<any>>({
	type: [
		{
			required: true,
			message: '请选择公告类型',
			trigger: 'change',
		},
	],
	moduleCodeList: [
		{
			required: true,
			message: '请选择通知版本',
			trigger: 'change',
		},
	],
	title: [
		{
			required: true,
			message: '请输入提示标题',
			trigger: 'change',
		},
	],
	greetings: [
		{
			required: true,
			message: '请输入提示问候',
			trigger: 'change',
		},
	],
	content: [
		{
			required: true,
			message: '请输入提示内容',
			trigger: 'change',
		},
	],
	conditionCode: [
		{
			required: true,
			message: '请选择提示条件',
			trigger: 'change',
		},
	],
	date: [
		{
			required: true,
			message: '请选择有效期',
			trigger: 'change',
		},
	],
})
const changeType = (e:any) => {
	if(e == 1) {
		ruleForm.value.content  = `今晚(${dayjs().format('MM月DD日')}-${dayjs().format('ddd')})18:00-21:00将对APP进行升级维护,届时系统将无法使用。请您合理规划APP的使用时间,谢谢!`,
		ruleForm.value.conditionCode = '1'
		ruleForm.value.title = '系统公告'
	} else if(e == 2) {
		ruleForm.value.content  = '18:00-21:00APP正在进行升级维护系统无法使用。请您耐心等候,谢谢!'
		ruleForm.value.conditionCode = '2'
		ruleForm.value.title = '系统维护中'
	} else if(e == 3) {
		ruleForm.value.content  = ''
		ruleForm.value.conditionCode = '1'
		ruleForm.value.title = '公告'
	} 
}
const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
		console.log('ruleForm', ruleForm.value)
			const params = {
				content: ruleForm.value.content,
				greetings: ruleForm.value.greetings,
				moduleCodeList: ruleForm.value.moduleCodeList,
				times: ruleForm.value.times,

				title: ruleForm.value.title,

				type: ruleForm.value.type,
				conditionCode: ruleForm.value.conditionCode,
				startTime: ruleForm.value.date[0] ,
				endTime: ruleForm.value.date[1],
				id: ruleForm.value.id
			}
			ruleForm.value.id ? params.id : delete params.id
			systemNoticeSave(params).then(res => {
				
				getDeviceBorrowApplyFetchApplyPageList()
				resetForm(undefined)
				ElMessage({
					message: '操作成功',
					type: 'success',
				})
			})
    } else {
      console.log('error submit!', fields)
    }
  })
}
const clickEdit = (row:any) => {
	titleDialog.value = '编辑系统公告'
	
	ruleForm.value.type = row.type.toString()
	ruleForm.value.moduleCodeList = row.moduleCodes.split(',')
	ruleForm.value.title = row.title
	ruleForm.value.greetings = row.greetings
	ruleForm.value.content = row.content
	ruleForm.value.conditionCode = row.conditionCode.toString()
	ruleForm.value.times = row.times
	ruleForm.value.date = [row.startTime, row.endTime]
	ruleForm.value.startTime = row.startTime
	ruleForm.value.endTime = row.endTime
	ruleForm.value.id = row.id
	dialogVisible.value = true
}
const resetForm = (formEl: FormInstance | undefined) => {
	console.log('formEl', formEl)
	dialogVisible.value = false
	ruleForm.value.type = '1'
	ruleForm.value.moduleCodeList = []
	ruleForm.value.title = '系统公告'
	ruleForm.value.greetings = '尊敬的用户，您好：'
	ruleForm.value.content = `今晚(${dayjs().format('MM月DD日')}-${dayjs().format('ddd')})18:00-21:00将对APP进行升级维护,届时系统将无法使用。请您合理规划APP的使用时间,谢谢!`,
	ruleForm.value.conditionCode = '1'
	ruleForm.value.times = null
	ruleForm.value.date = [dayjs().format('YYYY-MM-DD HH:mm:ss'), dayjs().format('YYYY-MM-DD HH:mm:ss')]
	ruleForm.value.startTime = ''
	ruleForm.value.endTime = ''
	ruleForm.value.id = null
	console.log('resetForm11111', ruleForm.value)
	
  	if (!formEl) return
  	formEl.resetFields()
  
}


const getDeviceBorrowApplyFetchApplyPageList = async () => {
	loading.value = true;
	const data = await systemNoticeFetchPageList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.noticeDateStart = ApplyTime.value ? ApplyTime.value[0] : '';
	listQuery.value.noticeDateEnd = ApplyTime.value ? ApplyTime.value[1] : '';
    getDeviceBorrowApplyFetchApplyPageList();
	drawerShow.value = false;
};
const clickResetButton = () => {
   
    listQuery.value.typeList = []
    listQuery.value.moduleList = [];
	listQuery.value.statusList =  [1,2];
	listQuery.value.noticeDateStart =  '';
	listQuery.value.noticeDateEnd =  '';
	ApplyTime.value = null
    clickSearch();
};
const tableHeaderClassName = ({  }) => {};
const handleClose = () => {
	resetForm(undefined)
	
}
onMounted(() => {
	getDeviceBorrowApplyFetchApplyPageList();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getDeviceBorrowApplyFetchApplyPageList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getDeviceBorrowApplyFetchApplyPageList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getDeviceBorrowApplyFetchApplyPageList();
};


const router = useRouter();

const handleClick = (val: any) => {
	router.push({
		path: '/distributorManagement/EquipmentBorrowing/EquipmentBorrowingDetail',
		query: {
			serialNumber: val.serialNumber,
			processId: val.processId,
			id: val.id
		},
	});
};
const clickPreviewUrl = (url:any) => {
	window.open(url)
}
</script>
<style lang="scss" scoped>
:deep(.el-dialog__header.show-close) {
	border-bottom: 1px solid #dcdfe6;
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
.dialog-box {
	.yangshi-img-box {
		
		.content-box {
			width: 315px;
			// height: 300px;
			background: #ffffff;
			border-radius: 10px;
			.informUpdate-img {
				width: 315px;
				height: 119px;
				background: url(@/assets/informUpdate.png) no-repeat;
				background-size: 100% 100%;
				margin-top: -25px;
				font-size: 20px;
				font-weight: 600;
				color: #333333;
				text-align: center;
				padding-top: 70px;
				
			}
			.footer {
				max-height: 200px;
				margin: 20px 20px 20px;
				font-size: 14px;
				color: #333333;
				line-height: 25px;
				overflow-y: auto;
			}
			.button {
				margin: 40px auto 0;
				width: 240px;
				height: 34px;
				line-height: 34px;
				font-size: 14px;
				text-align: center;
				background: linear-gradient(90deg, #BF2408 0%, #ED2A28 100%);
				border-radius: 17px;
				color: #ffffff;
			}
		}
	}
}
</style>
<style lang="scss">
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
.dialog-box {
	width: 1200px !important;
	.center-box {
		display: flex;
		
	}
	.demo-ruleForm {
		width: 800px;
	}
	.yangshi-img-box {
		display: flex;
		justify-content: center;
		align-items: center;
		margin: 0 10px 0 15px;
		width: 375px;
		// height: 400px;
		background: url(@/assets/bg.png) no-repeat;
		background-size: 100% 100%;
	}
	.yangshi-img-box-1 {
		justify-content: center;
		align-items: center;
		margin: 0 10px 0 15px;
		width: 375px;
		height: 500px;
		background: linear-gradient( 180deg, #FFE6E4 0%, #FFFFFF 100%);
		padding: 90px 40px 0;
		text-align: center;
		overflow-y: auto;
		.title {
			font-weight: bold;
			font-size: 26px;
			color: #333333;
			line-height: 37px;
			margin: 10px 0 50px;
		}
		.img-none {
			width: 179px;
			// height: 252rpx;
		}
		.content {
			margin-top: 40px;
			font-weight: 400;
			font-size: 15px;
			color: #666666;
			line-height: 28px;
		}
	}
}
</style>
