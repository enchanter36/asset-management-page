<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="flex items-center"></div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport">导出</el-button>
			</div>
		</div>
		<el-drawer
			:z-index="10"
			v-model="drawerShow"
			title="查询条件"
			:with-header="true"
			size="15%"
			class="drawer-box"
			:modal="false"
			@close="drawerShow = false"
		>
			<div class="drawer-body">
				<el-form class="form-box" label-position="top" label-width="auto">
					<el-form-item label="申请年份">
						<el-select v-model="listQuery.year" clearable placeholder="申请年份">
							<el-option v-for="item in years" :key="item" :label="item + '年'" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="申请月份">
						<el-select v-model="listQuery.month" clearable placeholder="申请月份">
							<el-option v-for="item in months" :key="item" :label="item + '月'" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="品牌">
						<el-select v-model="listQuery.brand" clearable placeholder="品牌">
							<el-option v-for="item in brand" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="设备规格">
						<el-select v-model="listQuery.specification" clearable placeholder="设备规格">
							<el-option v-for="item in spec" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="状态">
						<el-select v-model="listQuery.status" clearable placeholder="状态">
							<el-option label="未开始" :value="0" />
							<el-option label="已完成" :value="1" />
						</el-select>
					</el-form-item>
				</el-form>
				<div class="drawer-footer">
					<el-button type="primary" @click="fetchFridgeModelList">查询</el-button>
					<el-button type="info" @click="reset">重置</el-button>
				</div>
			</div>
		</el-drawer>
		<PageMain class="page-centent">
			<el-table
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				border
				style="width: 100%"
				max-height="75vh"
			>
				<el-table-column fixed align="center" show-overflow-tooltip type="index" label="序号" width="80" />
				<el-table-column
					v-for="item of column"
					:key="item.prop"
					:prop="item.prop"
					:label="item.label"
					:min-width="item.width"
					align="center"
					:fixed="item.fixed"
					show-overflow-tooltip
				>
					<template #default="scope">
						<slot v-if="item.label === '操作'">
							<el-button
								type="primary"
								v-if="scope.row.orderStatus === '未开始' && (userInfo.roleIds.includes(1) || userInfo.roleIds.includes(23))"
								link
								@click="book(scope.row)"
							>
								下单
							</el-button>
							<el-button v-if="scope.row.orderStatus === '已完成'" type="primary" link @click="book(scope.row)"> 查看分配比例 </el-button>
						</slot>
						<slot v-else>
							<span>{{ isNotEmpty(scope.row[scope.column.property]) ? scope.row[scope.column.property] : '--' }}</span>
						</slot>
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
					@size-change="handleSizeChange($event, 'size')"
					@current-change="handleSizeChange($event)"
				>
					<span style="font-weight: 500; margin-right: 15px">共 {{ total }} 条 </span>
					<button type="button" class="btn-prev" @click="handleSizeChange(1)">
						<span>首页</span>
					</button>
				</el-pagination>
			</div>
		</PageMain>
		<ExportModal
			v-if="showExport"
			name="AMS采购申请xls"
			:query="listQuery"
			:exportFuc="exportApplyApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="showBookModal" width="50%" :title="select.orderStatus === '未开始' ? '采购申请-下单' : '采购申请-分配比例'">
			<div class="text-16px">
				<span>申请信息:</span>
				{{ select.year }}-{{ select.month }} 申请 {{ select.brand }} {{ select.specification }}冰箱 {{ select.demandNum }} 台
			</div>
			<div class="my-3 flex text-16px">
				<span>系统规则:</span>
				<div>
					<div class="mb-2">①最低起送量:{{ select.minDeliveryNum }}台</div>
					<div>当同一个地址分配多厂商生产时，若不满足起送量则自动合并给该地址分配数量大的厂商</div>
				</div>
			</div>
			<div class="flex text-16px">
				<span class="min-w-70px">分配比例:</span>
				<div class="text-center flex-1">
					<el-table :data="select?.details" border class="w-full" height="400">
						<el-table-column align="center" type="index" label="序号" width="80" />
						<el-table-column prop="manufacturer" label="厂商" align="center" />
						<el-table-column prop="version" label="版本" align="center" />
						<el-table-column v-if="select.orderStatus === '已完成'" prop="proportionStr" label="分配比例(大致比例)" align="center" width="200">
						</el-table-column>
						<el-table-column v-else prop="referenceProportion" label="参考比例" align="center" width="200"> </el-table-column>
						<el-table-column v-if="select.orderStatus === '未开始'" label="分配比例(大致比例)" width="200" align="center">
							<template #default="scope">
								<el-input-number v-model="scope.row.proportion" :min="0" :max="100" :precision="0" style="width: 100%" />
							</template>
						</el-table-column>
						<el-table-column prop="orderNum" label="订单数量" align="center" />
					</el-table>
					<el-button v-if="select.orderStatus === '未开始'" class="mt-5" link type="primary" @click="check">100%分配后，计算分配后订单数量</el-button>
				</div>
			</div>
			<template #footer>
				<div class="dialog-footer text-center">
					<el-button @click="showBookModal = false" type="info"> 关闭 </el-button>
					<el-button @click="createOrder" type="primary" v-if="select.orderStatus === '未开始'"> 下单 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="产品型号">
