<template>
	<div class="pd">
		<el-card>
			<template #header>
				<div class="title">基础信息</div>
			</template>
			<div class="top-content">
				<div class="top-content-row">
					<div class="top-content-item-f">
						<label>清洁包装单号:</label>
						{{ detailData.orderNo }}
					</div>
					<div class="top-content-item-f">
						<label>设备条码:</label>
						{{ detailData.assetCode }}
					</div>
					<div class="top-content-item-f">
						<label>战区:</label>
						{{ detailData.region }}
					</div>
					<div class="top-content-item-f">
						<label>需完工时间:</label>
						{{ detailData.needFinishTime }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>工单状态:</label>
						{{ detailData.orderState }}
					</div>
					<div class="top-content-item">
						<label>厂商:</label>
						{{ detailData.manufacturer }}
					</div>
					<div class="top-content-item">
						<label>大区:</label>
						{{ detailData.partition }}
					</div>
					<div class="top-content-item">
						<label>完工时间:</label>
						{{ detailData.finishDate }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>结算状态:</label>
						{{ detailData.settlementState }}
					</div>
					<div class="top-content-item">
						<label>品牌:</label>
						{{ detailData.brand }}
					</div>
					<div class="top-content-item">
						<label>营业部:</label>
						{{ detailData.deptName }}
					</div>
					<div class="top-content-item">
						<label>仓库名称:</label>
						{{ detailData.warehouseName }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>指派时间:</label>
						{{ detailData.assignTime }}
					</div>
					<div class="top-content-item">
						<label>型号:</label>
						{{ detailData.devSpecification }}
					</div>
					<div class="top-content-item">
						<label>仓库地址:</label>
						{{ detailData.warehouseAddress }}
					</div>
					<div class="top-content-item">
						<label>仓管:</label>
						{{ detailData.warehouseManager }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>省:</label>
						{{ detailData.province }}
					</div>
					<div class="top-content-item">
						<label>市:</label>
						{{ detailData.city }}
					</div>
					<div class="top-content-item">
						<label>区:</label>
						{{ detailData.area }}
					</div>
					<div class="top-content-item">
						<label>仓管电话:</label>
						{{ detailData.warehouseManagerPhone }}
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
				show-overflow-tooltip prop="name" label="附件名称" align="center"> </el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="附件类别" align="center"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="url" label="附件URL" align="center" width="250">
						<template #default="{ row }">
							<div class="link" @click="toUrl(row.url)">{{ row.url }}</div>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="createTime" label="附件创建时间" align="center"></el-table-column>
				</el-table>
			</el-tab-pane>
			<el-tab-pane label="工单流转历史" name="2">
				<el-table
					border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="transferList"
					style="width: 100%"
					max-height="calc(100vh - 300px)"
				>
					<el-table-column
				show-overflow-tooltip type="index" label="序号" align="center" width="230"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="operatorName" label="操作人" align="center"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="operatorAccount" label="操作账号" align="center"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="flowNode" label="工单流程节点" align="center" width="180"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="operateTime" label="操作时间" align="center"> </el-table-column>
				</el-table>
			</el-tab-pane>
			<el-tab-pane label="PDF存档" name="3">
				<el-table
					border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="pdf"
					style="width: 100%"
					max-height="calc(100vh - 300px)"
				>
					<el-table-column
				show-overflow-tooltip prop="name" label="附件名称" align="center"></el-table-column>
					<el-table-column
				show-overflow-tooltip prop="url" label="附件URL" align="center">
						<template #default="{ row }">
							<div class="link" @click="toUrl(row.url)">{{ row.url }}</div>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="createTime" label="创建时间" align="center"></el-table-column>
				</el-table>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup lang="ts">
import { deviceCleanPackingDetail } from '/@/api/cgsq';

const detailData = ref<any>({});
const activeName = ref('1');
//清洁包装工单
const pdf = ref<Array<any>>([]);
//附件
const annex = ref<Array<any>>([]);
//工单流转历史
const transferList = ref<Array<any>>([]);
const route = useRoute();
onMounted(async () => {
	if (route.query.id) {
		const { data } = await deviceCleanPackingDetail(route.query.id);
		const { attachmentBos, basicInfoBo, flowHistoryBos, orderPdfArchiveBo } = data;
		detailData.value = basicInfoBo;
		transferList.value = flowHistoryBos;
		annex.value = attachmentBos;
		pdf.value = orderPdfArchiveBo.createTime ? [orderPdfArchiveBo] : [];
	}
});
const toUrl = (url: string) => {
	window.open(url);
};
</script>

<style scoped lang="scss">
.top-content {
	// background-color: white;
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
</style>
