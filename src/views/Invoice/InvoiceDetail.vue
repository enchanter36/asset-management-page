<template>
	<div class="pd">
		<el-card>
			<template #header>
				<div class="title">基础信息</div>
			</template>
			<el-row>
				<el-col :span="4" class="col">
					<label>发货单号:</label>
					{{ detailData.invoiceNo }}
				</el-col>
				<el-col :span="4" class="col">
					<label>到货时间:</label>
					{{ detailData.arrivalTime }}
				</el-col>
				<el-col :span="5" class="col">
					<label>仓库名称:</label>
					{{ detailData.name }}
				</el-col>
				<el-col :span="4" class="col">
					<label>定位经度:</label>
					{{ detailData.lon }}
				</el-col>
				<el-col :span="4" class="col">
					<label>到货经办人:</label>
					{{ detailData.eappName }}
				</el-col>
			</el-row>
			<el-row>
				<el-col :span="4" class="col">
					<label>工单状态:</label>
					{{ detailData.isArrival }}
				</el-col>
				<el-col :span="4" class="col">
					<label>厂商:</label>
					{{ detailData.abbreviation }}
				</el-col>
				<el-col :span="5" class="col">
					<label>仓库地址:</label>
					{{ detailData.address }}
				</el-col>
				<el-col :span="4" class="col">
					<label>定位纬度:</label>
					{{ detailData.lat }}
				</el-col>
				<el-col :span="4" class="col">
					<label>到货申请人电话:</label>
					{{ detailData.mobile }}
				</el-col>
			</el-row>
			<el-row>
				<el-col :span="4" class="col">
					<label>发货时间:</label>
					{{ detailData.date }}
				</el-col>
				<el-col :span="4" class="col">
					<label>总台数:</label>
					{{ detailData.deviceNum }}
				</el-col>
				<el-col :span="5" class="col">
					<label>定位地址:</label>
					{{ detailData.address }}
				</el-col>
				<el-col :span="4" class="col">
					<label>定位是否成功:</label>
					{{ detailData.locationAnomaly }}
				</el-col>
			</el-row>
		</el-card>
		<div class="pd20 bcw mt20">
			<div class="title">发货单明细</div>
			<div class="mt20">
				<el-table
				border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="tableData"
					style="width: 100%"
					max-height="calc(100vh - 300px)"
				>
					<el-table-column
				show-overflow-tooltip prop="" label="序号" align="center" min-width="80">
						<template #default="{ $index }">
							{{ $index + 1 }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="orderNo" label="采购订单号" min-width="210" align="center"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="assetCode" label="设备条码" min-width="170" align="center"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="purchaseYear" label="采购年月" min-width="140" align="center"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="regionName" label="战区" min-width="120" align="center" > </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="deptName" label="营业部" min-width="120" align="center" > </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="manufacturer" label="厂商" min-width="80" align="center"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="brand" label="品牌" align="center" min-width="80"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="devSpecification" label="型号" min-width="140" align="center"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="latestArrival" label="最晚到货时间" min-width="170" align="center"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="acceptancePhase" label="验收状态" min-width="140" align="center"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="beOverdue" label="是否逾期" align="center" min-width="140"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="beOverdueDay" label="逾期天数" align="center" min-width="140"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="impunity" label="是否免罚" align="center" min-width="140"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="forfeit" label="免罚金额" align="center" min-width="140"> </el-table-column>
				</el-table>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { getInvoiceDetail, getInvoiceInfo } from '/@/api/cgsq';

const route = useRoute();
const tableData = ref<Array<any>>([]);
const searchData = ref<any>();
//基本信息
const detailData = ref<any>({});
onBeforeMount(() => {
	Promise.all([getInvoiceInfo(route.query.invoiceNo || ''), getInvoiceDetail(route.query.invoiceId || '')]).then((x) => {
		const [{ data: data1 }, { data: data2 }] = x;
		detailData.value = data1;
		console.log(detailData.value);
		tableData.value = data2;
	});
});
onMounted(async () => {});
const selectApi = () => {
	console.log('s');
};
</script>

<style scoped lang="scss">
.top-content {
	display: flex;
	justify-content: flex-start;
	align-content: center;
	padding: 15px;
	// background-color: white;
	border-radius: 10px;
	flex-wrap: wrap;
	&-item {
		width: 17%;
		font-size: 16px;
		margin: 15px;
	}
}
.col {
	font-size: 16px;
	margin: 15px;
}
.title {
	font-size: 18px;
	font-weight: bold;
}
.pd {
	padding: 20px;
}
.mt20 {
	margin-top: 20px;
}
.bcw {
	// background-color: white;
}
label {
	color: #6c7380;
}
.fenye {
	display: flex;
	justify-items: center;
	align-items: center;
	padding: 30px 0;
}
.pd20 {
	padding: 20px;
}
:deep(.el-card.is-always-shadow) {
	box-shadow: none !important;
}
:deep(.el-card) {
	border: 0 !important;
}
</style>
