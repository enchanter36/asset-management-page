<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">借用单</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item v-if="organization1Show" label="选择营销中心">
							<el-select v-model="organization1" clearable placeholder="选择营销中心" filterable @change="organization1Change">
								<el-option v-for="item in organization1Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization2Show" label="选择战区">
							<el-select v-model="organization2" clearable placeholder="选择战区" filterable @change="organization2Change">
								<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization3Show" label="选择大区">
							<el-select v-model="organization3" clearable placeholder="选择大区" filterable @change="organization3Change">
								<el-option v-for="item in organization3Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization4Show" label="选择营业部">
							<el-select v-model="organization4" clearable placeholder="选择营业部" filterable @change="organization4Change">
								<el-option v-for="item in organization4Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization5Show" label="选择营业所">
							<el-select v-model="organization5" clearable placeholder="选择营业所" filterable @change="organization5Change">
								<el-option v-for="item in organization5Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="出库方仓库编号">
							<el-input v-model="listQuery.fromWarehouseCode" :suffix-icon="Search" class="w100" placeholder="出库方仓库编号" />
						</el-form-item>
						<el-form-item label="出库方仓库名称">
							<el-input v-model="listQuery.fromWarehouseName" :suffix-icon="Search" class="w100" placeholder="出库方仓库名称" />
						</el-form-item>
						<el-form-item label="出库方仓库类型">
							<el-select v-model="listQuery.fromWarehouseType" clearable placeholder="出库方仓库类型">
								<el-option v-for="item in fromWarehouseTypeOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="出库方仓库归属">
							<el-select v-model="listQuery.fromWarehouseBelongTo" clearable placeholder="出库方仓库归属">
								<el-option v-for="item in fromWarehouseBelongToOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="入库方仓库编号">
							<el-input v-model="listQuery.toWarehouseCode" :suffix-icon="Search" class="w100" placeholder="入库方仓库编号" />
						</el-form-item>
						<el-form-item label="入库方仓库名称">
							<el-input v-model="listQuery.toWarehouseName" :suffix-icon="Search" class="w100" placeholder="入库方仓库名称" />
						</el-form-item>
						<el-form-item label="入库方行政区划">
							<el-cascader
								style="width: 100%"
								:props="props"
								ref="ssqcascader"
								:options="ssqOptions"
								:show-all-levels="true"
								filterable
								v-model="areaCodes"
								@change="areaCodesChange"
								clearable
							/>
						</el-form-item>
						<el-form-item label="借用申请单号">
							<el-input v-model="listQuery.applyNumber" :suffix-icon="Search" class="w100" placeholder="借用申请单号" />
						</el-form-item>
						<el-form-item label="借用单号">
							<el-input v-model="listQuery.serialNumber" :suffix-icon="Search" class="w100" placeholder="借用单号" />
						</el-form-item>
						<el-form-item label="单据状态">
							<el-select v-model="listQuery.statusList" clearable placeholder="单据状态" multiple collapse-tags>
								<el-option v-for="item in adverDocumentStatusEnum.enumShebeijieyongDanOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="是否逾期">
							<el-select v-model="listQuery.isOverdue" clearable placeholder="是否逾期">
								<el-option v-for="item in isOverdueOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						
						

						<el-form-item label="需完工时间">
							<el-date-picker
								v-model="ApplyTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
						</el-form-item>
						<el-form-item label="实际完工时间">
							<el-date-picker
								v-model="FinishTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
						</el-form-item>
						<el-form-item label="结算状态">
							
							<el-select v-if="listQuery.fromWarehouseType == 'E站B'" v-model="settlementStatusList" clearable placeholder="结算状态">
								<el-option v-for="item in settlementStatusListOptionListEZhanB" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
							<el-select v-else v-model="settlementStatusList" clearable placeholder="结算状态">
								<el-option v-for="item in settlementStatusListOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="结算单号">
							<el-input v-model="listQuery.settlementNo" :suffix-icon="Search" class="w100" placeholder="结算单号" />
						</el-form-item>
						<el-form-item label="结算中心">
							<el-select v-model="listQuery.settlementCenterId" clearable placeholder="结算中心">
								<el-option v-for="item in settlementCenterIdOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
            <el-form-item label="E站主账号">
              <el-select-v2
                  filterable
                  v-model="listQuery.wmId"
                  clearable
                  class="w100"
                  :options="options"
                  :remote-method="getOptions"
                  :loading="v2loading"
                  placeholder="请输入电话或姓名"
                  remote
              >
              </el-select-v2>
            </el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="clickSearch()">查询</el-button>
						<el-button type="info" @click="clickResetButton()">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</div>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				style="width: 100%"
				:header-cell-class-name="tableHeaderClassName"
				max-height="75vh"
			>
				<el-table-column show-overflow-tooltip fixed type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="serialNumber" label="借用单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.serialNumber == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.serialNumber }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="status" label="单据状态" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.status == undefined" style="width: 20%; margin-left: 40%" />
						{{ adverDocumentStatusEnum.shebeijieyongDanStatus[scope.row.status] }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="borrowNum" label="设备数量(台)" min-width="170" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.borrowNum == undefined" style="width: 20%; margin-left: 40%" />
						<span class="blue-link" @click="getdeviceBorrowApplyFetchOrderDetailByOrderId(scope.row)">{{ scope.row.borrowNum }}</span>
						
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="fromWarehouseCode" label="出库方仓库编号" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.fromWarehouseCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="fromWarehouseName" label="出库方仓库名称" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.fromWarehouseName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="fromWarehouseDealerName" label="出库方仓库服务商" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseDealerName == undefined" style="width: 20%; margin-left: 40%" />
						<!-- <span @click="handleClick(scope.row.newPutInSn)" class="blue-link"> {{ scope.row.fromWarehouseDealerName }}</span> -->
                        {{ scope.row.fromWarehouseDealerName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deliveryUserName" label="出库方配送员" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deliveryUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deliveryUserName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deliveryUserMobile" label="出库方配送员电话" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deliveryUserMobile == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deliveryUserMobile }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseCode" label="入库方仓库编号" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseName" label="入库方仓库名称" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseName == undefined" style="width: 20%; margin-left: 40%" />
						<!-- <span @click="handleClick(scope.row.toWarehouseName)" class="blue-link"> {{ scope.row.toWarehouseName }}</span> -->
						 <span v-else>{{ scope.row.toWarehouseName }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseProvince" label="入库方省" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseProvince == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseProvince}}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseCity" label="入库方市" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseCity == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseCity }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseCounty" label="入库方区县" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseCounty == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseCounty }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseAddress" label="入库方地址" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseAddress == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseAddress }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseUserName" label="入库方联系人" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseUserName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="toWarehouseUserMobile" label="入库方联系人电话" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.toWarehouseUserMobile == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.toWarehouseUserMobile }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createAt }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="needCompleteTime" label="需完工时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.needCompleteTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.needCompleteTime }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="completeTime" label="实际完工时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.completeTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.completeTime }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.regionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="officeName" label="营业所" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.officeName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="fromWarehouseBelongTo" label="出库方仓库归属" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseBelongTo == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.fromWarehouseBelongTo }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="fromWarehouseType" label="出库方仓库类型" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.fromWarehouseType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.fromWarehouseType }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="deliveryFee" label="配送费" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deliveryFee == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deliveryFee }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="overdueFee" label="逾期罚款" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.overdueFee == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.overdueFee }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="isRemission" label="是否免罚" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.isRemission == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.isRemission == 0 ? '否' : scope.row.isRemission == 1 ? '是' : '' }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="remissionFee" label="免罚金额" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.remissionFee == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.remissionFee }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="remissionReason" label="免罚原因" min-width="220" align="center" >
					<template #default="scope">
						<el-divider v-if="scope.row.remissionReason == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.remissionReason }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="remissionConfirmUserName" label="免罚确认人" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.remissionConfirmUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.remissionConfirmUserName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="remissionTime" label="免罚确认时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.remissionTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.remissionTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementCenterName" label="结算中心" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementCenterName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementCenterName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="settlementStatus" label="结算状态" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementStatus == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementStatus == 0 ? '未开始' :  scope.row.settlementStatus == 1 ? '待结算' :  scope.row.settlementStatus == 2 ? '结算中' :  scope.row.settlementStatus == 3 ? '已结算' :  scope.row.settlementStatus == 4 ? '无需结算' : '' }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="settlementFee" label="结算金额" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementFee == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementFee }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="settlementNo" label="结算单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementNo == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementNo }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="applyNumber" label="设备借用申请单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyNumber == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyNumber }}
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
			:query="listQuery"
			:exportFuc="deviceBorrowApplyExportOrder"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="dialogVisible" title="借用单设备明细"  width="70%">
			<div class="mb-3">单号：{{ clickRow.serialNumber }}</div>	
			<div class="table-box"> 
				<el-table  
					border 
					:data="assetCodeTableData" 
					:cell-style="{ borderBottomColor: '#E1E1D8'}" 	
					:row-style="{ backgroundColor: '#F3F3E5' }" 
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: '400', color: '#333333' }"
					style="width: 100%">
					<el-table-column prop="brand" label="品牌"  align="center" width="100"/>
					<el-table-column prop="specification" label="规格型号"  align="center" width="140" />
					<el-table-column show-overflow-tooltip  prop="name" label="数量(台)" align="center" width="100">
						<template #default="scope">
							<el-divider v-if="scope.row.countNum == undefined" style="width: 20%; margin-left: 40%" />
							<span v-else>{{ scope.row.countNum }}</span>
						</template>
					</el-table-column>
					<el-table-column prop="assetCode" label="设备条码" align="left">
						<template #default="scope">
							<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />
							<span v-else>{{ scope.row.assetCode }}</span>
						</template>
					</el-table-column>
				</el-table>
				</div>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="借用单">
