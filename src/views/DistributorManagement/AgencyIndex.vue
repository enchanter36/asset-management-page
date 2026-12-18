<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">经销商</div>
			<div>
				<el-button v-if="[1, 14, 17].some((value) => userInfo.roleIds.includes(value))" class="m-1" @click="beforeShowDeposit">押金清算</el-button>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<!-- <el-form-item v-if="organization1Show" label="选择营销中心">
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
						</el-form-item> -->
						<el-form-item>
							<el-cascader
								:options="options"
								:props="props"
								:show-all-levels="false"
								v-model="orgId"
								filterable
								clearable
								ref="orgIdCascaderRef"
								@change="cascaderHandleChange"
								placeholder="请选择组织"
							/>
						</el-form-item>
						<el-form-item>
							<el-input v-model="listQuery.dealerAccount" :suffix-icon="Search" class="w100" placeholder="请输入经销商手机号" />
						</el-form-item>
						<el-form-item>
							<el-input v-model="listQuery.ncDealerName" :suffix-icon="Search" class="w100" placeholder="请输入经销商名称" />
						</el-form-item>
						<el-form-item>
							<el-input v-model="listQuery.ncDealerCode" :suffix-icon="Search" class="w100" placeholder="请输入NC编号" />
						</el-form-item>
						<el-form-item>
							<el-input v-model="listQuery.dealerType" :suffix-icon="Search" class="w100" placeholder="请输入经销商类型" />
						</el-form-item>
						<!-- <el-form-item>
							<el-select v-model="listQuery.checkType" clearable placeholder="请选择对账类型" filterable>
								<el-option label="总押金" :value="1" />
								<el-option label="占用押金" :value="2" />
								<el-option label="备用金" :value="3" />
							</el-select>
						</el-form-item> -->
						<!-- <el-form-item>
							<el-select v-model="listQuery.applyTypeList" clearable placeholder="请选择申请类型" multiple>
								<el-option label="备用金充值" :value="0" />
								<el-option label="设备借用" :value="1" />
								<el-option label="投放" :value="2" />
								<el-option label="退机" :value="3" />
								<el-option label="备用金提取" :value="4" />
								<el-option label="设备交接" :value="5" />
							</el-select>
						</el-form-item> -->
						<el-form-item>
							<el-select v-model="listQuery.dealerLevel" clearable placeholder="请选择等级" filterable>
								<el-option v-for="item in dealerLevelOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.costCenter" clearable placeholder="请选择结算中心" filterable>
								<el-option v-for="item in costCenterIdOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<!-- <el-input v-model="listQuery.deviceNum" step="1" min="0" max="999999" oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')" maxlength="6" :suffix-icon="Search" class="w100" placeholder="请输入冰箱台数" /> -->
							<el-input
								v-model="listQuery.deviceNumMin"
								placeholder="冰箱台数"
								style="width: 45%"
								step="1"
								min="0"
								max="999999"
								oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')"
								maxlength="6"
							/>
							<span style="display: inline-block; width: 10%">至</span>
							<el-input
								v-model="listQuery.deviceNumMax"
								style="width: 45%"
								placeholder="冰箱台数"
								step="1"
								min="0"
								max="999999"
								oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')"
								maxlength="6"
							/>
						</el-form-item>
						<el-form-item>
							<el-input
								v-model="listQuery.borrowDeviceNumTotalMin"
								placeholder="借用冰箱台数"
								style="width: 45%"
								step="1"
								min="0"
								max="999999"
								oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')"
								maxlength="6"
							/>
							<span style="display: inline-block; width: 10%">至</span>
							<el-input
								v-model="listQuery.borrowDeviceNumTotalMax"
								style="width: 45%"
								placeholder="借用冰箱台数"
								step="1"
								min="0"
								max="999999"
								oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')"
								maxlength="6"
							/>
							<!-- <el-input v-model="listQuery.borrowDeviceNumTotal" step="1" min="0" max="999999" oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')" maxlength="6" :suffix-icon="Search" class="w100" placeholder="请输入借用冰箱台数" /> -->
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.status" clearable placeholder="请选择合作状态" filterable>
								<el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.customerType" clearable placeholder="请选择客户类型" filterable>
								<el-option v-for="item in customerTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.authType" clearable placeholder="请选择授权类型" filterable>
								<el-option v-for="item in authTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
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
				<el-table-column show-overflow-tooltip fixed prop="dealerAccount" label="账号" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealerAccount == undefined" style="width: 20%; margin-left: 40%" />
						<span class="blue-link" @click="handleClick(scope.row)">{{ scope.row.dealerAccount }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="ncDealerCode" label="ERP编号" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.ncDealerCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.ncDealerCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="ncDealerName" label="名称" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.ncDealerName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.ncDealerName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="dealerType" label="经销商类型" min-width="180" align="center">
					<template #default="scope">
						<el-input
							v-if="editRowIndex == scope.$index"
							maxlength="50"
							v-model="editableRowData.dealerType"
							class="w100"
							placeholder="请输入经销商类型"
						/>
						<div v-else>
							<el-divider v-if="scope.row.dealerType == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.dealerType }}
						</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="level" label="等级" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.level == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.level }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="customerType" label="客户类型" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.customerType == undefined" style="width: 20%; margin-left: 40%" />
						<span v-else> {{ scope.row.customerType }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="totalDeposit" label="总押金" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.totalDeposit == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.totalDeposit }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="totalBalance" label="总押金（账余）" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.totalBalance == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.totalBalance }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="totalRebate" label="总押金（返利）" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.totalRebate == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.totalRebate }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="occupyDeposit" label="占用押金" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.occupyDeposit == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.occupyDeposit }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="occupyBalance" label="占用押金（账余）" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.occupyBalance == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.occupyBalance }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="occupyRebate" label="占用押金（返利）" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.occupyRebate == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.occupyRebate }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="imprest" label="备用金" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.imprest == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.imprest }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="balanceImprest" label="备用金(账余)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.balanceImprest == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.balanceImprest }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="rebateImprest" label="备用金(返利)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.rebateImprest == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.rebateImprest }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="clearAmount" label="清算金额" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.clearAmount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.clearAmount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="authType" label="授权类型" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.authType == undefined" style="width: 20%; margin-left: 40%" />
						<span> {{ scope.row.authType }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="borrowAuthNumThisYear" label="当前年度借用授权数量" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.borrowAuthNumThisYear == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.borrowAuthNumThisYear }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="borrowDeviceNumThisYear" label="当前年度已借用数量" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.borrowDeviceNumThisYear == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.borrowDeviceNumThisYear }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceNum" label="总数量(台)" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceNum == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deviceNum }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="borrowDeviceNumTotal" label="已借用(台)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.borrowDeviceNumTotal == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.borrowDeviceNumTotal }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="imprestTotal" label="备用金总额(元)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.imprestTotal == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.imprestTotal }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="officeName" label="营业所" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.officeName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.regionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementCenterName" label="结算中心" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.settlementCenterName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementCenterName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="borrowContractUrl" label="借用合同" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.borrowContractUrl == undefined" style="width: 20%; margin-left: 40%" />
						<span class="blue-link" @click="clickPreviewUrl(scope.row.borrowContractUrl ? scope.row.borrowContractUrl : '')">{{
							scope.row.borrowContractUrl ? scope.row.borrowContractUrl : ''
						}}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="statusName" label="状态" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.statusName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.statusName }}
					</template>
				</el-table-column>
				<el-table-column
					:fixed="'right'"
					v-if="[1, 14, 17].some((item) => userInfo.roleIds.includes(item)) ? true : false"
					show-overflow-tooltip
					prop="statusName"
					label="操作"
					min-width="180"
					align="center"
				>
					<template #default="scope">
						<el-button v-if="editRowIndex !== scope.$index" type="text" class="look-button" @click="handleEdit(scope.$index, scope.row)"
							>修改</el-button
						>
						<el-button v-if="editRowIndex === scope.$index" type="text" class="look-button" @click="handleSave()">确认</el-button>
						<el-button v-if="editRowIndex === scope.$index" type="text" class="look-button" @click="handleCancel()">取消</el-button>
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
			:exportFuc="dealerListExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="showDeposit" title="押金清算" width="40%">
			<ul class="mb-5 text-lg font-bold">
				<li>清算流程</li>
			</ul>
			<el-steps :active="5" align-center>
				<el-step title="关闭" description="备用金提取" />
				<el-step title="清算应退金额" />
				<el-step title="清算应补金额" />
				<el-step title="打开" description="备用金提取" />
			</el-steps>
			<ul class="mt-5 text-lg font-bold">
				<li>注意事项</li>
			</ul>
			<div>1.清算经销商已借用的全部设备(不可以指定清算范围)</div>
			<div>2.清算的退款金额全部退还到经销商的备用金(账余/返利)</div>
			<div>3.清算应补金额也只会从备用金(账余/返利)中扣除,若备用金余颜不足则清算后依旧存在差异</div>
			<div>4.清算开始后无法人工终止清算任务，只能等清算任务执行完毕</div>
			<ul class="mt-5 text-lg font-bold text-red-700" v-if="depositMsg === '-1'">
				<li>当前正在执行清算任务</li>
			</ul>
			<div class="text-center mt-5">
				<el-button class="mr-5" @click="showDeposit = false" type="info">取消</el-button>
				<el-button :disabled="depositMsg === '-1'" @click="startDeposit" type="primary">开始清算</el-button>
			</div>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="经销商">
