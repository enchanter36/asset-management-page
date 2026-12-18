<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">维修申请</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<el-select v-model="searchData.applyStatus" class="m-1 select-width" clearable placeholder="单据状态">
						<el-option v-for="item in RepairStatusEnum.enumOptionList" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select v-model="searchData.manufacturer" class="m-1 select-width" clearable placeholder="厂商">
						<el-option v-for="item in manufacturerOptions" :key="item" :label="item" :value="item" />
					</el-select>
					<el-select v-model="searchData.brand" class="m-1 select-width" clearable placeholder="品牌">
						<el-option v-for="item in brandOptions" :key="item.brand" :label="item.brand" :value="item.brand" />
					</el-select>
					<el-input v-model="searchData.code" class="input-width m-1" clearable placeholder="搜索申请编号或设备条码" />
					<el-button type="primary" class="m-1" @click="selectBtn">查询</el-button>
					<el-button type="info" class="m-1" @click="reset">重置</el-button>
				</el-col>
				<el-col :span="6" align="right">
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
			</el-row>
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
			>
				<el-table-column show-overflow-tooltip prop="number" label="申请编号" min-width="210" align="center">
					<template #default="{ row }">
						<div class="link" @click="toDetail(row)">{{ row.number }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyStatusName" label="单据状态" min-width="120" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="customerCode" label="客户编码" min-width="170" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="customerName" label="客户名称" min-width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" min-width="170" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" min-width="100" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" min-width="180" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="proposer" label="申请人" min-width="100" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="source" label="申请来源" min-width="170" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="申请时间" min-width="210" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="contacts" label="联系人" min-width="100" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="mobile" label="联系人电话" min-width="170" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部" min-width="140" align="center"></el-table-column>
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
						<button type="button" class="btn-prev" @click="selectBtn">
							<span>首页</span>
						</button>
					</el-pagination>
				</div>
			</div>
		</PageMain>

		<ExportModal
			v-if="showExport"
			:name="exportName"
			:query="searchData"
			:exportFuc="requestExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
	</div>
</template>

<script setup lang="ts" name="维修申请">
import AdvertisingPo from '/@/views/AdvertisingApplication/bo/AdvertisingPo';
import { applyExport, exportAdvertising, fetchDetailList, returnFetchDetailList } from '/@/api/relocation';
import { getbrand, getManufacturer } from '/@/api/equipment_procurement';
import { useRouter } from 'vue-router';
import RequestPo from '/@/views/RepairRequest/bo/RequestPo';
import RepairStatusEnum from '/@/dictionaries/RepairStatusEnum';
import { requestExport, requestList } from '/@/api/logistics';

const router = useRouter();
const tableData = ref([]);
//厂商
const manufacturerOptions = ref([]);
//品牌
const brandOptions = ref([]);
const searchData = ref<RequestPo>(new RequestPo());
const showExport = ref<boolean>(false);
const total = ref<number>(0);
const exportName = ref<string>('');
const query = ref<any>();

onMounted(async () => {
	selectBtn();
	getManufacturers();
	const { data } = await getbrand();
	brandOptions.value = data;
});
const selectApi = async () => {
	const { data } = await requestList(searchData.value);
	tableData.value = data.rows;
	total.value = data.total;
	console.log(total.value);
};
const queryConstructor = (x: AdvertisingPo) => {
	const query: any = {};
	const keys = Object.keys(x);
	const values = Object.values(x);
	for (let i = 0; i < keys.length; i++) {
		if (determine(values[i])) {
			query[keys[i]] = values[i];
		}
	}
	return query;
};
const determine = (x: any) => {
	if (x != null && x != '') {
		return true;
	} else {
		return false;
	}
};
const selectBtn = () => {
	searchData.value.pageNum = 1;
	selectApi();
};
const reset = () => {
	searchData.value = new RequestPo();
	selectApi();
};
const handleSizeChange = (x: number) => {
	searchData.value.pageSize = x;
	selectApi();
};
const handleCurrentChange = (x: number) => {
	searchData.value.pageNum = x;
	selectApi();
};
const clickExport = () => {
	exportName.value = '今麦郎' + new Date().getFullYear() + '维修申请.xls';
	showExport.value = true;
};
const getManufacturers = async () => {
	const { data } = await getManufacturer();
	manufacturerOptions.value = data;
};
const toDetail = (row: any) => {
	router.push({
		path: '/logistics/repair-request-detail',
		query: {
			id: row.id,
		},
	});
};
</script>

<style scoped lang="scss">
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
.pagination-container {
	display: flex;
	justify-content: center;
	align-content: center;
	margin-top: 20px;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
