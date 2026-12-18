<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">需求计划</div>
			<!-- <el-button type="primary" size="small">申请</el-button> -->
			<el-button type="info" @click="importButton" size="small">导入</el-button>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<el-input v-model="purchaseNum" :placeholder="'请输入备货通知单号'" class="input-with-select">
						<template #prepend>
							<el-select v-model="selectType" placeholder="搜索类型" class="prepend-select">
								<el-option label="备货通知单号" value="1" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="clickSearch()" />
						</template>
					</el-input>
				</el-col>
				<el-col :span="6" align="right">
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="clickdrawerShow()">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
				<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
					<div class="drawer-body">
						<el-form class="form-box" label-position="top" label-width="auto">
							<el-form-item label="厂商">
								<el-select v-model="manufacturer" clearable placeholder="厂商">
									<el-option v-for="item in manufacturerOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="品牌">
								<el-select v-model="brand" clearable placeholder="品牌" @change="changeBrand">
									<el-option v-for="item in brandOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="brand" label="设备规格">
								<el-select v-model="devSpecification" clearable placeholder="设备规格">
									<el-option v-for="item in devSpecificationOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="选择年月">
								<el-select v-model="year" clearable placeholder="选择年月">
									<el-option v-for="item in yearOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="选择状态">
								<el-select v-model="status" multiple clearable placeholder="选择状态">
									<el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
						</el-form>
						<div class="drawer-footer">
							<el-button type="primary" @click="clickSearch()">查询</el-button>
							<el-button type="info" @click="clickResetButton('重置')">重置</el-button>
						</div>
					</div>
				</el-drawer>
			</el-row>
		</PageMain>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="tableData"
				v-loading="loading"
				style="width: 100%"
				max-height="calc(100vh - 320px)"
			>
				<el-table-column
				show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column
				show-overflow-tooltip prop="purchaseNum" label="备货通知单号" min-width="210" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.purchaseNum == undefined" style="width: 20%; margin-left: 40%" />

						<span @click="handleClick(scope.row.purchaseNum)" class="blue-link">{{ scope.row.purchaseNum }}</span>
					</template>
				</el-table-column>

				<el-table-column
				show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center" />
				<el-table-column
				show-overflow-tooltip prop="devSpecification" label="设备规格" min-width="160" align="center" />
				<el-table-column
				show-overflow-tooltip prop="manufacturer" label="厂商" min-width="80" align="center" />
				<el-table-column
				show-overflow-tooltip prop="demandNum" label="备货数量" min-width="120" align="center">
					<template #default="scope">
						<el-input
							v-model="editableRowData.demandNum"
							type="number"
							placeholder="请输入备货数量"
							min="0"
							v-if="editRowIndex === scope.$index"
							size="large"
						></el-input>
						<div v-if="editRowIndex !== scope.$index">{{ scope.row.demandNum }}</div>
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="purchaseCount" label="采购数量" min-width="120" align="center" />
				<el-table-column
				show-overflow-tooltip prop="purchaseCompleteCount" label="采购完成度(%)" min-width="160" align="center" />
				<el-table-column
				show-overflow-tooltip prop="remainingPurchaseCount" label="剩余采购数量" min-width="150" align="center" />
				<el-table-column
				show-overflow-tooltip prop="acceptCount" label="验收数量" min-width="120" align="center" />
				<el-table-column
				show-overflow-tooltip prop="completeCount" label="验收完成度(%)" min-width="160" align="center"> </el-table-column>
				<!-- <el-table-column
				show-overflow-tooltip prop="addPurchaseCount" label="追加采购数量" min-width="100" align="center">
                    <template #default="scope">
                        <el-divider
                            v-if="
                                scope.row.addPurchaseCount ==
                                    undefined
                            " style="
                                width: 20%;
                                margin-left: 40%;
"
                        />
                        
                        {{ scope.row.addPurchaseCount }}
                    </template>
                    
                </el-table-column> -->

				<el-table-column
				show-overflow-tooltip prop="year" label="年份" min-width="80" align="center" />
				<el-table-column
				show-overflow-tooltip prop="orderStatus" label="状态" min-width="100" align="center" />
				<!-- <el-table-column
				show-overflow-tooltip prop="reason" label="拒绝原因" min-width="120" align="center" >
                    <template #default="scope">
                        <el-divider
                            v-if="
                                scope.row.reason ==
                                    undefined
                            " style="
                                width: 20%;
                                margin-left: 40%;