import { configControllerGetDeptTree } from '../../api/common';
import { configControllerGetSubdivision } from '../../api/assetList';
import {
	dealerListFetchDealerPageList,
	dealerListExport,
	dealerListEditDealerType,
	fetchDepositStatus,
	startDepositApi,
} from '../../api/distributorManagement';
import { depositManagementCostCenterList } from '/@/api/cgsq';
import { ElMessageBox, ElMessage, CascaderProps } from 'element-plus';
import { Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';

interface options {
	value: number | string | null;
	label: number | string | null;
	level?: number | string | null;
}
const badges = computed(() => {
	let count = 0;
	if (organization1Show.value && organization1.value) count++;
	if (organization2Show.value && organization2.value) count++;
	if (organization3Show.value && organization3.value) count++;
	if (organization4Show.value && organization4.value) count++;
	if (organization5Show.value && organization5.value) count++;
	if (listQuery.value.dealerAccount) count++;
	if (listQuery.value.ncDealerName) count++;
	if (listQuery.value.ncDealerCode) count++;
	if (typeList.value) count++;
	if (listQuery.value.dealerLevel) count++;
	if (listQuery.value.costCenter) count++;
	if (listQuery.value.deviceNumMin && listQuery.value.deviceNumMax) count++;
	if (listQuery.value.borrowDeviceNumTotalMin && listQuery.value.borrowDeviceNumTotalMax) count++;
	if (listQuery.value.status) count++;
	if (listQuery.value.dealerType) count++;
	if (listQuery.value.customerType) count++;
	if (listQuery.value.authType) count++;
	if (listQuery.value.checkType) count++;
	if (listQuery.value.applyTypeList.length > 0) count++;
	if (orgId.value.length > 0) count++;
	// if (ncDealerName.value) count++;
	// if (dealerLevel.value) count++;
	return count ? count : '';
});
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);
const options = ref([]);
const editableRowData = ref();
const editRowIndex = ref();
const editStatus = ref(false);
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos',
};
const orgId = ref<Array<number>>([]);
const showDeposit = ref<boolean>(false);
const orgIdCascaderRef = ref();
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

