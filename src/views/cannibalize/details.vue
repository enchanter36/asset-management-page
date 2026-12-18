<template>
	<div class="container">
		<el-space direction="vertical" class="spance-box">
			<el-card class="box-card">
				<el-row class="row-box">
					<el-col class="col-box" :span="24">
						<span class="title-top">申请单号: {{ detailData.allocationNo }}</span>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="18">
						<el-row class="row-box">
							<el-col class="col-box" :span="6"><span class="title">单据状态：</span>{{ detailData.documentStatus }}</el-col>
							<el-col class="col-box" :span="6"><span class="title">申请人：</span>{{ detailData.createBy }}</el-col>
							<el-col class="col-box" :span="6"><span class="title">申请时间：</span>{{ detailData.createAt }}</el-col>
							<el-col class="col-box" :span="6"
								><span class="title">申请原因：</span><span class="value">{{ detailData.reason }}</span>
							</el-col>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="6"><span class="title">调出战区：</span>{{ detailData.exportRegion }}</el-col>
							<el-col class="col-box" :span="6"><span class="title">调出大区：</span>{{ detailData.exportPartitionName }}</el-col>
							<el-col class="col-box" :span="6"><span class="title">调出营业部：</span>{{ detailData.exportDepartment }}</el-col>
							<el-col class="col-box" :span="6"><span class="title">调出仓库：</span>{{ detailData.exportWarehouse }}</el-col>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="6"><span class="title">调入战区：</span>{{ detailData.importRegion }}</el-col>
							<el-col class="col-box" :span="6"><span class="title">调入大区：</span>{{ detailData.importPartitionName }}</el-col>
							<el-col class="col-box" :span="6"><span class="title">调入营业部：</span>{{ detailData.importDepartment }}</el-col>
							<el-col class="col-box" :span="6"><span class="title">调入仓库：</span>{{ detailData.importWarehouse }}</el-col>
						</el-row>
					</el-col>
					<el-col :span="6" class="applications-num-box">
						<div class="title">申请数量</div>
						<div class="num">
							{{ detailData.applicationsNum }}
						</div>
					</el-col>
				</el-row>
			</el-card>

			<el-card class="box-card">
				<template #header>
					<el-row class="row-box">
						<el-col class="col-box" :span="24">
							<span class="title-top">调拨明细</span>
						</el-col>
					</el-row>
				</template>
				<el-table
					border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="detailList"
					v-loading="detailListParams.loading"
					style="width: 100%"
					max-height="300"
				>
					<el-table-column show-overflow-tooltip type="index" :index="detailFetchIndex" label="序号" min-width="100" align="center" />
					<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" align="center" />
					<el-table-column show-overflow-tooltip prop="abrasion" label="设备属性" align="center" />
					<el-table-column show-overflow-tooltip prop="manufacturerName" label="厂商" align="center" />
					<el-table-column show-overflow-tooltip prop="brand" label="品牌" align="center" />
					<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" align="center" />
					<el-table-column show-overflow-tooltip prop="deviceType" label="设备类型" align="center" />
					<el-table-column show-overflow-tooltip prop="devStyle" label="年份" align="center" />
				</el-table>
				<div v-if="detailList.length > 0" class="pagination-container">
					<el-pagination
						v-model:current-page="detailListParams.pageNum"
						background
						:page-sizes="[10, 20, 30, 40]"
						prev-text="上一页"
						next-text="下一页"
						:page-size="detailListParams.pageSize"
						layout="slot, prev, pager, next,sizes"
						:total="detailListParams.total"
						@size-change="detailHandleSizeChange"
						@current-change="detailHandleCurrentChange"
					>
						<span style="font-weight: 500; margin-right: 15px">共 {{ detailListParams.total }} 条 </span>
						<button type="button" class="btn-prev" @click="detailFirstPage">
							<span>首页</span>
						</button>
					</el-pagination>
				</div>
			</el-card>

			<el-card class="box-card-footer">
				<el-tabs v-model="activeName" type="card" class="demo-tabs" @tab-click="handleClick">
					<el-tab-pane label="调拨工单" name="first">
						<el-table
							border
							:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
							:row-style="{ backgroundColor: '#F3F3E5' }"
							:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
							:data="workOrderList"
							v-loading="workOrderListParams.loading"
							style="width: 100%"
							max-height="300"
						>
							<el-table-column show-overflow-tooltip prop="orderNo" label="调拨单号" align="center" min-width="210" />
							<el-table-column show-overflow-tooltip prop="status" label="工单状态" align="center" min-width="150">
								<template #default="scope">
									<el-divider v-if="scope.row.status == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.status }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="requestOrderNo" label="申请单号" align="center" min-width="210" />
							<el-table-column show-overflow-tooltip prop="brand" label="品牌" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="devSpecification" label="型号" align="center" min-width="150" />
							<el-table-column show-overflow-tooltip label="设备属性" align="center" min-width="120">
								<template #default="scope">
									<el-divider v-if="scope.row.deviceType == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.deviceType == 0 ? '全新机' : scope.row.deviceType == 1 ? '次新机' : '' }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="applyNum" label="数量" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="deptName" label="营业部" align="center" min-width="150" />
							<el-table-column show-overflow-tooltip prop="areaDeptName" label="战区" align="center" min-width="150" />
							<el-table-column show-overflow-tooltip prop="partitionDeptName" label="大区" align="center" min-width="150" />
							<el-table-column show-overflow-tooltip prop="assignTime" label="指派时间" align="center" min-width="200">
								<template #default="scope">
									<el-divider v-if="scope.row.assignTime == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.assignTime }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="finishTime" label="完工时间" align="center" min-width="200">
								<template #default="scope">
									<el-divider v-if="scope.row.finishTime == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.finishTime }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="startAddress" label="起始地址" align="center" min-width="150">
								<template #default="scope">
									<el-divider v-if="scope.row.startAddress == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.startAddress }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="endAddress" label="目的地址" align="center" min-width="150">
								<template #default="scope">
									<el-divider v-if="scope.row.endAddress == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.endAddress }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="deliveryFee" label="配送费" align="center" min-width="100">
								<template #default="scope">
									<el-divider v-if="scope.row.deliveryFee == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.deliveryFee }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="receiverUserName" label="接收人" align="center" min-width="150">
								<template #default="scope">
									<el-divider v-if="scope.row.receiverUserName == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.receiverUserName }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="receiverUserPhone" label="接收人电话" align="center" min-width="150">
								<template #default="scope">
									<el-divider v-if="scope.row.receiverUserPhone == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.receiverUserPhone }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" align="center" min-width="200" />
							<el-table-column show-overflow-tooltip fixed="right" prop="action" label="操作" align="center" min-width="100">
								<template #default="scope">
									<el-button
										v-if="scope.row.updateNumFlag === 1"
										type="primary"
										size="small"
										@click="
											() => {
												selectedData.id = scope.row.id;
												selectedData.num = scope.row.applyNum;
												showEdit = true;
											}
										"
										>修改
									</el-button>
									<span v-else>--</span>
								</template>
							</el-table-column>
						</el-table>
					</el-tab-pane>
					<el-tab-pane label="出库单" name="second">
						<el-table
							border
							:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
							:row-style="{ backgroundColor: '#F3F3E5' }"
							:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
							:data="stockOutList"
							v-loading="stockOutParams.loading"
							style="width: 100%"
							max-height="300"
						>
							<el-table-column show-overflow-tooltip prop="orderNo" label="出库单号" align="center" min-width="150" />
							<el-table-column show-overflow-tooltip prop="orderStates" label="工单状态" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" align="center" min-width="120" />
							<el-table-column show-overflow-tooltip prop="manufacturerName" label="厂商" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="brand" label="品牌" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="abrasion" label="设备属性" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="region" label="战区" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="deptName" label="营业部" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="warehouseName" label="仓库名" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="warehouseAddress" label="仓库地址" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="createAt" label="出库时间" align="center" min-width="200" />
						</el-table>
						<div v-if="stockOutList.length > 0" class="pagination-container">
							<el-pagination
								v-model:current-page="stockOutParams.pageNum"
								background
								:page-sizes="[10, 20, 30, 40]"
								prev-text="上一页"
								next-text="下一页"
								:page-size="stockOutParams.pageSize"
								layout="slot, prev, pager, next,sizes"
								:total="stockOutParams.total"
								@size-change="stockOutHandleSizeChange"
								@current-change="stockOutHandleCurrentChange"
							>
								<span style="font-weight: 500; margin-right: 15px">共 {{ stockOutParams.total }} 条 </span>
								<button type="button" class="btn-prev" @click="stockOutFirstPage">
									<span>首页</span>
								</button>
							</el-pagination>
						</div>
					</el-tab-pane>
					<el-tab-pane label="入库单" name="third">
						<el-table
							border
							:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
							:row-style="{ backgroundColor: '#F3F3E5' }"
							:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
							:data="stockInList"
							v-loading="stockInParams.loading"
							style="width: 100%"
							max-height="300"
						>
							<el-table-column show-overflow-tooltip prop="orderNo" label="入库单号" align="center" min-width="150" />
							<el-table-column show-overflow-tooltip prop="orderStates" label="工单状态" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" align="center" min-width="120" />
							<el-table-column show-overflow-tooltip prop="manufacturerName" label="厂商" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="brand" label="品牌" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="abrasion" label="设备属性" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="region" label="战区" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="deptName" label="营业部" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="warehouseName" label="仓库名" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="warehouseAddress" label="仓库地址" align="center" min-width="100" />
							<el-table-column show-overflow-tooltip prop="createAt" label="入库时间" align="center" min-width="200" />
						</el-table>
						<div v-if="stockInList.length > 0" class="pagination-container">
							<el-pagination
								v-model:current-page="stockInParams.pageNum"
								background
								:page-sizes="[10, 20, 30, 40]"
								prev-text="上一页"
								next-text="下一页"
								:page-size="stockInParams.pageSize"
								layout="slot, prev, pager, next,sizes"
								:total="stockInParams.total"
								@size-change="stockInHandleSizeChange"
								@current-change="stockInHandleCurrentChange"
							>
								<span style="font-weight: 500; margin-right: 15px">共 {{ stockInParams.total }} 条 </span>
								<button type="button" class="btn-prev" @click="stockInFirstPage">
									<span>首页</span>
								</button>
							</el-pagination>
						</div>
					</el-tab-pane>
				</el-tabs>
			</el-card>
			<!-- <el-card class="box-card">
                <template #header>
                    <el-row class="row-box">
                        <el-col class="col-box" :span="24">
                            <span class="title-top">审批历史</span>
                        </el-col>
                        
                    </el-row>
                </template>
                <el-steps :active="approvalHistoryActive" align-center>
					<el-step :title="item.status" v-for="(item,index) in approvalHistoryList" :key="index" :icon="SuccessFilled">
                        <template v-slot:description>
                            <div>
                                {{  item.approveUserName }}
                            </div>
                            <div>
                                {{  item.time }} 
                            </div>
                        </template>
                    </el-step>
				</el-steps>
            </el-card> -->
			<el-card class="box-card">
				<template #header>
					<el-row class="row-box">
						<el-col class="col-box" :span="24">
							<span class="title-top">PDF存档</span>
						</el-col>
					</el-row>
				</template>
				<el-row class="row-box">
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
						:data="tableDataPdf"
						style="width: 100%"
					>
						<el-table-column show-overflow-tooltip prop="pdfName" label="附件名称" align="center" min-width="100" />
						<el-table-column show-overflow-tooltip label="附件大小" align="center" min-width="100">
							<template #default="scope">
								<div v-if="scope.row.pdfSize">{{ scope.row.pdfSize }}kb</div>
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="附件URL" align="center" min-width="200">
							<template #default="scope">
								<el-link class="el-link-style" :href="scope.row.pdfUrl" target="_blank" :underline="false">{{ scope.row.pdfUrl }}</el-link>
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="pdfCreateTime" label="创建时间" align="center" min-width="200" />
					</el-table>
				</el-row>
			</el-card>
		</el-space>
		<el-dialog
			v-model="showEdit"
			title="修改数量"
			width="500"
			@close="
				() => {
					showEdit = false;
					selectedData.num = 0;
				}
			"
		>
			<div class="text-center">
				<el-input-number v-model="selectedData.num" :min="0" :max="10000" />
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button
						@click="
							() => {
								showEdit = false;
								selectedData.num = 1;
							}
						"
						>取消
					</el-button>
					<el-button type="primary" @click="saveNumber"> 保存 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>