import { fetchApplyListApi, exportApplyApi, calculateOrderNumApi, createOrderApi } from '/@/api/newPurchasingManagement';
import { configControllerAmsConfigBrand, configControllerAmsConfigSpecification } from '/@/api/PurchasingManagement';
import { Local } from '/@/utils/storage';

class InitializationListQuery {
	pageNum?: number = 1;
	pageSize?: number = 20;
	year?: number | null = null;
	month?: number | null = null;
	brand?: string = '';
	specification?: string = '';
	status?: number | null = null;
}

const userInfo = Local.get('userInfo');
const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const years = Array.from({ length: new Date().getFullYear() - 2024 + 1 }, (_, index) => 2024 + index);
const showExport = ref<boolean>(false);
const loading = ref<boolean>(false);
const listQuery = ref(new InitializationListQuery());
const drawerShow = ref(false);
const tableData = ref<any>([]);
const brand = ref<any>([]);
const spec = ref<any>([]);
const total = ref<number>(0);
const showBookModal = ref(false);
const select = ref<any>({});
const column = [
	{ prop: 'year', label: '申请年份', width: '100', fixed: true },
	{ prop: 'month', label: '申请月份', width: '100', fixed: true },
	{ prop: 'brand', label: '品牌', width: '100', fixed: true },
	{ prop: 'specification', label: '规格型号', width: '160', fixed: true },
	{ prop: 'demandNum', label: '需求数量(台)', width: '120' },
	{ prop: 'orderStatus', label: '状态', width: '120' },
	{ prop: 'createName', label: '下单人', width: '120' },
	{ prop: 'createAt', label: '下单时间', width: '220' },
	{ prop: 'action', label: '操作', width: '180', slot: true },
];

const isNotEmpty = (value: string | number | null | undefined) => {
	return value !== null && value !== undefined && value !== '';
};

const badges = computed(() => {
	let nonEmptyCount = 0;
	console.log(listQuery.value);
	for (const key in listQuery.value) {
		if (listQuery.value.hasOwnProperty(key)) {
			const value = listQuery.value[key];
			if (
				value !== null &&
				value !== undefined &&
				(Array.isArray(value) ? value.length > 0 : value !== '') &&
				key !== 'pageNum' &&
				key !== 'pageSize'
			) {
				nonEmptyCount++;
			}
		}
	}
	return nonEmptyCount;
});

const clickExport = () => {
	showExport.value = true;
};

const fetchBrand = async () => {
	const { data } = await configControllerAmsConfigBrand();
	brand.value = data;
};
fetchBrand();

const fetchSpec = async () => {
	const { data } = await configControllerAmsConfigSpecification();
	spec.value = data;
};
fetchSpec();

const fetchFridgeModelList = async () => {
	loading.value = true;
	const { cloned } = useCloned(listQuery.value);
	const { data } = await fetchApplyListApi(cloned.value);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
};

fetchFridgeModelList();

const handleSizeChange = (page: any, type?: string) => {
	if (type) {
		listQuery.value.pageSize = page;
	} else {
		listQuery.value.pageNum = page;
	}
	fetchFridgeModelList();
};

const book = async (data: any) => {
	select.value = data;
	showBookModal.value = true;
};

const check = async () => {
	const total = select.value.details.reduce((sum: any, item: { proportion: any }) => sum + item.proportion, 0);
	if (total !== 100) {
		ElMessage.error(`当前分配比例为${total}, 请调整分配比例至100`);
	} else {
		const { data } = await calculateOrderNumApi(select.value);
		data.details.forEach(
			(item: { actualNum: any }, index: string | number) =>
				(select.value.details[index].orderNum = select.value.details[index].num = item.actualNum)
		);
	}
};

const createOrder = async () => {
	await createOrderApi(select.value);
	showBookModal.value = false;
	handleSizeChange(1);
};

const reset = () => {
	listQuery.value = new InitializationListQuery();
	fetchFridgeModelList();
};
</script>

<style lang="scss" scoped>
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
</style>