const assetCode = ref('');
const costCenterIdOptions = ref<options[]>([]);
let deptId = userInfo.deptId;

const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const depositMsg = ref<any>(null);
const ncDealerName = ref(null);
const dealerLevel = ref(null);

const dealerLevelOptions = ref<options[]>([
	{
		label: '一星',
		value: '一星',
	},
	{
		label: '二星',
		value: '二星',
	},
	{
		label: '三星',
		value: '三星',
	},
	{
		label: '四星',
		value: '四星',
	},
	{
		label: '五星',
		value: '五星',
	},
]);
const typeListOptions = ref<options[]>([
	{
		label: '24年冰箱',
		value: 1,
	},
	{
		label: '在库冰箱',
		value: 2,
	},
	{
		label: '预约',
		value: 3,
	},
]);
const statusOptions = ref<options[]>([
	{
		label: '合作中',
		value: '0',
	},
	{
		label: '取消合作',
		value: '1',
	},
]);
const customerTypeOptions = ref<options[]>([
	{
		label: '正常',
		value: 1,
	},
	{
		label: '预警',
		value: 2,
	},
	{
		label: '黑名单',
		value: 3,
	},
]);
const authTypeOptions = ref<options[]>([
	{
		label: '人工',
		value: 1,
	},
	{
		label: '自动',
		value: 2,
	},
]);
const typeList = ref(null);
const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	checkType: null,
	applyTypeList: [],
	pageNum: 1,
	pageSize: 20,
	deptId: deptId,
	deptLevel: deptLevel,
	dealerAccount: '',
	ncDealerName: '',
	ncDealerCode: '',
	typeList: typeList.value ? [typeList.value] : [],
	dealerLevel: null,
	costCenter: '',
	deviceNumMin: '',
	deviceNumMax: '',
	borrowDeviceNumTotalMin: '',
	borrowDeviceNumTotalMax: '',
	status: '',
	dealerType: '',
	customerType: '',
	authType: '',
});

