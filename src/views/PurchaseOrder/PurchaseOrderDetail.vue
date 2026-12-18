<template>
	<div class="pd">
		<el-card>
			<template #header>
				<div class="title">基本信息</div>
			</template>
			<div class="top-content">
				<div class="top-content-item">
					<label>采购订单号:</label>
					{{ detailData.orderNum }}
				</div>
				<div class="top-content-item">
					<label>战区:</label>
					{{ detailData.regionName }}
				</div>
				<div class="top-content-item">
					<label>采购年份:</label>
					{{ detailData.purchaseYear }}
				</div>
				<div class="top-content-item">
					<label>最晚到货日期:</label>
					{{ detailData.latestArrival }}
				</div>
				<div class="top-content-item">
					<label>订单日期:</label>
					{{ detailData.createAt }}
				</div>
				<div class="top-content-item">
					<label>营业部:</label>
					{{ detailData.deptName }}
				</div>
				<div class="top-content-item">
					<label>逾期天数:</label>
					{{ detailData.actualDaysOverdue }}
				</div>
				<div class="top-content-item">
					<label>实际到货日期:</label>
					{{ detailData.actualArrival }}
				</div>
			</div>
		</el-card>

		<el-card class="mt-20px">
			<template #header>
				<div class="title">设备信息</div>
			</template>
			<div class="top-content-base">
				<div class="top-content-base-item">
					<label>厂商:</label>
					{{ detailData.manufacturer }}
				</div>
				<div class="top-content-base-item">
					<label>品牌:</label>
					{{ detailData.brand }}
				</div>
				<div class="top-content-base-item">
					<label>资产号:</label>
				</div>
				<div class="top-content-base-item">
					<label>设备规格:</label>
					{{ detailData.devSpecification }}
				</div>
				<div class="top-content-base-item">
					<label>设备条码:</label>
					{{ detailData.assetCode }}
				</div>
				<div class="top-content-base-item">
					<label>资产卡片ID:</label>
				</div>
			</div>
		</el-card>

		<el-card class="mt-20px">
			<template #header>
				<div class="title">收货信息</div>
			</template>
			<div class="top-content">
				<div class="top-content-item">
					<label>收货人:</label>
					{{ detailData.consignee }}
				</div>
				<div class="top-content-item">
					<label>收货人电话:</label>
					{{ detailData.consigneeMobile }}
				</div>
				<div class="top-content-item">
					<label>E站名称:</label>
					{{ detailData.warehouseName }}
				</div>
				<div class="top-content-item">
					<label>E站地址:</label>
					{{ detailData.warehouseAddress }}
				</div>
				<div class="top-content-item">
					<label>到货申请人:</label>
					{{ detailData.arrivalUser }}
				</div>
				<div class="top-content-item">
					<label>到货申请人电话:</label>
					{{ detailData.arrivalUserPhone }}
				</div>
			</div>
		</el-card>

		<el-card class="mt-20px">
			<template #header>
				<div class="title">验收信息</div>
			</template>
			<div class="top-content">
				<div class="top-content-item">
					<label>入库单号:</label>
					{{ warehousInfo.orderNo }}
				</div>
				<div class="top-content-item">
					<label>入库日期:</label>
					{{ warehousInfo.stockInTime }}
				</div>
				<div class="top-content-item">
					<label>验收经办人:</label>
					{{ warehousInfo.createBy }}
				</div>
				<div class="top-content-item">
					<label>验收日期:</label>
					{{ warehousInfo.stockInTime }}
				</div>
			</div>
		</el-card>

		<el-tabs v-model="activeName" type="card" class="demo-tabs mt-20px" @tab-click="handleClick">
			<el-tab-pane label="入库单" name="1">
				<el-table
					border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="warehousList"
					style="width: 100%"
					max-height="calc(100vh - 300px)"
				>
					<el-table-column show-overflow-tooltip prop="orderNo" label="入库单号" width="170" align="center">
						<template #default="{ row }">
							<div class="link" @click="toDetail1(row.orderNo)">{{ row.orderNo }}</div>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="type" label="工单类型" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="status" label="工单状态" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="inType" label="入库类型" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="brand" label="品牌" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="deviceAttribute" label="设备属性" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" width="150" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="deptName" label="营业部" align="center" width="130"></el-table-column>
					<el-table-column show-overflow-tooltip prop="areaDeptName" label="战区" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="warehouseName" label="E站名称" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="warehouseAddress" label="E站地址" align="center"></el-table-column>
				</el-table>
			</el-tab-pane>
			<el-tab-pane label="发货单" name="3">
				<el-table border :data="invoiceList" style="width: 100%" max-height="calc(100vh - 300px)">
					<el-table-column show-overflow-tooltip prop="invoiceNo" label="发货单号" align="center" min-width="180">
						<template #default="{ row }">
							<div class="link" @click="toDetail2(row.invoiceNo)">{{ row.invoiceNo }}</div>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="orderStatus" label="工单状态" min-width="180" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" min-width="180" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="date" label="发货时间" min-width="180" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="arrivalTime" label="到货时间" min-width="180" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="qrcode" label="二维码" min-width="180" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="warehouseName" label="E站名称" min-width="180" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="address" label="E站地址" min-width="200" align="center"></el-table-column>
				</el-table>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup lang="ts">
