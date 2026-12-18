<template>
	<el-dialog v-model="visibleDialog" title="提示" width="30%" align-center :before-close="handleClose">
		<span>是否导出 {{ name }}</span>
		<template #footer>
			<span class="dialog-footer">
				<el-button @click="handleClose()">取 消</el-button>
				<el-button type="primary" @click="downloadList()"> 确 定 </el-button>
			</span>
		</template>
	</el-dialog>
</template>
<script lang="ts" setup>
import utils from '../../utils/index';
import { ElMessage } from 'element-plus';

const props = defineProps({
	modelValue: {
		type: Boolean,
		default: false,
	},
	name: {
		type: String,
		default: '',
	},
	exportFuc: {
		type: Function,
	},
	query: {
		type: Object,
		default: () => ({}),
	},
});
const throttle = (fn: Function, time: number) => {
	let activeTime: any = null;
	return (...args: any) => {
		const context = this;
		const current = Date.now();
		if (current - activeTime >= time) {
			fn.call(context, ...args);
			activeTime = Date.now();
		}
	};
};
const visibleDialog = props.modelValue;
const emit = defineEmits(['deleteVisible']);
const handleClose = () => {
	emit('deleteVisible');
};
const downloadList = throttle(async () => {
	try {
		const data = await props.exportFuc!(props.query);
		utils.exportDocument(data, props.name);
		emit('deleteVisible');
	} catch (error) {
		if (error instanceof Blob) {
			const reader = new FileReader();
			reader.onload = (event) => {
				const text = JSON.parse(event.target.result);
				ElMessage.error(text.message);
			};
			reader.readAsText(error);
		}
	}
}, 3000);
</script>