"
                        />
                        
                        {{ scope.row.reason }}
                    </template>
                </el-table-column> -->

				<el-table-column
				show-overflow-tooltip label="操作" min-width="150" align="center" fixed="right">
					<template #default="scope">
						<el-divider v-if="scope.row.orderStatus == '已完成'" style="width: 20%; margin-left: 40%" />
						<div v-else>
							<el-button
								class="edit-button"
								v-if="editRowIndex !== scope.$index"
								type="primary"
								link
								@click="clickEditButton(scope.row, scope.$index, scope.row.purchaseNum)"
								>编辑</el-button
							>
							<el-button
								class="edit-button"
								v-if="editRowIndex === scope.$index"
								type="primary"
								link
								@click="clickconfirmButton(scope.row, scope.$index)"
								>确定
							</el-button>
							<el-button v-if="editRowIndex === scope.$index" type="primary" link @click="clickCancelButton(scope.row, scope.$index)"
								>取消
							</el-button>
						</div>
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
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="query"
			:exportFuc="stockUpRequisitionExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<PrepareGoodsImport
			v-if="isVisiblePrepareGoodsImport"
			:isVisible="isVisiblePrepareGoodsImport"
			@deleteVisible="deleteVisiblePrepareGoodsImport"
		></PrepareGoodsImport>
	</div>
