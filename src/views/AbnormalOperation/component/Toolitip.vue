<template>
	<div class="fc">
		<span>{{ label }}</span>
		<el-tooltip effect="dark" :content="content" placement="top">
			<img src="../../../assets/wenhao.png" class="wh15" />
		</el-tooltip>
	</div>
</template>

<script setup lang="ts">
import { QuestionFilled } from '@element-plus/icons-vue';

const props = defineProps({
	label: {
		type: String,
		required: true,
	},
	content: {
		type: String,
		required: true,
	},
});
</script>

<style scoped lang="scss">
.fc {
	display: flex;
	justify-content: center;
	align-items: center;
}
.ml5 {
	margin-left: 5px;
}
.wh15 {
	width: 17px;
	height: 17px;
	margin-left: 3px;
}
</style>
