<template>
	<div class="pd">
		<el-card>
			<template #header>
				<div class="title">基础信息</div>
			</template>
			<div class="top-content">
				<div class="top-content-row">
					<div class="top-content-item-f">
						<label>维修申请单号:</label>
						{{ detailData.number }}
					</div>
					<div class="top-content-item-f">
						<label>战区:</label>
						{{ detailData.regionName }}
					</div>
					<div class="top-content-item-f">
						<label>设备条码:</label>
						{{ detailData.assetCode }}
					</div>
					<div class="top-content-item-f">
						<label>申请来源:</label>
						{{ detailData.source }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>单据状态:</label>
						{{ detailData.applyStatusName }}
					</div>
					<div class="top-content-item">
						<label>大区:</label>
						{{ detailData.partitionName }}
					</div>
					<div class="top-content-item">
						<label>品牌:</label>
						{{ detailData.brand }}
					</div>
					<div class="top-content-item">
						<label>申请人:</label>
						{{ detailData.proposer }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>报修类型:</label>
						{{ detailData.repairType }}
					</div>
					<div class="top-content-item">
						<label>营业部:</label>
						{{ detailData.departmentName }}
					</div>
					<div class="top-content-item">
						<label>型号:</label>
						{{ detailData.devSpecification }}
					</div>
					<div class="top-content-item">
						<label>申请时间:</label>
						{{ detailData.createAt }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>客户编码:</label>
						{{ detailData.customerCode }}
					</div>
					<div class="top-content-item">
						<label>维修经度:</label>
						{{ detailData.lon }}
					</div>
					<div class="top-content-item">
						<label>联系人:</label>
						{{ detailData.contacts }}
					</div>
					<div class="top-content-item">
						<label>申请人电话:</label>
						{{ detailData.proposerMobile }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>客户名称:</label>
						{{ detailData.customerName }}
					</div>
					<div class="top-content-item">
						<label>维修纬度:</label>
						{{ detailData.lat }}
					</div>
					<div class="top-content-item">
						<label>联系人电话:</label>
						{{ detailData.mobile }}
					</div>
					<div class="top-content-item">
						<label>业代:</label>
						{{ detailData.businessAgentName }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>客户地址:</label>
						{{ detailData.customerAddress }}
					</div>
					<div class="top-content-item"></div>
					<div class="top-content-item">
						<label>描述问题:</label>
						{{ detailData.message }}
					</div>
					<div class="top-content-item">
						<label>所长:</label>
						{{ detailData.officeAgentName }}
					</div>
				</div>
			</div>
		</el-card>
		<el-tabs v-model="activeName" type="card" class="demo-tabs mt-20px">
			<el-tab-pane label="附件" name="1">
				<el-table
				border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="annex"
					style="width: 100%"
					max-height="calc(100vh - 300px)"
				>
					<el-table-column
				show-overflow-tooltip type="index" label="序号" align="center" width="180"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="malfunctionName" label="附件名称" align="center"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="malfunctionName" label="附件类别" align="center"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="url" label="附件URL" align="center" width="250">
						<template #default="{ row }">
							<div class="link" @click="toUrl(row.url)">{{ row.url }}</div>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="createAt" label="附件创建时间" align="center"></el-table-column>
				</el-table>
			</el-tab-pane>
			<el-tab-pane label="报修项目明细" name="2">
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
				show-overflow-tooltip prop="category" label="维修分类" align="center" width="230"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="project" label="报修项目" align="center"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="createAt" label="创建时间" align="center"></el-table-column>
				</el-table>
			</el-tab-pane>
			<el-tab-pane label="维修单" name="3">
				<el-table
				border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="tableData"
					style="width: 100%; overflow-x: auto; text-align: center"
					max-height="calc(100vh - 320px)"
				>
					<el-table-column
				show-overflow-tooltip prop="orderNum" label="维修单号" min-width="210" align="center">
						<template #default="{ row }">
							<div class="link" @click="toDetail(row)">{{ row.orderNum }}</div>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="project" label="报修项目" min-width="120" align="center"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="statusName" label="工单状态" min-width="120" align="center"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="regionName" label="战区" min-width="120" align="center" > </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="departmentName" label="营业部" min-width="150" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="manufacturer" label="厂商" min-width="130" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="brand" label="品牌" min-width="120" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="devSpecification" label="设备规格" min-width="150" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="devAttribute" label="设备属性" min-width="120" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="assetCode" label="设备条码" min-width="180" align="center"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="facilitator" label="服务商" min-width="150" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="customerName" label="客户名称" min-width="130" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="requestNum" label="申请单号" min-width="220" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="completeType" label="完工类型" min-width="130" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="category" label="维修类别" min-width="130" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="project" label="报修项目" min-width="140" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="repairType" label="报修类型" min-width="140" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="repairCost" label="维修费用" min-width="120" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="settleStatus" label="结算状态" min-width="120" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="closingCost" label="结算费用" min-width="120" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="dispatchTime" label="派工时间" min-width="180" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="visitTime" label="预约上门时间" min-width="240" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="needComplete" label="需完工时间" min-width="240" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="complete" label="完工时间" min-width="240" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="overdueDay" label="逾期天数" min-width="130" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="overdueAmount" label="逾期罚款" min-width="120" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="contacts" label="联系人" min-width="120" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="contactMobile" label="联系人电话" min-width="150" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="repairMsg" label="故障说明" min-width="200" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="定位地址" min-width="200" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="lon" label="到店后经度" min-width="130" align="center" ></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="lat" label="到店后纬度" min-width="130" align="center" ></el-table-column>
				</el-table>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup lang="ts">
import { associationOrder, attachment, basicInformation } from '/@/api/logistics';
import StoreStatusEnum from '/@/dictionaries/StoreStatusEnum';

const detailData = ref<any>({});
const activeName = ref('1');
//清洁包装工单
const tableData = ref<Array<any>>([]);
//附件
const annex = ref<Array<any>>([]);
//工单流转历史
const transferList = ref<Array<any>>([]);
const route = useRoute();
onMounted(async () => {
	if (typeof route.query.id == 'string') {
		Promise.all([basicInformation(route.query.id), attachment(route.query.id), associationOrder(route.query.id)]).then((res) => {
			const [{ data: data1 }, { data: data2 }, { data: data3 }] = res;
			detailData.value = data1;
			annex.value = data2;
			tableData.value = data3;
		});
	}
});
const toUrl = (url: string) => {
	window.open(url);
};
</script>

<style scoped lang="scss">
.top-content {
	border-radius: 7px;
	flex-wrap: wrap;
	&-item {
		width: 20%;
		font-size: 14px;
		margin: 15px;
		display: inline-block;
	}
	&-item-f {
		width: 20%;
		font-size: 14px;
		margin: 0px 15px 15px 15px;
		display: inline-block;
	}
}
.pd {
	padding: 20px;
}
label {
	color: #6c7380;
	margin-right: 3px;
}
:deep(.el-tabs__item.is-active) {
	background-color: #bb1b1b; /* 修改背景颜色 */
	color: white;
}
:deep(.el-card.is-always-shadow) {
	box-shadow: none !important;
}
:deep(.el-card) {
	border: 0 !important;
}
:deep(.el-tabs--card > .el-tabs__header) {
	border: none !important;
}
.title {
	font-size: 18px;
	font-weight: bold;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
.top-content-base {
	display: flex;
	justify-content: flex-start;
	align-content: center;
	background-color: white;
	border-radius: 7px;
	flex-wrap: wrap;
	&-item {
		width: 20%;
		font-size: 14px;
		margin: 15px;
	}
	&-item-f {
		width: 20%;
		font-size: 14px;
		margin: 0 15px 15px 15px;
	}
}
</style>