import { getOrderInfo, invoiceOrder, stockInOrder } from '/@/api/equipment_procurement';

const route = useRoute();
const tableData = ref([]);
const activeName = ref('1');
const detailData = ref<any>({});
//入库单
const warehousList = ref<Array<any>>([]);
//发货单
const invoiceList = ref<Array<any>>([]);
//入库单信息
const warehousInfo = ref<any>({});
onBeforeMount(() => {
	Promise.all([getOrderInfo(route.query.id), stockInOrder(route.query.assetCode), invoiceOrder(route.query.orderNum)]).then((x) => {
		const [{ data: data1 }, { data: data2 }, { data: data3 }] = x;
		detailData.value = data1;
		warehousList.value = data2 === null ? [] : [data2];
		warehousInfo.value = data2;
		invoiceList.value = data3 === null ? [] : [data3];
		console.log(invoiceList.value);
	});
});
onMounted(async () => {
	console.log(route.query.id);
});
const handleClick = () => {};
const router = useRouter();
const toDetail1 = (orderNo: string) => {
	router.push({
		path: '/Tickets/Inboundlist',
		query: {
			orderNo,
		},
	});
};
const toDetail2 = (invoiceNo: string) => {
	router.push({
		path: '/Tickets/invoice',
		query: {
			invoiceNo,
		},
	});
};
</script>

<style scoped lang="scss">
.pd {
	padding: 20px;
}
.top-content {
	border-radius: 7px;
	flex-wrap: wrap;
	display: flex;
	justify-content: flex-start;
	align-content: center;
	&-item {
		width: 22%;
		font-size: 14px;
		margin: 15px;
		display: inline-block;
	}
}
.title {
	font-size: 18px;
	font-weight: bold;
}
.top-content-base {
	display: flex;
	justify-content: flex-start;
	align-content: center;
	border-radius: 7px;
	flex-wrap: wrap;
	&-item {
		width: 22%;
		font-size: 14px;
		margin: 15px;
	}
	&-item-f {
		width: 22%;
		font-size: 14px;
		margin: 0 15px 15px 15px;
	}
}
.demo-tabs {
	font-size: 18px;
}
label {
	color: #6c7380;
}
::v-deep .el-tabs__item.is-active {
	background-color: #bb1b1b; /* 修改背景颜色 */
	color: white;
}
:deep(.el-card.is-always-shadow) {
	box-shadow: none !important;
}
:deep(.el-card) {
	border: 0 !important;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
