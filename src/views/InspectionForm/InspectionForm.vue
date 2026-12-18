<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">检测单</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<el-input style="max-width: 400px" class="input-with-select" v-model="searchData.searchKey" clearable>
						<template #prepend>
							<el-select placeholder="搜索类型" v-model="searchData.searchType" class="prepend-select">
								<el-option label="检测单号" :value="9" />
								<el-option label="设备条码" :value="3" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="selectBtn()" />
						</template>
					</el-input>
				</el-col>
				<el-col :span="6" align="right">
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
			</el-row>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="检测单状态">
							<el-select v-model="searchData.workOrderStatus" class="w100" clearable placeholder="检测单状态">
								<el-option label="未指派" :value="0" />
								<el-option label="已指派" :value="1" />
								<el-option label="完工结案" :value="4" />
								<el-option label="销案" :value="5" />
							</el-select>
						</el-form-item>
						<el-form-item label="服务项目">
							<el-select v-model="searchData.serviceProject" class="w100" clearable placeholder="服务项目">
								<el-option v-for="item in InspectionTypeEnum.enumOptionList" :label="item.label" :value="item.value" :key="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="品牌">
							<el-select v-model="searchData.brand" class="w100" clearable placeholder="品牌" @change="brandChange">
								<el-option v-for="item in brandList" :key="item.brand" :label="item.brand" :value="item.brand" />
							</el-select>
						</el-form-item>
						<el-form-item label="型号" v-if="searchData.brand">
							<el-select v-model="searchData.devSpecification" class="w100" clearable placeholder="型号">
								<el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="selectBtn()">查询</el-button>
						<el-button type="info" @click="reset()">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</PageMain>
		<PageMain>
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="tableData"
				style="width: 100%; overflow-x: auto; text-align: center"
				max-height="calc(100vh - 320px)"
				v-loading="tableLoading"
			>
				<el-table-column
				show-overflow-tooltip prop="orderNo" label="检测单号" width="190" align="center" >
					<template #default="{ row }">
						<div class="link" @click="toDetail(row)">{{ row.orderNo }}</div>
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="status" label="检测单状态" width="130" align="center">
					<template #default="{ row }">
						{{ isLine(row.status) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="assetCode" label="设备条码" width="160" align="center" >
					<template #default="{ row }">
						{{ isLine(row.assetCode) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="serviceProject" label="服务项目" width="150" align="center" >
					<template #default="{ row }">
						{{ isLine(row.serviceProject) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="fee" label="维修费用" width="120" align="center" >
					<template #default="{ row }">
						{{ isLine(row.fee) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="manufacturer" label="厂商" width="100" align="center" >
					<template #default="{ row }">
						{{ isLine(row.manufacturer) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="devSpecification" label="型号" align="center" >
					<template #default="{ row }">
						{{ isLine(row.devSpecification) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="brand" label="品牌" width="80" align="center" >
					<template #default="{ row }">
						{{ isLine(row.brand) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="createTime" label="创建时间" align="center" >
					<template #default="{ row }">
						{{ isLine(row.createTime) }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="finishTime" label="完工结案时间" align="center" >
					<template #default="{ row }">
						{{ isLine(row.finishTime) }}
					</template>
				</el-table-column>
			</el-table>
			<div class="fenye">
				<div class="pagination-container">
					<el-pagination
						:current-page="searchData.pageNum"
						background
						:page-sizes="[10, 20, 30, 40]"
						prev-text="上一页"
						next-text="下一页"
						:page-size="searchData.pageSize"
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
			</div>
		</PageMain>
		<div>
			<ExportModal
				v-if="showExport"
				:name="exportName"
				:query="searchData"
				:exportFuc="deviceCheckListExport"
				:modelValue="showExport"
				@deleteVisible="showExport = false"
			>
			</ExportModal>
		</div>
	</div>
</template>

<script setup lang="ts" name="检测单">
import BrandItem from '/@/views/PurchaseOrder/bo/BrandItem';
import { getbrand } from '/@/api/equipment_procurement';
import ListEchoQueryParam from '/@/pojo/ListEchoQueryParam';
import { deviceCheckList, deviceCheckListExport } from '/@/api/cgsq';
import { useRouter } from 'vue-router';
import InspectionTypeEnum from '/@/dictionaries/InspectionTypeEnum';
import { Search } from '@element-plus/icons-vue';

const drawerShow = ref(false);
const searchData = ref<ListEchoQueryParam>(new ListEchoQueryParam(9));
const tableData = ref<Array<any>>([]);
const badges = computed(() => {
	let count = 0;
	if (searchData.value.workOrderStatus || searchData.value.workOrderStatus === 0) count++;
	if (searchData.value.serviceProject) count++;
	if (searchData.value.brand) count++;
	if (searchData.value.devSpecification) count++;
	return count ? count : '';
});
const showExport = ref<boolean>(false);
const exportName = ref<string>('');
const loading = ref<boolean>(false);
const total = ref<number>(0);
//品牌
const brandList = ref<Array<BrandItem>>([]);
//型号
const modelList = ref<Array<string>>([]);
const tableLoading = ref<boolean>(false);
onMounted(async () => {
	const { data } = await getbrand();
	brandList.value = data;
	brandList.value.forEach((item) => {
		if (item.brand == searchData.value.brand) {
			modelList.value = item.specifications;
		}
	});
	selectApi();
});
// watch(()=>searchData,()=>{
//   selectApi()
// },{deep:true})
const selectApi = () => {
	tableLoading.value = true;
	deviceCheckList(searchData.value).then((res) => {
		if (res.data) {
			tableData.value = res.data.rows;
			total.value = res.data.total;
		}
		tableLoading.value = false;
	});
};
const selectBtn = () => {
	searchData.value.pageNum = 1;
	selectApi();
	drawerShow.value = false;
};
const reset = () => {
	searchData.value = new ListEchoQueryParam(9);
	selectApi();
};
const clickExport = () => {
	exportName.value = '今麦郎' + new Date().getFullYear() + '检测单.xls';
	showExport.value = true;
};
const brandChange = (e: any) => {
	console.log(e);
	const arr = brandList.value.filter((x: BrandItem) => {
		return x.brand == e;
	});
	if (arr.length > 0) {
		modelList.value = arr[0].specifications;
	}
	searchData.value.devSpecification = null;
};
const handleSizeChange = (x: number) => {
	searchData.value.pageSize = x;
	selectApi();
};
const handleCurrentChange = (x: number) => {
	searchData.value.pageNum = x;
	selectApi();
};
const firstPage = () => {
	searchData.value.pageNum = 1;
	selectApi();
};
const isLine = (x: any) => {
	if (x == null || x == '') {
		return '-';
	} else {
		return x;
	}
};
const router = useRouter();
const toDetail = (row: any) => {
	router.push({
		path: '/Tickets/inspection-detail',
		query: {
			id: row.id,
		},
	});
};
</script>

<style scoped lang="scss">
.pagination-container {
	display: flex;
	justify-content: center;
	align-content: center;
	margin-top: 20px;
}
.input-width {
	width: 240px;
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
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