import { configControllerGetSubdivision, listEchoSettlementCenterList } from '../../api/assetList';
import {getBelongToDic, getProvinceCityAreaTree, getWarehouseAdminList} from '/@/api/WareHouse';
import { deviceBorrowApplyFetchOrderPageList, deviceBorrowApplyExportOrder, deviceBorrowApplyFetchOrderDetailByOrderId } from '../../api/distributorManagement';
import { dayjs, ElCascader, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted, DefineComponent } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
import AdverDocumentStatusEnum from '/@/dictionaries/AdverDocumentStatusEnum';
const ssqcascader = ref<InstanceType<DefineComponent<typeof ElCascader>> | null>(null);
//字典
const adverDocumentStatusEnum = AdverDocumentStatusEnum;
interface options {
	value: number | string | null;
	label: number | string | null;
	level?: number | string | null;
}
const dialogVisible = ref(false)
const badges = computed(() => {
	let count = 0;
	if (organization1Show.value && organization1.value) count++;
	if (organization2Show.value && organization2.value) count++;
	if (organization3Show.value && organization3.value) count++;
	if (organization4Show.value && organization4.value) count++;
	if (organization5Show.value && organization5.value) count++;

	if (listQuery.value.fromWarehouseName) count++;
	if (listQuery.value.fromWarehouseCode) count++;

	if (listQuery.value.fromWarehouseType) count++;
	if (listQuery.value.fromWarehouseBelongTo) count++;
	if (listQuery.value.toWarehouseName) count++;
	if (listQuery.value.toWarehouseCode) count++;
	if (listQuery.value.settlementCenterId) count++;
	if (listQuery.value.settlementNo) count++;
	if (settlementStatusList.value) count++;
	if (listQuery.value.isOverdue) count++;
	if (listQuery.value.statusList.length > 0) count++;
	if (listQuery.value.applyNumber) count++;
	if (listQuery.value.serialNumber) count++;
	if (areaCodes.value) count++;
	
	if (FinishTime.value) count++;
	if (ApplyTime.value) count++;
	return count ? count : '';
});