</template>
<script setup lang="ts" name="需求计划">
import {
	stockUpRequisitionList,
	stockUpRequisitionExport,
	stockUpRequisitionQueryManufacturers,
	stockUpRequisitionQueryBrands,
	stockUpRequisitionQueryDevSpecifications,
	requisitionEdit,
	stockUpRequisitionYears,
} from '/@/api/equipment_procurement';
import { Search } from '@element-plus/icons-vue';
import router from '/@/router';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref } from 'vue';
const loading = ref(false);
const selectType = ref('备货通知单号');
const PrepareGoodsImport = defineAsyncComponent(() => import('./components/prepare_goods_import.vue'));
const editRowIndex = ref();
const editRowPurchaseNum = ref();
const editStatus = ref(false);
const drawerShow = ref(false);
const editableRowData = ref({
	demandNum: 0,
});
interface options {
	value: number | string | null;
	label: number | string | null;
}
const year = ref('');
const yearOptions = ref<options[any]>([]);
const status = ref([0, 1]);
const statusOptions = ref<options[any]>([
	{
		value: 0,
		label: '待接收',
	},
	{
		value: 1,
		label: '备货中',
	},
	{
		value: 3,
		label: '已完成',
	},
]);
const manufacturer = ref();
const manufacturerOptions = ref<options[any]>([]);
const brand = ref();
const brandOptions = ref<options[any]>([]);
const devSpecification = ref();
const devSpecificationOptions = ref<options[any]>([]);
const purchaseNum = ref();
const query = ref({
	purchaseNum: purchaseNum.value,
	devSpecification: devSpecification.value,
	brand: brand.value,
	manufacturer: manufacturer.value,
	year: year.value,
	status: status.value,
});
const exportSmartAudioPlayList = ref();
const input = ref();
const isVisiblePrepareGoodsImport = ref<boolean>(false);
const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	purchaseNum: purchaseNum.value,
	devSpecification: devSpecification.value,
	brand: brand.value,
	manufacturer: manufacturer.value,
	year: year.value,
	status: status.value,
});
const badges = computed(() => {
	let count = 0;
	if (manufacturer.value) count++;
	if (brand.value) count++;
	if (devSpecification.value) count++;
	if (year.value) count++;
	//@ts-ignore
	if (status.value && status.value.length > 0) count++;
	return count ? count : '';
});
const getStockUpRequisitionList = async () => {
	loading.value = true;
	const data = await stockUpRequisitionList(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
	drawerShow.value = false;
};
const getManufacturers = async () => {
	const data = await stockUpRequisitionQueryManufacturers();
	manufacturerOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res,
			label: res,
		};
	});
};
const getStockUpRequisitionYears = async () => {
	const data = await stockUpRequisitionYears();
	yearOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res,
			label: res,
		};
	});
};
const getBrands = async () => {
	const data = await stockUpRequisitionQueryBrands();
	brandOptions.value = data.data.map((res: any, index: any) => {
		res.value = res.brand;
		res.label = res.brand;
		return res;
	});
};
const changeBrand = (val: any) => {
	let list = null;
	devSpecification.value = null;
	if (val) {
		list = brandOptions.value.filter((item) => {
			return item.label === val;
		})[0].specifications;
		devSpecificationOptions.value = list.map((res: any, index: any) => {
			return {
				value: res,
				label: res,
			};
		});
	}
};
const getDevSpecifications = async () => {
	const data = await stockUpRequisitionQueryDevSpecifications();
	devSpecificationOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res,
			label: res,
		};
	});
};
const clickSearch = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		listQuery.value.purchaseNum = purchaseNum.value;
		listQuery.value.devSpecification = devSpecification.value;
		listQuery.value.brand = brand.value;
		listQuery.value.manufacturer = manufacturer.value;
		listQuery.value.status = status.value;
		listQuery.value.year = year.value;

		query.value.purchaseNum = purchaseNum.value;
		query.value.devSpecification = devSpecification.value;
		query.value.brand = brand.value;
		query.value.manufacturer = manufacturer.value;
		query.value.status = status.value;
		query.value.year = year.value;
		getStockUpRequisitionList();
	}
};
const clickResetButton = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		purchaseNum.value = '';
		devSpecification.value = '';
		brand.value = '';
		manufacturer.value = '';
		status.value = [0, 1];
		year.value = '';
		if (val === '重置') {
			clickSearch();
		}
	}
};
const clickdrawerShow = () => {
	drawerShow.value = true;
};
onMounted(() => {
	getStockUpRequisitionYears();
	getStockUpRequisitionList();
	getManufacturers();
	getBrands();
	// getDevSpecifications()
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageSize = val;
		getStockUpRequisitionList();
	}
};
const handleCurrentChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = val;
		getStockUpRequisitionList();
	}
};
const firstPage = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		getStockUpRequisitionList();
	}
};
const importButton = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		isVisiblePrepareGoodsImport.value = true;
	}
};
const deleteVisiblePrepareGoodsImport = () => {
	isVisiblePrepareGoodsImport.value = false;
	getStockUpRequisitionList();
	getStockUpRequisitionYears();
};
const clickExport = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		showExport.value = true;
	}
};
const handleClick = (purchaseNum: any) => {
	router.push({
		path: '/equipment_procurement/cgsq',
		query: {
			purchaseNum: purchaseNum,
		},
		// state: { id: JSON.stringify(row) },
	});
};
const clickEditButton = (row: any, index: any, purchaseNum: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		editableRowData.value.demandNum = row.demandNum;
		editRowIndex.value = index;
		editStatus.value = true;
	}
};
const clickconfirmButton = async (row: any, index: any) => {
	if (editableRowData.value.demandNum >= row.purchaseCount) {
		const params = {
			demandNum: editableRowData.value.demandNum,
			purchaseNum: row.purchaseNum,
		};
		const data = await requisitionEdit(params);
		if (data.success === true) {
			ElMessage.success({
				message: data.data,
				type: 'success',
			});
			editStatus.value = false;
			editRowIndex.value = -1;
			listQuery.value.pageNum = 1;
			getStockUpRequisitionList();
		}
	} else {
		ElMessage({
			message: '备货数量不能低于采购数量',
			type: 'warning',
		});
	}
};
const clickCancelButton = (row: any, index: any) => {
	editStatus.value = false;
	editRowIndex.value = -1;
	ElMessage.success({
		message: '取消成功',
		type: 'success',
	});
};
const isEditRowSave = () => {
	ElMessageBox.confirm('是否放弃当前正在编辑的备货数量?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			editRowIndex.value = -1;
			editStatus.value = false;
			listQuery.value.pageNum = 1;
			getStockUpRequisitionList();
		})
		.catch(() => {});
};
const exportModalName = () => {
	let name = '';
	name += '今麦郎' + year.value + '备货通知.xls';
	return name;
};
</script>
<style scoped>
.auto-width-select .el-select-dropdown {
	width: auto !important;
}
</style>

<style lang="scss" scoped>
.page-header {
	padding: 20px 20px 0 20px;
	font-size: 28px;
	font-weight: bold;
	display: flex;
	align-items: center;
	.title {
		font-size: 22px;
		font-weight: bold;
		margin-right: 10px;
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
</style>
