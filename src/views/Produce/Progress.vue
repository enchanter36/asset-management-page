<template>
	<div>
		<div class="flex items-center justify-between page-header">
			<div>
				<span class="title !mr-5">厂商管理中心</span>
				<el-select v-model="planId" class="!w-130px">
					<el-option v-for="item of plans" :key="item.id" :label="item.name + '年度'" :value="item.id" />
				</el-select>
			</div>
			<el-radio-group v-model="key">
				<el-radio-button value="备产进度">备产进度</el-radio-button>
				<el-radio-button value="生产进度">生产进度</el-radio-button>
			</el-radio-group>
		</div>
		<!-- <door v-else></door> -->
		<component :is="renderComponent" ref="door" />
	</div>
</template>

<script setup lang="ts">
import doorPart from '/@/components/produce/door.vue';
import progressPart from '/@/components/produce/progress.vue';

import { fetchAllPlansApi } from '/@/api/progress';

const door = ref(null);
const plans = ref<any>([]);
const renderComponent = ref();
const planId = ref<number | null>(null);
const key = ref<string>('生产进度');

watch(
	() => key.value,
	async (newVal) => {
		const { data } = await fetchAllPlansApi();
		plans.value = data;
		if (plans.value.length !== 0) planId.value = plans.value[0].id;
		if (newVal === '生产进度') {
			renderComponent.value = markRaw(progressPart);
			nextTick(() => {
				setTimeout(() => {
					door.value?.fetchAllPlans(plans.value.length !== 0 ? plans.value[0].id : '', plans.value);
				}, 0.1);
			});
		} else {
			renderComponent.value = markRaw(doorPart);
			nextTick(() => {
				setTimeout(() => {
					door.value?.refreshDoor(plans.value.length !== 0 ? plans.value[0].id : '', plans.value);
				}, 0.1);
			});
		}
	},
	{
		immediate: true,
	}
);
</script>

<style lang="scss" scoped>
:deep(.cell-class) {
	text-align: center;
	font-size: 14px;
	font-weight: 400;
	color: #999;
	height: 50px;
}

:deep(.modal-cell-class) {
	text-align: center;
	font-size: 14px !important;
	font-weight: 400;
	color: #999;
	background: #f8f8f8;
	border: 0 !important;
}

:deep(.modal-table-common) {
	background: #f8f8f8 !important;
	color: #444;
	font-size: 16px;
	height: 20px !important;
	font-weight: 500;
}

:deep(.cell-class-2) {
	font-size: 14px;
	font-weight: 400;
	color: #999;
	height: 50px;
}

:deep(.cell-class-3) {
	font-size: 14px;
	font-weight: 400;
	color: #999;
	height: 50px;
}

:deep(.table-top) {
	background: #fff !important;
	color: #444;
	font-size: 18px;
	font-weight: 500;
}
:deep(.table-common) {
	background: #fff !important;
	color: #444;
	font-size: 15px;
	font-weight: 500;
}
:deep(.table-normal) {
	background: #9ad0d2 !important;
	cursor: pointer;
	transition: width 2s;
	font-size: 18px;
	font-weight: 500;
	color: #333;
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
</style>
