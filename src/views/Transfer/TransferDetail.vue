<template>
	<div class="box">
		<!-- 订单申请号 -->
		<div class="cgdd">
			<div class="header">
				<div class="header-top">
					<div>
						<h2>申请单号：{{ listQuery.serialNumber }}</h2>
					</div>
				</div>
				<div class="header-main">
					<div class="header-left">
						<div class="header-left1">
							<p>单据状态：{{ shuju.status == 0 ? '进行中' : shuju.status == 1 ?  '已完工' : ''}}</p>
							<p>申请人：{{ shuju.applyName }}</p>
							<p>申请时间：{{ shuju.createAt }}</p>
							<p>申请原因：{{ shuju.reason }}</p>
						</div>
						<div class="header-left1">
							<p>划出战区：{{ shuju.fromRegionName }}</p>
							<p>划出大区：{{ shuju.fromPartitionName }}</p>
							<p>划出营业部：{{ shuju.fromDeptName }}</p>
						</div>
						<div class="header-left1">
							<p>划入战区：{{ shuju.toRegionName }}</p>
							<p>划入大区：{{ shuju.toPartitionName }}</p>
							<p>划入营业部：{{ shuju.toDeptName }}</p>
						</div>
					</div>
					<div class="header-right">
						<div>
							<p>申请数量</p>
							<p>{{ shuju.count }}</p>
						</div>
					</div>
				</div>
			</div>
		</div>

		<div class="cgdd">
			<div class="justify-content-space-between">
				<h2>划拨明细</h2>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button  @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
					<div class="drawer-body">
						<el-form class="form-box" label-position="top" label-width="auto">
							<el-form-item label="NC同步标识">
								<el-select v-model="ncSyncFlag" clearable placeholder="NC同步标识" filterable>
									<el-option v-for="item in ncSyncFlagOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="NC资产变动单号">
								<el-input v-model="ncAssetChangeId" :suffix-icon="Search" class="w100" placeholder="NC资产变动单号" />
							</el-form-item>
							<el-form-item label="设备条码">
								<el-input v-model="assetCode" :suffix-icon="Search" class="w100" placeholder="设备条码" />
							</el-form-item>
						</el-form>
						<div class="drawer-footer">
							<el-button type="primary" @click="clickChaxun()">查询</el-button>
							<el-button type="info" @click="clickResetButton()">重置</el-button>
						</div>
					</div>
				</el-drawer>
			</div>
			<div>
				<el-table
				border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="tableData"
					style="width: 100%"
					v-loading="loading"
				>
					<el-table-column
						show-overflow-tooltip label="序号" 
						fixed 
						width="70">
						<template v-slot="{ $index }">
							{{ $index + 1 }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip fixed  prop="assetCode" label="设备条码" width="150" />
					<el-table-column show-overflow-tooltip prop="devAttr" label="设备属性" width="100" />
					<el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" width="100" />
					<el-table-column show-overflow-tooltip prop="brand" label="品牌" width="80" />
					<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" width="140" />
					<el-table-column show-overflow-tooltip prop="devType" label="设备类型" width="100" />
					<el-table-column show-overflow-tooltip prop="devStyle" label="设备年份" width="100" />
					<el-table-column show-overflow-tooltip prop="allotmentTime" label="划拨时间" width="240" />
					<el-table-column show-overflow-tooltip prop="shopCode" label="门店编号" width="100" />
					<el-table-column show-overflow-tooltip prop="shopName" label="门店名称" width="150" />
					<el-table-column show-overflow-tooltip prop="depositAmount" label="门店押金" width="150" />
					<el-table-column show-overflow-tooltip prop="merOrderId" label="门店押金单号" width="150" />
					<el-table-column show-overflow-tooltip prop="assetCodeNc" label="NC资产号" width="150" />
					<el-table-column show-overflow-tooltip prop="ncSyncFlag" label="NC同步标识" width="150" />
					<el-table-column show-overflow-tooltip prop="ncAssetChangeId" label="NC资产变动单号" width="150" />
					<!-- <el-table-column show-overflow-tooltip prop="address" label="客户地址" width="220" /> -->
				</el-table>
				<div class="fenye">
					<div class="pagination-container">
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
				</div>
			</div>
		</div>
		<!-- 流程进度 -->
		<!-- <div class="lcjd">
			<div>
				<h2>审批历史</h2>
			</div>
			<div style="display: flex">
				<div v-for="(item, index) in shuju.approveHistories" :key="index" class="spls">
					<p style="color: #c81415">
						<span
							style="
								display: inline-block;
								width: 22px;
								height: 22px;
								background-color: #c81415;
								border-radius: 50%;
								border: 5px solid white;
								box-shadow: 0px 1px 3px 0px rgba(169, 169, 169, 0.5);
							"
						></span>
					</p>
					<p>{{ getStatusText(item.status) }}</p>
					<p>{{ item.approveUserName }}</p>
					<p>{{ item.time }}</p>
				</div>
			</div>
		</div> -->
		<div class="rzzl">
			<div class="header">
				<h2>PDF存档</h2>
			</div>
			<el-table
				border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="tableDataPdf"
					style="width: 100%"
					v-loading="loading"
					
				>
				<el-table-column show-overflow-tooltip   prop="pafName" label="附件名称" min-width="250"  align="center"/>
				<el-table-column show-overflow-tooltip   prop="pdfSize" label="附件大小(KB)" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip   prop="pdfUrl" label="附件URL" min-width="500" align="center">
					<template #default="scope">
						<a :href="scope.row.pdfUrl">{{ scope.row.pdfUrl }}</a>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip   prop="createAt" label="创建时间" min-width="200" align="center"/>
			</el-table>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { huaboxiangqing, huabomingxi } from '/@/api/cgsq';
import { useRoute, useRouter } from 'vue-router';
import { Search } from '@element-plus/icons-vue';
const badges = computed(() => {
	let count = 0;
	if (ncSyncFlag.value) count++;
	if (ncAssetChangeId.value) count++;
	if (assetCode.value) count++;
	return count ? count : '';
});
const drawerShow = ref(false)
const ncSyncFlag = ref('-1')
const ncSyncFlagOptions = ref([
	{
		label: '全部',
		value: '-1'
	},
	{
		label: '是',
		value: '1'
	},
	{
		label: '否',
		value: '0'
	}
])
const assetCode = ref()
const ncAssetChangeId = ref()
const tableData = ref([]);
const tableDataPdf = ref([])
const orders = ref<any>({
	id: '',
});
// 详情数据
const danhao = ref('');
const shuju = ref('');
const loading = ref(false);
const handleSearch = async () => {
	loading.value = true;
	let data = {
		id: orders.value.id,
	};
	const response = await huaboxiangqing(data);
	console.log(response.data, '详情数据');
	shuju.value = response.data;
	tableDataPdf.value = [
		{
			pafName: response.data.pafName,
			pdfSize: response.data.pdfSize,
			pdfUrl: response.data.pdfUrl,
			createAt:  response.data.createAt
		}
	]
	console.log(shuju.value, '详情数据1');
	listQuery.value.serialNumber = response.data.serialNumber;
	handleSearch1();
	loading.value = false;
};
// 审批历史状态
const getStatusText = (serialNumber: any) => {
	// 根据不同的 serialNumber 返回相应的文本
	if (serialNumber === 0) {
		return '待审批';
	} else if (serialNumber === 1) {
		return '审批中';
	} else if (serialNumber === 2) {
		return '审批通过';
	} else if (serialNumber === 3) {
		return '审批不通过';
	} else if (serialNumber === -1) {
		return '已取消';
	} else {
		return '未知状态';
	}
};
// 分页
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20, 
	ncSyncFlag:ncSyncFlag.value != '-1' ?  ncSyncFlag.value : null,
	ncAssetChangeId: ncAssetChangeId.value,
	assetCode: assetCode.value,
	serialNumber: '',
});
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	console.log('每页条数', val);
	handleSearch();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	console.log('点击页码数', val);
	handleSearch();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	handleSearch();
};
const handleSearch1 = async () => {
	loading.value = true;
	const response = await huabomingxi(listQuery.value);
	console.log(response.data, '明细数据');
	tableData.value = response.data.records;
	total.value = response.data.total;
	loading.value = false;
};