const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);
const editRowIndex = ref();
const editStatus = ref(false);

const organization1Show = ref(false);
const organization2Show = ref(false);
const organization3Show = ref(false);
const organization4Show = ref(false);
const organization5Show = ref(false);
const organization1 = ref();
const organization2 = ref();
const organization3 = ref();
const organization4 = ref();
const organization5 = ref();
const deptLevel1 = ref();
const deptLevel2 = ref();
const deptLevel3 = ref();
const deptLevel4 = ref();
const deptLevel5 = ref();
const organization1Name = ref<number | string | null>('');
const organization2Name = ref<number | string | null>('');
const organization3Name = ref<number | string | null>('');
const organization4Name = ref<number | string | null>('');
const organization5Name = ref<number | string | null>('');
const organization1Options = ref<options[]>([]);
const organization2Options = ref<options[]>([]);
const organization3Options = ref<options[]>([]);
const organization4Options = ref<options[]>([]);
const organization5Options = ref<options[]>([]);
const props = {
	emitPath: true,
	checkStrictly: true,
	label: 'name',
	value: 'code',
};
const ssqOptions = ref([])
const areaCodes = ref()


let deptId = userInfo.deptId;
const ApplyTime = ref(null); // 需完工时间
const FinishTime = ref(null); // 实际完工时间
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
// const fromWarehouseType = ref() // 出库方仓库类型
const fromWarehouseTypeOptionList = ref<options[]>([
	{
		label: 'E站A',
		value: 'E站A'
	},
	{
		label: 'E站B',
		value: 'E站B'
	}
]);
const isOverdueOptionList = ref<options[]>([
	{
		label: '否',
		value: '0'
	},
	{
		label: '是',
		value: '1'
	}
]);
const settlementStatusListOptionList = ref<options[]>([
	{   
		label: '未开始',
		value: '0'
	},
	{
		label: '待结算',
		value: '1'
	},
	{
		label: '结算中',
		value: '2'
	},
	{
		label: '已结算',
		value: '3'
	},
	{
		label: '无需结算',
		value: '4'
	}
])
const settlementStatusListOptionListEZhanB = ref<options[]>([
	{   
		label: '未开始',
		value: '0'
	},
	{
		label: '待结算',
		value: '1'
	},
	{
		label: '结算中',
		value: '2'
	},
	{
		label: '已结算',
		value: '3'
	}
	
])
const fromWarehouseBelongToOptionList = ref<options[]>([

]);
const settlementCenterIdOptions = ref<options[]>([])