const startDeposit = async () => {
	const { message } = await startDepositApi();
	ElMessage.success(message);
};

const beforeShowDeposit = async () => {
	try {
		const { code, data } = await fetchDepositStatus();
		depositMsg.value = code;
	} catch (err) {
		depositMsg.value = err.code;
	} finally {
		showDeposit.value = true;
	}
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
		listQuery.value.deptLevel = organization1Options.value.filter((item: any) => item.value === e)[0].level;
		organization1Name.value = organization1Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.deptLevel = deptLevel;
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
		listQuery.value.deptLevel = organization2Options.value.filter((item: any) => item.value === e)[0].level;
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.deptLevel = deptLevel;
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
		listQuery.value.deptLevel = organization3Options.value.filter((item: any) => item.value === e)[0].level;
		organization3Name.value = organization3Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization2.value;
		listQuery.value.deptLevel = deptLevel2.value;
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
		listQuery.value.deptLevel = organization4Options.value.filter((item: any) => item.value === e)[0].level;
		organization4Name.value = organization4Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization3.value;
		listQuery.value.deptLevel = deptLevel3.value;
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
		listQuery.value.deptLevel = organization5Options.value.filter((item: any) => item.value === e)[0].level;
		organization5Name.value = organization5Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization4.value;
		listQuery.value.deptLevel = deptLevel4.value;
		organization5Name.value = '';
		deptLevel5.value = '';
		// organization2Show.value = false
		// organization3Show.value = false
		// organization4Show.value = false
		// organization5Show.value = false
	}
};
const getDealerListFetchDealerPageList = async () => {
	loading.value = true;
	const data = await dealerListFetchDealerPageList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	(listQuery.value.typeList = typeList.value ? [typeList.value] : []), getDealerListFetchDealerPageList();
	drawerShow.value = false;
};
const clickResetButton = () => {
	if (deptLevel === 1 || deptLevel === 2) {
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
	typeList.value = null;
	orgId.value = [];
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
		deptId: userInfo.deptId,
		deptLevel: deptLevel,
		dealerAccount: '',
		ncDealerName: '',
		ncDealerCode: '',
		typeList: typeList.value ? [typeList.value] : [],
		dealerLevel: null,
		costCenter: '',
		deviceNumMin: '',
		deviceNumMax: '',
		borrowDeviceNumTotalMin: '',
		borrowDeviceNumTotalMax: '',
		status: '',
		dealerType: '',
		customerType: '',
		authType: '',
		checkType: null,
		applyTypeList: [],
	};

	dealerLevel.value = null;
	clickSearch();
};
const tableHeaderClassName = ({}) => {};
const getDepositManagementCostCenterList = async () => {
	const data = await depositManagementCostCenterList();
	costCenterIdOptions.value = data.data.map((item: any) => {
		return {
			label: item.costCenterName,
			value: item.costCenter,
		};
	});
};
const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: '',
	};
	configControllerGetDeptTree(params).then((res) => {
		options.value = res.data;
	});
};
const cascaderHandleChange = (val: any) => {
	if (!val) {
		orgId.value = [];
	}
	let obj = orgIdCascaderRef.value.getCheckedNodes()[0];
	if (obj) {
		listQuery.value.deptId = obj.data.id;
		listQuery.value.deptLevel = obj.data.level;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.deptLevel = deptLevel;
	}
};
onMounted(() => {
	getinfo();
	getDealerListFetchDealerPageList();
	getDepositManagementCostCenterList();
	getConfigControllerGetDeptTree();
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
		getDealerListFetchDealerPageList();
	}
};
const handleCurrentChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = val;
		getDealerListFetchDealerPageList();
	}
};
const firstPage = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		getDealerListFetchDealerPageList();
	}
};