<script lang="ts" setup>
import { useRoute } from 'vue-router';
import {
	allocationRequestsRequestDetail,
	allocationRequestsAllocationDeviceDetail,
	getAllocationStockIn,
	getAllocationStockOut,
	requestsApprovalHistory,
	requestsAllocationDeliveryOrder,
	editCannibalizeOrderNumberApi,
} from '/@/api/cannibalize';

interface tableDataPdfInterface {
	pdfCreateTime: number | string | null;
	pdfName: number | string | null;
	pdfSize: number | string | null;
	pdfUrl: number | string | null;
}

interface approvalHistoryListInterface {
	status: number | string | null;
	approveUserName: number | string | null;
	time: number | string | null;
}

const route = useRoute();
const detailId = ref();
const processId = ref();
const showEdit = ref<boolean>(false);
const detailData = ref({
	allocationNo: null,
	documentStatus: null,
	exportRegion: null,
	exportDepartment: null,
	exportWarehouse: null,
	exportPartitionName: null,
	importRegion: null,
	importDepartment: null,
	importWarehouse: null,
	importPartitionName: null,
	applicationsNum: null,
	reason: null,
	createAt: null,
	createBy: null,
});
const detailList = ref([]);
const workOrderList = ref([]);
const stockInList = ref([]);
const stockOutList = ref([]);
const selectedData = ref<any>({ id: 0, num: 1 });
const detailListParams = ref({
	pageNum: 1,
	pageSize: 10,
	total: null,
	loading: false,
});
const stockInParams = ref({
	pageNum: 1,
	pageSize: 10,
	total: null,
	loading: false,
});
const stockOutParams = ref({
	pageNum: 1,
	pageSize: 10,
	total: null,
	loading: false,
});
const workOrderListParams = ref({
	loading: false,
});
const activeName = ref('first');
const tableDataPdf = ref<tableDataPdfInterface[]>([]);
const approvalHistoryActive = ref();
const approvalHistoryList = ref<approvalHistoryListInterface[]>([]);
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
});

