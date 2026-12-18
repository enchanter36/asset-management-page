<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">
				<el-tabs v-model="activeName">
					<el-tab-pane label="型号价格" name="ModelPrice"></el-tab-pane>
					<el-tab-pane label="冰箱厂商" name="Factory"></el-tab-pane>
				</el-tabs>
			</div>
		</div>
		<keep-alive>
			<component :is="components[activeName]"></component>
		</keep-alive>
	</div>
</template>
<script setup lang="ts" name="产品型号">
import ModelPrice from './Components/ModelPrice.vue';
import Factory from './Components/Factory.vue';

const components: any = {
	ModelPrice,
	Factory,
};
const activeName = ref('ModelPrice');
</script>

<style lang="scss" scoped>
.page-header {
	padding: 20px 20px 0 20px;
	font-size: 28px;
	font-weight: bold;
	display: flex;
	align-items: center;
	.title {
		display: flex;
		align-items: center;
		height: 40px;
		line-height: 40px;
		margin-right: 10px;
		font-size: 22px;
		font-weight: bold;
	}
}
:deep .el-tabs__item {
	font-size: 22px !important;
	font-weight: bold;
}
</style>
