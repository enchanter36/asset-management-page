<template>
	<div>
		<el-dialog v-model="visible" :close-on-click-modal="false" :show-close="false" title="备货申请导入" width="40%" :before-close="handleClose">
			<div>
				<el-space direction="vertical" alignment="start" :size="20">
					<div>
						<span class="font-bold">1、下载导入模版：</span>
						<el-button type="primary" @click="downTemplate">下载导入模版</el-button>
						<div class="hint">请按照导入模板的格式导入数据，模板的表头名称不可更改，列表头行不能删除</div>
					</div>
					<div>
						<span class="font-bold">2、选择年份：</span>
						<el-select v-model="query.time" class="m-2" placeholder="选择年份">
							<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</div>
					<div>
						<span class="font-bold">3、上传导入文件(大小不超过5M)：</span>
						
						<el-input v-if="query.fileName" placeholder="请选择导入文件" v-model="query.fileName" 
							style="width: 260px;padding-left: 5px;padding-right: 5px;" :disabled="true">
						</el-input>
						<el-upload
							ref="upload"
							:show-file-list="false"
							:action="action"
							class="upload-box"
							:headers="header"
							:limit="1"
							:data="{year: query.time}"
							v-model:file-list="fileList"
							:multiple="false"
							accept=".xlsx, .xls"
							:on-exceed="handleExceed"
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
import { ElMessageBox, ElMessage, UploadInstance, UploadProps, UploadRawFile, genFileId } from 'element-plus';
import { stockUpRequisitionDownloadTemplate, stockUpRequisitionImportCheck, stockUpRequisitionImportList } from '/@/api/equipment_procurement';
import utils from '/@/utils/index';
import { Local } from '/@/utils/storage';
const action =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/stock-up/requisition/import/check'
		: import.meta.env.VITE_API_URL + 'stock-up/requisition/import/check';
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
const disabled = ref(false)
const emit = defineEmits(['deleteVisible']);
const query = ref({
	fileName: '',
	time: '',
});
const fileList = ref([]);
const header = {
	'Access-Token': `${Local.get('token')}`,
};
const value = ref();
const options = ref([
	{
		label: '2023',
		value: '2023',
	},
	{
		label: '2024',
		value: '2024',
	},
	{
		label: '2025',
		value: '2025',
	},
	{
		label: '2026',
		value: '2026',
	},
	{
		label: '2027',
		value: '2027',
	},
	{
		label: '2028',
		value: '2028',
	},
]);
const handleClose = () => {
	emit('deleteVisible');
};

const downTemplate = async () => {
	const data = await stockUpRequisitionDownloadTemplate();
	utils.exportDocument(data, '备货通知导入模板.xlsx');
};
let file: any = null;
let filesuccess = true
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
	file = null;
	file = rawFile

	if (rawFile.size / 1024 / 1024 > 5) {
		ElMessage.error('文件大小超过5MB!');
		return false;
	} else {
		query.value.fileName = rawFile.name;
		return true;
	}
};

const choseFile = () => {
	fileList.value = []
};

const upload = ref<UploadInstance>();

const handleExceed: UploadProps['onExceed'] = (files) => {
	upload.value!.clearFiles();
	const file = files[0] as UploadRawFile;
	file.uid = genFileId();
	upload.value!.handleStart(file);
};
const handleSuccess = (response: any, file: any, fileList: any) => {
	
	if(!response.success) {
		filesuccess = false
		ElMessage.error(response.message);
	} else {
		filesuccess = true
		
		
	}
}
const handleConfirm = async() => {
	if(!query.value.time) {
		ElMessage.error('请选择年份');
		return;
	} else if (!query.value.fileName) {
		ElMessage.error('请上传文件');
		return;
	} else if (filesuccess === false) {
		ElMessage.error('请上传成功文件');
		return;
	}
	disabled.value = true
	let formData = new FormData();
	formData.append('file', file); //获取文件信息
	formData.append('year', query.value.time); //获取文件信息

	const data = await stockUpRequisitionImportList(formData);
	if(data.success) {
		ElMessage.success({
			message: data.data,
    		type: 'success',
		});
		setTimeout(() => {
				disabled.value = false
			},3000)
		handleClose();
	} else {
		setTimeout(() => {
				disabled.value = false
			},3000)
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
</style>