const saveNumber = async () => {
	// if (!selectedData.value.num) selectedData.value.num = 1;
	await editCannibalizeOrderNumberApi({ id: selectedData.value.id, num: selectedData.value.num });
	selectedData.value = {
		id: 0,
		num: 1,
	};
	showEdit.value = false;
	getRequestsAllocationDeliveryOrder();
};

const getAllocationRequestsRequestDetail = async () => {
	tableDataPdf.value = [];
	const params = {
		id: detailId.value,
	};
	const data = await allocationRequestsRequestDetail(params);
	if (data.success === true) {
		detailData.value = data.data;
		if (data.data.pdfCreateTime !== null) {
			tableDataPdf.value.push({
				pdfCreateTime: data.data.pdfCreateTime,
				pdfName: data.data.pdfName,
				pdfSize: data.data.pdfSize,
				pdfUrl: data.data.pdfUrl,
			});
		} else {
			tableDataPdf.value = [];
		}
	} else {
		detailData.value = {
			allocationNo: null,
			documentStatus: null,
			exportRegion: null,
			exportDepartment: null,
			exportWarehouse: null,
			exportPartitionName: null,
			importRegion: null,
			importDepartment: null,
			importWarehouse: null,
			importPartitionName: null,
			applicationsNum: null,
			reason: null,
			createAt: null,
			createBy: null,
		};
		tableDataPdf.value = [];
	}
};