const settlementStatusList = ref(null)
const showExport = ref<boolean>(false);
const tableData = ref([]);
const assetCodeTableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	deptId: deptId,
	level: deptLevel,
	fromWarehouseType: '',
	fromWarehouseBelongTo: '',
	toWarehouseName: '',
	toWarehouseCode: '',
	fromWarehouseName: '',
	fromWarehouseCode: '',
	toWarehouseProvince: null,
	toWarehouseCity: null,
	toWarehouseCounty:  null,
	settlementCenterId: '',
	settlementNo: '',
	settlementStatusList: settlementStatusList.value ? [settlementStatusList.value] : [],
	isOverdue: null,
	statusList: [],
	applyNumber: '',
	serialNumber: '',
  wmId:'',
	completeTimeStart:'',
	completeTimeEnd:'',
	needCompleteTimeStart:'',
	needCompleteTimeEnd:'',
});
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};

const getinfo = () => {
	if (deptLevel === 1 || deptLevel === 2) {
		organization2Show.value = true;
		organization1.value = userInfo.deptId;
		getSubdivision('战区');
	} else if (deptLevel === 3) {
		organization3Show.value = true;
		organization2.value = userInfo.deptId;
		getSubdivision('大区');
	} else if (deptLevel === 4) {
		organization4Show.value = true;
		organization3.value = userInfo.deptId;
		getSubdivision('营业部');
	} else if (deptLevel === 5) {
		organization5Show.value = true;
		organization4.value = userInfo.deptId;
		getSubdivision('营业所');
	}
};
const getSubdivision = async (name: any) => {
	const params = {
		id: listQuery.value.deptId,
	};
	const data = await configControllerGetSubdivision(params);
	if (name === '营销中心') {
		organization1Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			(res.label = res.deptName), (res.level = res.level);
			return res;
		});
	} else if (name === '战区') {
		organization2Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	} else if (name === '大区') {
		organization3Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	} else if (name === '营业部') {
		organization4Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	} else if (name === '营业所') {
		organization5Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	}
};
const organization1Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization2Show.value = true;
		getSubdivision('战区');
		deptLevel1.value = organization1Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization1Options.value.filter((item: any) => item.value === e)[0].level;
		organization1Name.value = organization1Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.level = deptLevel;
		deptLevel1.value = '';
		organization2Show.value = false;
		organization1Name.value = '';
	}
	deptLevel2.value = '';
	deptLevel3.value = '';
	deptLevel4.value = '';
	deptLevel5.value = '';
	organization2.value = '';
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization2Name.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization3Show.value = false;
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization2Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization3Show.value = true;
		getSubdivision('大区');
		deptLevel2.value = organization2Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization2Options.value.filter((item: any) => item.value === e)[0].level;
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.level = deptLevel;
		organization3Show.value = false;
		organization2Name.value = '';
		deptLevel2.value = '';
	}
	deptLevel3.value = '';
	deptLevel4.value = '';
	deptLevel5.value = '';
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization3Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization4Show.value = true;
		getSubdivision('营业部');
		deptLevel3.value = organization3Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization3Options.value.filter((item: any) => item.value === e)[0].level;
		organization3Name.value = organization3Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization2.value;
		listQuery.value.level = deptLevel2.value;
		organization4Show.value = false;
		organization3Name.value = '';
		deptLevel3.value = '';
	}
	deptLevel4.value = '';
	deptLevel5.value = '';
	organization4.value = '';
	organization5.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization5Show.value = false;
};
const organization4Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization5Show.value = true;
		getSubdivision('营业所');
		deptLevel4.value = organization4Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization4Options.value.filter((item: any) => item.value === e)[0].level;
		organization4Name.value = organization4Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization3.value;
		listQuery.value.level = deptLevel3.value;
		organization5Show.value = false;
		organization4Name.value = '';
		deptLevel4.value = '';
	}
	deptLevel5.value = '';
	organization5.value = '';
	organization5Name.value = '';
};
const organization5Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		deptLevel5.value = organization5Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization5Options.value.filter((item: any) => item.value === e)[0].level;
		organization5Name.value = organization5Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization4.value;
		listQuery.value.level = deptLevel4.value;
		organization5Name.value = '';
		deptLevel5.value = '';
		// organization2Show.value = false
		// organization3Show.value = false
		// organization4Show.value = false
		// organization5Show.value = false
	}
};
const getRelocationApplyFetchDetailList = async () => {
	loading.value = true;
	console.log('ssssssssssssssssss', listQuery.value);
	const data = await deviceBorrowApplyFetchOrderPageList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;

		listQuery.value.completeTimeStart = FinishTime.value ? FinishTime.value[0] : '';
		listQuery.value.completeTimeEnd = FinishTime.value ? FinishTime.value[1] : '';
		listQuery.value.needCompleteTimeStart = ApplyTime.value ? ApplyTime.value[0] : '';
		listQuery.value.needCompleteTimeEnd = ApplyTime.value ? ApplyTime.value[1] : '';
		listQuery.value.settlementStatusList = settlementStatusList.value ? [settlementStatusList.value] : [],
		getRelocationApplyFetchDetailList();
	}
	drawerShow.value = false;
};
const clickResetButton = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		if (deptLevel === 1) {
			organization1.value = '';
			organization2.value = '';
			organization3.value = '';
			organization4.value = '';
			organization5.value = '';
			organization1Name.value = '';
			organization2Name.value = '';
			organization3Name.value = '';
			organization4Name.value = '';
			organization5Name.value = '';
			organization1Show.value = true;
			organization2Show.value = false;
			organization3Show.value = false;
			organization4Show.value = false;
			organization5Show.value = false;
		} else if (deptLevel === 2) {
			organization1.value = userInfo.deptId;
			organization2.value = '';
			organization3.value = '';
			organization4.value = '';
			organization5.value = '';
			organization2Name.value = '';
			organization3Name.value = '';
			organization4Name.value = '';
			organization5Name.value = '';
			organization1Show.value = false;
			organization2Show.value = true;
			organization3Show.value = false;
			organization4Show.value = false;
			organization5Show.value = false;
		} else if (deptLevel === 3) {
			organization2.value = userInfo.deptId;
			organization3.value = '';
			organization4.value = '';
			organization5.value = '';
			organization3Name.value = '';
			organization4Name.value = '';
			organization5Name.value = '';
			organization1Show.value = false;
			organization2Show.value = false;
			organization3Show.value = true;
			organization4Show.value = false;
			organization5Show.value = false;
		} else if (deptLevel === 4) {
			organization3.value = userInfo.deptId;
			organization4.value = '';
			organization5.value = '';
			organization4Name.value = '';
			organization5Name.value = '';
			organization1Show.value = false;
			organization2Show.value = false;
			organization3Show.value = false;
			organization4Show.value = true;
			organization5Show.value = false;
		} else if (deptLevel === 5) {
			organization4.value = userInfo.deptId;
			organization5.value = '';
			organization5Name.value = '';
			organization1Show.value = false;
			organization2Show.value = false;
			organization3Show.value = false;
			organization4Show.value = false;
			organization5Show.value = true;
		}
		listQuery.value.deptId = userInfo.deptId;
		listQuery.value.level = deptLevel;
		listQuery.value.fromWarehouseType = '';
		listQuery.value.fromWarehouseBelongTo = '';
		listQuery.value.toWarehouseName = '';
		listQuery.value.toWarehouseCode = '';
		listQuery.value.fromWarehouseName = '';
		listQuery.value.fromWarehouseCode = '';
		listQuery.value.toWarehouseProvince = null;
		listQuery.value.toWarehouseCity = null;
		listQuery.value.toWarehouseCounty = null;
		listQuery.value.settlementCenterId = '';

		listQuery.value.settlementNo = '';
		listQuery.value.isOverdue =  null;
		listQuery.value.statusList = [];
		listQuery.value.applyNumber = '';
		listQuery.value.serialNumber = '';
		listQuery.value.completeTimeStart = '';
		listQuery.value.completeTimeEnd = '';
		listQuery.value.needCompleteTimeStart = '';
		listQuery.value.needCompleteTimeEnd = '';
		listQuery.value.wmId = '';
		settlementStatusList.value = null
		listQuery.value.settlementStatusList = settlementStatusList.value ? [settlementStatusList.value] : [],
		ApplyTime.value = null
		FinishTime.value = null
		areaCodes.value =  null
		clickSearch();
	}
};
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
const getBelongToDics = () => {
	getBelongToDic().then((res) => {
		if (res.data) {
			fromWarehouseBelongToOptionList.value = res.data.map((item: any) => {
				return {
					lable : item,
					value: item
				}
			});
		}
	});
}
const getPutInApplyOrderAreasTree = async () => {
	const data = await getProvinceCityAreaTree();
	ssqOptions.value = data.data;
};

