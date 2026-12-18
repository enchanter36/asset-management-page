<template>
	<div>
		<PageMain>
			<el-row>
				<el-col :span="20">
					<el-select v-model="value" class="m-1 select-width" placeholder="单据状态">
						<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select v-model="value" class="m-1 select-width" placeholder="结算状态">
						<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select v-model="value" class="m-1 select-width" placeholder="厂商">
						<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select v-model="value" class="m-1 select-width" placeholder="品牌">
						<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select v-model="value" class="m-1 select-width" placeholder="设备规格">
						<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-input v-model="input" class="input-width m-1" placeholder="请输入采购订单号或采购申请单号" />
					<el-button type="primary" class="m-1">查询</el-button>
					<el-button type="info" class="m-1">重置</el-button>
				</el-col>
				<el-col :span="4" align="right">
					<el-button type="info" class="m-1">导出</el-button>
				</el-col>
			</el-row>
		</PageMain>
		<PageMain class="page-centent">
			<el-table border :data="tableData" style="width: 100%" max-height="calc(100vh - 300px)">
				<!-- <el-table-column
				show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center">
                    
                </el-table-column> -->
				<el-table-column
				show-overflow-tooltip prop="date" label="采购订单号" width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.date == undefined" style="width: 20%; margin-left: 40%" />

						<span v-else class="blue-link" type="primary" @click="clicKorderNumber(scope.row)">{{ scope.row.date }}</span>
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="name" label="单据状态" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="address" label="结算状态" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="address" label="战区" min-width="80" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="date" label="营业部" min-width="80" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="设备条码" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="address" label="厂商" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="address" label="品牌" min-width="80" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="date" label="设备规格" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="采购申请单号" min-width="120" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="date" label="订单日期" min-width="150" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="采购申请单据类型" min-width="150" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="address" label="采购年份" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="address" label="最晚到货日期" min-width="120" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="date" label="实际到货日期" min-width="150" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="实际逾期天数" min-width="120" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="date" label="延期天数" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="是否免罚" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="date" label="免罚原因" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="应扣罚金额" min-width="120" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="仓库" min-width="80" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="仓库地址" min-width="150" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="收货人" min-width="80" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="收货电话" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="date" label="入口单号" min-width="100" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="验收日期" min-width="120" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="date" label="转固日期" min-width="120" align="center"  />
				<el-table-column
				show-overflow-tooltip prop="name" label="资产号" min-width="120" align="center"  />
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
		<!-- <PrepareGoodsImport :isVisible="isVisiblePrepareGoodsImport" @deleteVisible="deleteVisiblePrepareGoodsImport"></PrepareGoodsImport> -->
	</div>
</template>
<script setup lang="ts">
import { useRouter } from 'vue-router';
const router = useRouter();
// import PrepareGoodsImport from './components/prepare_goods_import.vue'
const value = ref();
interface optionsI {
	value: number | string | null;
	label: number | string | null;
}
const options = ref<optionsI[]>([]);
const input = ref();
const isVisiblePrepareGoodsImport = ref(true);
const tableData = [
	{
		date: '2016-05-03',
		name: 'Tom',
		address: '11',
	},
	{
		date: '2016-05-02',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-04',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-01',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-03',
		name: 'Tom',
		address: '11',
	},
	{
		date: '2016-05-02',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-04',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-01',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-03',
		name: 'Tom',
		address: '11',
	},
	{
		date: '2016-05-02',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-04',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-01',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-03',
		name: 'Tom',
		address: '11',
	},
	{
		date: '2016-05-02',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-04',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-01',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-03',
		name: 'Tom',
		address: '11',
	},
	{
		date: '2016-05-02',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-04',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-01',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-02',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-04',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-01',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-02',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-04',
		name: 'Tom',
		address: '1',
	},
	{
		date: '2016-05-01',
		name: 'Tom',
		address: '1',
	},
];
const total = ref(200);
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = () => {};
const handleCurrentChange = () => {};
const firstPage = () => {};
const importButton = () => {};
const deleteVisiblePrepareGoodsImport = () => {
	isVisiblePrepareGoodsImport.value = false;
};
const clicKorderNumber = (val: any) => {
	router.push({
		path: '/equipment_procurement/purchase_request/ourchase_request_details',
		state: { id: JSON.stringify(val) },
	});
};
</script>
<style lang="scss" scoped>
.page-header {
	padding: 20px 20px 0 20px;
	font-size: 18px;
	font-weight: bold;
	.title {
		font-size: 22px;
		font-weight: bold;
	}
}
.input-width {
	width: 250px;
}
.page-centent {
	text-align: center;

	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
}
.blue-link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