const route = useRoute();
const clickChaxun = () => {
	listQuery.value.ncSyncFlag = ncSyncFlag.value != '-1' ?  ncSyncFlag.value : null
	listQuery.value.ncAssetChangeId = ncAssetChangeId.value
	listQuery.value.assetCode = assetCode.value
	listQuery.value.pageNum = 1
	handleSearch1()
	drawerShow.value = false
}
const clickResetButton = () => {
	listQuery.value.ncSyncFlag = ''
	ncSyncFlag.value = ''
	listQuery.value.ncAssetChangeId = ''
	listQuery.value.assetCode = ''
	assetCode.value = ''
	ncAssetChangeId.value = ''
	listQuery.value.pageNum = 1
	handleSearch1()
	drawerShow.value = false
}
onBeforeMount(() => {
	console.log('接收参数id 订单号', route.query.serialNumber);
	orders.value.id = route.query.serialNumber;
});
onMounted(() => {
	// console.log('接收参数2', JSON.parse(history.state.id));
	// orders.value.id=JSON.parse(history.state.id)
	// console.log(orders.value.id,"id")
	handleSearch();
});
</script>
<style lang="scss" scoped>
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 310px) !important;
	top: 310px !important;
	right: 0;
}
.justify-content-space-between {
	display: flex;
	justify-content: space-between;
}

