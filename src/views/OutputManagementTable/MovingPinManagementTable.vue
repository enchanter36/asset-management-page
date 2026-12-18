<template>
	<div>
		<div class="flex align-content page-header">
			<el-row class="row-box">
				<el-col :span="12" class="flex">
					<div class="title">动销管理报表</div>
					<el-button v-if="selectRadio == '汇总'" :icon="Filter" @click="clickFilter">筛选</el-button>
				</el-col>
				<el-col :span="12" align="right">
					<!-- <el-radio-group v-model="selectRadio" size="large">
                        <el-radio-button label="汇总" />
                        <el-radio-button label="明细" />
                    </el-radio-group> -->
				</el-col>
			</el-row>
		</div>
		<summarizing ref="childRef" v-if="selectRadio == '汇总'" :dialogVisible="dialogVisible" @deleteVisible="handleClose"></summarizing>
		<!-- <detail v-if="selectRadio == '明细'"></detail> -->
	</div>
</template>
<script setup lang="ts" name="动销管理报表">
import { ref, onMounted, defineAsyncComponent } from 'vue';
const detail = defineAsyncComponent(() => import('./components/detail.vue'));
const summarizing = defineAsyncComponent(() => import('./components/summarizing.vue'));
import { Filter } from '@element-plus/icons-vue';
const childRef = ref(null);
const selectRadio = ref('汇总');
const dialogVisible = ref(false);

const clickFilter = () => {
	dialogVisible.value = true;
};
const handleClose = () => {
	dialogVisible.value = false;
};
onMounted(() => {});
</script>
<style lang="scss" scoped>
:deep(.el-dialog) {
	// display:flex  !important;
	margin: 180px 0 0 340px !important;
}
.dialog-class {
	// margin: 100px 0 0 400px !important;
}
.dialog-box {
	// margin: 100px 0 0 500px;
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
.row-box {
	display: flex;
	align-items: center;
	width: 100%;
}
</style>