const getAllocationRequestsAllocationDeviceDetail = async () => {
	detailListParams.value.loading = true;
	const params = {
		id: detailId.value,
		pageNum: detailListParams.value.pageNum,
		pageSize: detailListParams.value.pageSize,
	};
	const data = await allocationRequestsAllocationDeviceDetail(params);
	if (data.success === true) {
		detailList.value = data.data.rows;
		detailListParams.value.total = data.data.total;
		detailListParams.value.loading = false;
	} else {
		detailList.value = [];
		detailListParams.value.loading = false;
	}
};
const getAllocationStockIns = async () => {
	stockInParams.value.loading = true;
	const params = {
		id: detailId.value,
		pageNum: stockInParams.value.pageNum,
		pageSize: stockInParams.value.pageSize,
	};
	const data = await getAllocationStockIn(params);
	if (data.success === true) {
		stockInList.value = data.data.rows;
		stockInParams.value.total = data.data.total;
		stockInParams.value.loading = false;
	} else {
		detailList.value = [];
		stockInParams.value.loading = false;
	}
};
const getAllocationStockOuts = async () => {
	stockOutParams.value.loading = true;
	const params = {
		id: detailId.value,
		pageNum: stockOutParams.value.pageNum,
		pageSize: stockOutParams.value.pageSize,
	};
	const data = await getAllocationStockOut(params);
	if (data.success === true) {
		stockOutList.value = data.data.rows;
		stockOutParams.value.total = data.data.total;
		stockOutParams.value.loading = false;
	} else {
		detailList.value = [];
		stockOutParams.value.loading = false;
	}
};
const getRequestsAllocationDeliveryOrder = async () => {
	workOrderListParams.value.loading = true;
	const params = {
		id: detailId.value,
	};
	const data = await requestsAllocationDeliveryOrder(params);
	if (data.success === true) {
		workOrderList.value = data.data;
		workOrderListParams.value.loading = false;
	} else {
		workOrderList.value = [];
		workOrderListParams.value.loading = false;
	}
};
// getAllocationStockOut
const handleClick = () => {};
const detailFetchIndex = (index: number) => {
	const pageNum = detailListParams.value.pageNum;
	const pageSize = detailListParams.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const detailHandleCurrentChange = (val: any) => {
	detailListParams.value.pageNum = val;
	getAllocationRequestsAllocationDeviceDetail();
};
const detailHandleSizeChange = (val: any) => {
	detailListParams.value.pageSize = val;
	getAllocationRequestsAllocationDeviceDetail();
};
const detailFirstPage = () => {
	detailListParams.value.pageNum = 1;
	getAllocationRequestsAllocationDeviceDetail();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
};
const stockInHandleSizeChange = (val: any) => {
	stockInParams.value.pageSize = val;
	getAllocationStockIns();
};
const stockInHandleCurrentChange = (val: any) => {
	stockInParams.value.pageNum = val;
	getAllocationStockIns();
};
const stockInFirstPage = () => {
	stockInParams.value.pageNum = 1;
	getAllocationStockIns();
};
const stockOutHandleSizeChange = (val: any) => {
	stockOutParams.value.pageSize = val;
	getAllocationStockOuts();
};
const stockOutHandleCurrentChange = (val: any) => {
	stockOutParams.value.pageNum = val;
	getAllocationStockOuts();
};
const stockOutFirstPage = () => {
	stockOutParams.value.pageNum = 1;
	getAllocationStockOuts();
};
const getRequestsApprovalHistory = async () => {
	approvalHistoryActive.value = 0;
	const params = {
		processId: processId.value,
	};
	const data = await requestsApprovalHistory(params);
	approvalHistoryList.value = data.data;
	approvalHistoryList.value = approvalHistoryList.value.map((item) => {
		if (item.step === 1) {
			if (item.status === -1) {
				item.status = '已取消';
			} else if (item.status === 0) {
				item.status = '待审批';
			} else if (item.status === 1) {
				item.status = '审批中';
			} else if (item.status === 2) {
				approvalHistoryActive.value = 1;
				item.status = '发起申请';
			} else if (item.status === 3) {
				item.status = '未通过';
			}
		} else if (item.step === 2) {
			if (item.status === -1) {
				item.status = '已取消';
			} else if (item.status === 0) {
				item.status = '待审批';
			} else if (item.status === 1) {
				item.status = '审批中';
			} else if (item.status === 2) {
				approvalHistoryActive.value = 2;
				item.status = '已通过';
			} else if (item.status === 3) {
				item.status = '未通过';
			}
		} else if (item.step === 3) {
			if (item.status === -1) {
				item.status = '已取消';
			} else if (item.status === 0) {
				item.status = '待审批';
			} else if (item.status === 1) {
				item.status = '审批中';
			} else if (item.status === 2) {
				approvalHistoryActive.value = 3;
				item.status = '已通过';
			} else if (item.status === 3) {
				item.status = '未通过';
			}
		}
		return item;
	});
};
onMounted(() => {
	detailId.value = route.query.id;
	processId.value = route.query.processId;
	getAllocationRequestsRequestDetail();
	getAllocationRequestsAllocationDeviceDetail();
	getAllocationStockIns();
	getAllocationStockOuts();
	getRequestsApprovalHistory();
	getRequestsAllocationDeliveryOrder();
});
</script>
<style lang="scss" scoped>
.el-link-style {
	color: #0091ff !important;
	text-align: left !important;
}
:deep(.el-space__item) {
	width: 100% !important;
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
:deep(.el-tabs--card > .el-tabs__header .el-tabs__nav) {
	background: #ebebeb !important;

	border: none !important;
}
:deep(.el-tabs--card > .el-tabs__header .el-tabs__item) {
	border-bottom: none !important;
}
:deep(.el-tabs__item.is-active) {
	color: #ffffff !important;
	background: var(--el-color-primary) !important;
}
:deep(.box-card-footer .el-card__body) {
	padding-left: 0 !important;
	padding-top: 0 !important;
}
.container {
	padding: 15px;
	.spance-box {
		width: 100%;
		.row-box {
			margin: 5px 0;
			.col-box {
				display: flex;
				align-items: center;
				align-content: center;
				.title-top {
					font-size: 24px;
					font-weight: 600;
				}
				.title {
					display: inline-block;
					// width: 100px;
					color: #9b9b9b;
				}
				.value {
					// width:calc(100% - 100px);
					flex: 1;
				}
			}
		}
	}
}
.applications-num-box {
	padding-right: 100px;
	text-align: right;
	.title {
		color: #9f9f9f;
	}
	.num {
		font-weight: 600;
		color: #333333;
		line-height: 56px;
		font-size: 40px;
		color: #333333;
	}
}
.tab-pane-box {
	display: flex;
	justify-content: center;
}
.table-box {
	border: 0.5px solid #cecece;
	tr td {
		text-align: center;
		height: 57px;
	}

	tr td:nth-child(odd) {
		background: #fff7f0;
		width: 140px;
		border: 0.5px solid #cecece;
	}
	tr td:nth-child(even) {
		width: 300px;
		border: 0.5px solid #cecece;
	}
}
.pagination-container {
	display: flex;
	justify-content: center;
	margin-top: 10px;
}
.box-card-footer {
}
</style>