.bg {
	margin: 0;
	color: #000000;
}
.box {
	padding: 14px;
}

.header-top {
	display: flex;
}

.header-main {
	display: flex;
}

.header-left {
	width: 80%;
	padding: 15px 0;
}

.header-left1 {
	margin-top: 10px;
	display: flex;
}

.header-left1 > p {
	width: 20%;
	font-size: 14px;
}

.header-left1 > p:nth-child(4) {
	width: 40%;
	font-size: 14px;
}

.header-left2 {
	margin-top: 10px;
	display: flex;
}

.header-left2 > p {
	width: 20%;
	font-size: 14px;
}

.header-left2 > p:nth-child(2) {
	width: 40%;
	font-size: 14px;
}

.header-right {
	width: 20%;
	display: flex;
	justify-content: center;
}

.header-right div:nth-child(1) {
	width: 40%;
}

.header-right div:nth-child(2) {
	width: 40%;
}

.header-right div:nth-child(3) {
	width: 40%;
}

.header-right div p:nth-child(1) {
	font-size: 14px;
	text-align: right;
}

.header-right div p:nth-child(2) {
	height: 50px;
	line-height: 50px;
	font-size: 30px;
	text-align: right;
}

.lcjd {
	margin-top: 10px;
	background-color: white;
	border-radius: 8px;
}

.lcjd > div {
	padding: 10px 20px;
}

.lcjd > div:nth-child(1) {
	border-bottom: 1px solid #f0f1f5;
}

.lcjd > div:nth-child(2) {
	padding: 60px 0;
}

.cgdd {
	margin-top: 10px;
	border-radius: 8px;
}

.cgdd > div:nth-child(1) {
	padding: 10px 20px;
}
:deep(.el-table th.el-table__cell.is-leaf) {
	background-color: #fff7f7;
}
.cgdd > div:nth-child(1) {
	border-bottom: 1px solid #f0f1f5;
}
.rzzl {
	margin-top: 10px;
	border-radius: 8px;
}

.rzzl > div:nth-child(1) {
	padding: 10px 20px;
	border-bottom: 1px solid #f0f1f5;
}
:deep(.cgdd .cell) {
	text-align: center;
	padding: 0 7px;
}
.fenye {
	display: flex;
	justify-items: center;
	align-items: center;
	flex-direction: column;
	padding: 30px 0;
}
.spls {
	width: 20%;
	text-align: center;
}
.spls p {
	margin-top: 10px;
}

</style>