const clickExport = () => {
	if (total.value > 10000) {
		ElMessageBox.confirm('最大导出数据量为10000条，请筛选后重试', '提示', {
			confirmButtonText: '是',
			cancelButtonText: '否',
			type: 'warning',
		})
			.then(() => {})
			.catch(() => {});
	} else {
		if (editStatus.value) {
			isEditRowSave();
		} else {
			showExport.value = true;
		}
	}
};

const exportModalName = () => {
	let name = '';
	name += 'AMS经销商.xls';
	return name;
};
const router = useRouter();

const handleClick = (val: any) => {
	router.push({
		path: '/distributorManagement/AgencyIndex/Details',
		query: {
			processId: val.processId,
			id: val.id,
		},
	});
};
const clickPreviewUrl = (url: any) => {
	window.open(url);
};
const handleEdit = (index: any, row: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		editableRowData.value = row;
		editRowIndex.value = index;
		editStatus.value = true;
	}
};
const handleSave = () => {
	const params = {
		dealerType: editableRowData.value.dealerType,
		id: editableRowData.value.id,
	};
	dealerListEditDealerType(params).then((res) => {
		handleCancel();
	});
};
const handleCancel = () => {
	editRowIndex.value = -1;
	editStatus.value = false;
	editableRowData.value = {};
	// listQuery.value.pageNum = 1;
	tableData.value = [];
	getDealerListFetchDealerPageList();
};
const isEditRowSave = () => {
	ElMessageBox.confirm('是否放弃当前正在编辑经销商?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			editRowIndex.value = -1;
			editStatus.value = false;
			editableRowData.value = {};
			listQuery.value.pageNum = 1;
			getDealerListFetchDealerPageList();
		})
		.catch(() => {});
};
</script>
<style lang="scss" scoped>
:deep .el-step__icon-inner {
	font-size: inherit !important;
}
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
:deep .drawer-box {
	width: 16% !important;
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
.look-button {
	color: #0091ff;
	cursor: pointer;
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
