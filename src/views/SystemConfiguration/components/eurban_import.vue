<template>
	<div>
		<el-dialog
			v-model="visible"
			:close-on-click-modal="false"
			:show-close="false"
			title="营业部E站覆盖城市配置申请导入"
			width="50%"
			:before-close="handleClose"
		>
			<div>
				<el-space direction="vertical" alignment="start" :size="20">
					<div>
						<span class="font-bold">1、下载导入模版：</span>
						<el-button type="primary" @click="downTemplate">下载导入模版</el-button>
						<div class="hint">请按照导入模板的格式导入数据，模板的表头名称不可更改，列表头行不能删除</div>
					</div>
					<div>
						<span class="font-bold">2、选择价格有效期：</span>
						<el-date-picker
							v-model="query.time"
							type="daterange"
							start-placeholder="开始日期"
							end-placeholder="结束日期"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD"
							unlink-panels
							:disabled-date="disabledPastDate"
							@change="changeTime"
						/>
					</div>
					<div>
						<span class="font-bold">3、上传导入文件(大小不超过5M)：</span>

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
							:action="action"
							class="upload-box"
							:headers="header"
							:limit="1"
							:data="{start: query.time?.[0] || '', end: query.time?.[1] || '' }"
							v-model:file-list="fileList"
							:multiple="false"
							accept=".xlsx, .xls"
							:on-exceed="handleExceed"
							:on-error="handleError"
							:on-success="handleSuccess"
							:before-upload="beforeAvatarUpload"
						>
							<template #trigger>
								<el-button default="trigger" type="primary" @click="choseFile">浏览文件</el-button>
							</template>
						</el-upload>

						<div class="hint">请在此确定需要导入的数据(确定后只保存校验通过的数据)</div>
					</div>
				</el-space>
				<div class="table-scroll-wrap">
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
						:data="tableData"
						max-height="calc(100vh - 220px)"
					>
						<el-table-column show-overflow-tooltip prop="desc" label="错误提示" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip type="index" label="序号" min-width="80" align="center"> </el-table-column>
						<el-table-column show-overflow-tooltip prop="invCode" label="E站编号" min-width="160" align="center">
							<template #default="scope">
								<el-divider v-if="scope.row.invCode == undefined" style="width: 20%; margin-left: 40%" />

								<span>{{ scope.row.invCode }}</span>
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="invName" label="E站名称" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="virtuallyName" label="营业部E站名称" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="provinceCode" label="省编号" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="province" label="省名称" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="cityCode" label="市编号" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="city" label="市名称" min-width="160" align="center" />

						<el-table-column show-overflow-tooltip prop="areaCode" label="区县编号" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="area" label="区县名称" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="coefficient" label="距离系数" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="serviceTime" label="服务时效(天)" min-width="160" align="center" />
					</el-table>
				</div>
			</div>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="handleClose()">取消</el-button>
					<el-button type="primary" @click="handleConfirm()" :disabled="disabled"> 确定 </el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>
<script lang="ts" setup>
import { ref, defineProps, defineEmits } from 'vue';
import { storageFeeDownloadTemplate, storageFeeImportCheck, storageFeeImportSave } from '/@/api/EUrbanConfiguration';
import { ElMessageBox, ElMessage, UploadInstance, UploadProps, UploadRawFile, genFileId } from 'element-plus';
import utils from '/@/utils/index';
import { Local } from '/@/utils/storage';
const action =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/config-controller/manage-distance/import/check'
		: import.meta.env.VITE_API_URL + 'config-controller/manage-distance/import/check';
const props = defineProps({
	isVisible: {
		type: Boolean,
		default: false,
	},
	selected: {
		type: Object,
		default: () => {},
	},
});
let visible = props.isVisible;
const disabled = ref(false);
const emit = defineEmits(['deleteVisible']);
const query = ref({
	fileName: '',
	time: [],
});
const fileList = ref([]);
const header = {
	'Access-Token': `${Local.get('token')}`,
};
const tableData = ref<any>([]);
const tableDataSuccess = ref<any>([]);
const handleClose = () => {
	emit('deleteVisible');
};
const disabledPastDate = (time:any) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return time.getTime() < today.getTime()
}
const downTemplate = async () => {
	const data = await storageFeeDownloadTemplate();
	utils.exportDocument(data, '营业部E站覆盖城市配置导入模板.xlsx');
};
let file: any = null;
let filesuccess = true;
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
    console.log('rawFile.size', rawFile.size)
	file = null;
	file = rawFile;
	if (query.value.time.length == 0) {
		ElMessage.error('请选择价格有效期');
		return false;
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
	fileList.value = [];
};

const upload = ref<UploadInstance>();

const handleExceed: UploadProps['onExceed'] = (files) => {
	upload.value!.clearFiles();
	const file = files[0] as UploadRawFile;
	file.uid = genFileId();
	upload.value!.handleStart(file);
};

const handleError: UploadProps['onError'] = (files) => {
	if (query.value.time.length == 0) {
		ElMessage.error('请选择价格有效期');
		return;
	}
};
const handleSuccess = (response: any, file: any, fileList: any) => {
	if (!response.success) {
		filesuccess = false;
		ElMessage.error(response.message);
		tableData.value = [];
		tableDataSuccess.value = [];
	} else {
		tableData.value = response.data.failRows;
		tableDataSuccess.value = response.data.rows;
		filesuccess = true;
	}
};
const changeTime = () => {
	query.value.fileName = ''
	filesuccess = false
	tableData.value = []
	tableDataSuccess.value = []
}
const handleConfirm = async () => {
	if (query.value.time.length == 0) {
		ElMessage.error('请选择价格有效期');
		return;
	} else if (!query.value.fileName) {
		ElMessage.error('请上传文件');
		return;
	} else if (filesuccess === false) {
		ElMessage.error('请上传成功文件');
		return;
	}
	if (tableDataSuccess.value.length == 0) {
		ElMessage.error('请上传成功文件');
		return;
	}
	if(tableData.value.length > 0) {
		ElMessage.error('有校验不通过的数据,不能导入');
		return;
	}
	const data = await storageFeeImportSave(tableDataSuccess.value);
	if (data.success) {
		ElMessage.success({
			message: data.data,
			type: 'success',
		});
		setTimeout(() => {
			disabled.value = false;
		}, 3000);
		handleClose();
	} else {
		setTimeout(() => {
			disabled.value = false;
		}, 3000);
		ElMessage.error(data.success);
	}
};
</script>

<style lang="scss" scoped>
:deep(.el-dialog__header) {
	margin: 0;
	border-bottom: 1px solid var(--el-border-color);
	font-weight: bold;
}
:deep(.el-dialog__footer) {
	text-align: center;
}
.font-bold {
	font-weight: bold;
	color: #333;
}
.hint {
	color: #999999;
}
.upload-box {
	display: inline-block;
}
// .table-scroll-wrap {
// 	width: 100%;
// 	overflow-x: auto;
// }
</style>