const areaCodesChange = (e: any) => {
	console.log(filterTree(e[0]));
	if (e.length == 1) {
		listQuery.value.toWarehouseProvince = filterTree(e[0])
		listQuery.value.toWarehouseCity = null
		listQuery.value.toWarehouseCounty = null
	} else if (e.length == 2) {
		listQuery.value.toWarehouseProvince = filterTree(e[0])
		listQuery.value.toWarehouseCity = filterTree(e[1])
		listQuery.value.toWarehouseCounty = null
	} else if (e.length == 3) {
		listQuery.value.toWarehouseProvince = filterTree(e[0])
		listQuery.value.toWarehouseCity = filterTree(e[1])
		listQuery.value.toWarehouseCounty = filterTree(e[2])
	} else {
		listQuery.value.toWarehouseProvince = null
		listQuery.value.toWarehouseCity = null
		listQuery.value.toWarehouseCounty = null
	}
};
const filterTree = (code: any) => {
	let name = null;
	function recursion(arr: Array<any>) {
		arr.forEach((item) => {
			if (item.code == code) {
				name = item.name;
			}
			if (item.children.length > 0) {
				recursion(item.children);
			}
		});
	}
	recursion(ssqOptions.value);
	return name;
};
const getListEchoSettlementCenterList = async () => {
	const data = await listEchoSettlementCenterList()
	settlementCenterIdOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res.id,
			label: res.costCenterName,
		};
	});
}
const clickRow = ref<any>({})
const getdeviceBorrowApplyFetchOrderDetailByOrderId = (row:any) => {
	clickRow.value = row
	deviceBorrowApplyFetchOrderDetailByOrderId({orderId:row.id}).then(res => {
		assetCodeTableData.value = res.data
		dialogVisible.value = true
	})
}
onMounted(() => {
	getinfo();
	getRelocationApplyFetchDetailList();
	getBelongToDics()
	getPutInApplyOrderAreasTree()
	getListEchoSettlementCenterList()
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
		getRelocationApplyFetchDetailList();
	}
};
const handleCurrentChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = val;
		getRelocationApplyFetchDetailList();
	}
};
const firstPage = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		getRelocationApplyFetchDetailList();
	}
};

const clickExport = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		showExport.value = true;
	}
};

const isEditRowSave = () => {
	ElMessageBox.confirm('是否放弃当前正在编辑锁机列表?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			editRowIndex.value = -1;
			editStatus.value = false;
			listQuery.value.pageNum = 1;
			getRelocationApplyFetchDetailList();
		})
		.catch(() => {});
};
const exportModalName = () => {
	let name = '';
	name += 'AMS设备借用-借用单.xls';
	return name;
};
const router = useRouter();
const toDetail = (x: string) => {
	router.push({
		path: '/inventory/EquipmentManagementCenter/Details',
		query: {
			assetCode: x,
		},
	});
};
const handleClick = (val: any) => {
	router.push({
		path: '/Relocation/advertising',
		query: {
			serialNumber: val,
		},
		// state: { id: JSON.stringify(row) },
	});
};
const options=ref([])
const localOptions=ref([])
const v2loading=ref(false)
onMounted(()=>{
  getOptions(listQuery.value.wmId)
})
const getOptions=(searchKey:string|null)=>{
  console.log(23)
  v2loading.value = true
  getWarehouseAdminList(searchKey).then(res=>{
    if(res.success){
      options.value=res.data.map(i=>{
        return {label:i.name,value:i.id}
      })
      localOptions.value=[...options.value]
    }
    v2loading.value = false
  })
}
</script>
<style lang="scss" scoped>
:deep(.el-dialog__header.show-close) {
	border-bottom: 1px solid #dcdfe6;
}
:deep .table-box .el-table--fit {
    border: 1px solid #E1E1D8 !important;
}
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
:deep .bg-z {
    border: 1px solid #FFFFFF !important;
    padding-bottom: 10px;
}
.justify-content-space-between {
	display: flex;
	justify-content: space-between;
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
<style>
.table-header-dongxiao-class-rowIndex1 {
	background: #f9f9f9 !important;
}
.table-header-dongxiao-class-name0 {
	background: #eaf6ff !important;
}
.table-header-dongxiao-class-name1 {
	background: #eaf6ff !important;
}
.table-header-dongxiao-class-name2 {
	background: #f7dddd !important;
}
.table-header-dongxiao-class-name3 {
	background: #fcecd6 !important;
}
.table-header-dongxiao-class-name4 {
	background: #e9f2f5 !important;
}
.table-header-dongxiao-class-name5 {
	background: #e2efda !important;
}
.table-header-dongxiao-class-name6 {
	background: #eaeaea !important;
}
.table-header-dongxiao-class-name7 {
	background: #f7fffe !important;
}
.success-row {
	background: #fff7f7 !important;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
