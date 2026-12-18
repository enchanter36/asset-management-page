<template>
	<div>
		<PageMain class="page-centent header-box">
			<el-row :gutter="20">
				<el-col :span="6">
					<div class="col-box">
						<div class="shenqing-box">
							<span>{{ applyFetchDetail.ncDealerName }}</span>
							<span class="button" v-if="applyFetchDetail.customerType">{{ applyFetchDetail.customerType }}</span>
						</div>
						<el-divider class="divider-box" />
						<el-row class="row-box mb-2">账号: {{ applyFetchDetail.dealerAccount }}</el-row>
						<el-row class="row-box mb-2">等级: {{ applyFetchDetail.level }}</el-row>
						<el-row class="row-box mb-2">营业所: {{ applyFetchDetail.officeName }}</el-row>
						<el-row class="row-box mb-2">营业部: {{ applyFetchDetail.departmentName }}</el-row>
						<el-row class="row-box mb-2">大区: {{ applyFetchDetail.partitionName }}</el-row>
						<el-row class="row-box mb-2">战区: {{ applyFetchDetail.regionName }}</el-row>
						<el-row class="row-box mb-2">结算中心: {{ applyFetchDetail.settlementCenterName }}</el-row>
						<el-row class="row-box mb-2">网点通账号: {{ applyFetchDetail.sfaDealerCode }}</el-row>
						<el-row class="row-box mb-2">ERP账号: {{ applyFetchDetail.ncDealerCode }}</el-row>
						<el-row class="row-box mb-2">ERP营业部: {{ applyFetchDetail.ncSaleOrgName }}</el-row>
						<el-row class="row-box mb-2">状态: {{ applyFetchDetail.statusName }}</el-row>
						<el-row class="row-box mb-2">姓名: {{ applyFetchDetail.name }}</el-row>
						<el-row class="row-box mb-2">身份证名称: {{ applyFetchDetail.identNo }}</el-row>
						<el-row class="row-box mb-2">企业名称: {{ applyFetchDetail.companyName }}</el-row>
						<el-row class="row-box mb-2">企业税号: {{ applyFetchDetail.creditNo }}</el-row>
						<el-row class="hetong-button-box" v-if="applyFetchDetail.borrowContractUrl">
							<span
								:style="{ width: userInfo.roleIds.includes(1) || userInfo.roleIds.includes(14) ? '45%' : '80%' }"
								class="hetong-button"
								@click="clickBorrowContractUrl(applyFetchDetail.borrowContractUrl)"
							>
								查看《借用合同》
							</span>
							<span
								class="hetong-button !bg-yellow-400"
								@click="showChange = true"
								:style="{ width: userInfo.roleIds.includes(1) || userInfo.roleIds.includes(14) ? '45%' : '80%' }"
								v-if="userInfo.roleIds.includes(1) || userInfo.roleIds.includes(14)"
							>
								更换法人
							</span>
						</el-row>
					</div>
				</el-col>
				<el-col :span="9">
					<div class="col-box-right">
						<div class="shenqing-box">
							<span>借用</span>
						</div>
						<el-divider class="divider-box" />
						<el-row class="row-box">
							<el-col :span="8" align="middle">
								<div class="value">{{ utils.toThousands(applyFetchDetail.deviceNum) }}</div>
								<div class="lable">总数量(台)</div>
							</el-col>
							<el-col :span="8" align="middle">
								<div class="value">{{ utils.toThousands(applyFetchDetail.borrowDeviceNumTotal) }}</div>
								<div class="lable">已借用(台)</div>
							</el-col>
              <el-col :span="8" align="middle">
                <div class="value">{{ utils.toThousands(applyFetchDetail.borrowDeviceNumNotArrived) }}</div>
                <div class="lable">未到货(台)</div>
              </el-col>
<!--              <el-col :span="12" align="middle">-->
<!--                <div class="value">{{ utils.toThousands(applyFetchDetail.borrowDeviceNumInProgress) }}</div>-->
<!--                <div class="lable">流程中数量(台)</div>-->
<!--              </el-col>-->
						</el-row>
						<el-row class="row-box">借用限额( {{ applyFetchDetail.year }}年度{{ applyFetchDetail.authType }}授权)</el-row>
						<el-row class="row-box card-box">
							<el-col :span="8" align="middle">
								<div class="value">{{ utils.toThousands(applyFetchDetail.borrowAuthNumThisYear) }}</div>
								<div class="lable">总额度(台)</div>
							</el-col>
							<el-col :span="8" align="middle">
								<div class="value">{{ utils.toThousands(applyFetchDetail.borrowDeviceNumThisYear) }}</div>
								<div class="lable">已使用(台)</div>
							</el-col>
							<el-col :span="8" align="middle">
								<div class="value">{{ utils.toThousands(applyFetchDetail.borrowAuthLeftNumThisYear) }}</div>
								<div class="lable">剩余(台)</div>
							</el-col>
						</el-row>
					</div>
					<div class="col-box-right mt-5">
						<div class="shenqing-box">
							<span>分期</span>
						</div>
						<el-divider class="divider-box" />
						<el-row class="row-box">
							<el-row class="w100">
								<el-col :span="24" style="text-align: center">
									<img src="../../assets/no-data.svg" class="wh60" alt="" />
								</el-col>
							</el-row>
							<el-row class="w100">
								<el-col :span="24" style="text-align: center">
									<span style="color: #bfbfbf; font-size: 16px">暂未开发</span>
								</el-col>
							</el-row>
						</el-row>
					</div>
				</el-col>
				<el-col :span="9">
					<div class="col-box-right py-5">
						<el-row class="row-box !pb-0">
							<el-col :span="10" align="middle">
								<div class="value">{{ utils.toThousands(applyFetchDetail.totalDeposit) }}</div>
								<div class="lable">总押金(元)</div>
							</el-col>
							<el-col :span="14">
								<el-row class="row-box card-box1">
									<el-col :span="12" align="middle">
										<div class="value">{{ utils.toThousands(applyFetchDetail.totalBalance) }}</div>
										<div class="lable"><span class="dian"></span> 账余(元)</div>
									</el-col>
									<el-col :span="12" align="middle">
										<div class="value">{{ utils.toThousands(applyFetchDetail.totalRebate) }}</div>
										<div class="lable"><span class="dian1"></span>返利(元)</div>
									</el-col>
								</el-row>
							</el-col>
						</el-row>
						<el-row class="row-box !pb-0 my-5px">
							<el-col :span="10" align="middle">
								<div class="value">{{ utils.toThousands(applyFetchDetail.occupyDeposit) }}</div>
								<div class="lable">占用押金(元)</div>
							</el-col>
							<el-col :span="14">
								<el-row class="row-box card-box1">
									<el-col :span="12" align="middle">
										<div class="value">{{ utils.toThousands(applyFetchDetail.occupyBalance) }}</div>
										<div class="lable"><span class="dian"></span> 账余(元)</div>
									</el-col>
									<el-col :span="12" align="middle">
										<div class="value">{{ utils.toThousands(applyFetchDetail.occupyRebate) }}</div>
										<div class="lable"><span class="dian1"></span>返利(元)</div>
									</el-col>
								</el-row>
							</el-col>
						</el-row>
						<el-row class="row-box !pb-0">
							<el-col :span="10" align="middle">
								<div class="value">{{ utils.toThousands(applyFetchDetail.totalAmountImprest) }}</div>
								<div class="lable mb-5px">备用金(元)</div>
								<span
									v-if="[1, 14, 17, 37].some((item) => userInfo.roleIds.includes(item)) ? true : false"
									class="chongzhijilu-button"
									@click="handleClick()"
								>
									充值记录
								</span>
							</el-col>
							<el-col :span="14">
								<el-row class="row-box card-box1">
									<el-col :span="12" align="middle">
										<div class="value">{{ utils.toThousands(applyFetchDetail.accountBalanceImprest) }}</div>
										<div class="lable"><span class="dian"></span> 账余(元)</div>
									</el-col>
									<el-col :span="12" align="middle">
										<div class="value">{{ utils.toThousands(applyFetchDetail.rebateImprest) }}</div>
										<div class="lable"><span class="dian1"></span>返利(元)</div>
									</el-col>
								</el-row>
							</el-col>
						</el-row>
					</div>
					<div class="col-box-right mt-5">
						<div class="shenqing-box">
							<span>自有(经销商)</span>
						</div>
						<el-divider class="divider-box" />
						<el-row class="row-box">
							<el-row class="w100">
								<el-col :span="24" style="text-align: center">
									<img src="../../assets/no-data.svg" class="wh60" alt="" />
								</el-col>
							</el-row>
							<el-row class="w100">
								<el-col :span="24" style="text-align: center">
									<span style="color: #bfbfbf; font-size: 16px">暂未开发</span>
								</el-col>
							</el-row>
						</el-row>
					</div>
				</el-col>
			</el-row>
		</PageMain>
		<PageMain class="page-centent footer-table-box">
			<div class="flex justify-content-space-between mb-2">
				<el-radio-group v-model="jssTabsRadio" size="large" :border="false" @change="jssTabsRadioChange">
					<el-radio-button label="支付记录" value="支付记录" />
					<el-radio-button label="借用授权" value="借用授权" />
					<el-radio-button label="备用金提取" value="备用金提取" />
				</el-radio-group>
				<div>
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</div>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item>
							<el-input v-model="listQuery.applyNo" :suffix-icon="Search" class="w100" placeholder="请输入申请单号" />
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.checkType" clearable placeholder="请选择对账类型" filterable>
								<el-option label="总押金" :value="1" />
								<el-option label="占用押金" :value="2" />
								<el-option label="备用金" :value="3" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="jssTabsRadio == '支付记录'">
							<el-input v-model="listQuery.assetCode" :suffix-icon="Search" class="w100" placeholder="请输入设备编号" />
						</el-form-item>
						<el-form-item v-if="jssTabsRadio == '支付记录'">
							<el-select v-model="listQuery.applyTypeList" clearable placeholder="请选择申请类型" filterable multiple collapse-tags>
								<el-option v-for="item in applyTypeListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="jssTabsRadio == '支付记录'">
							<el-select v-model="listQuery.wayList" clearable placeholder="请选择交易形式" filterable multiple collapse-tags>
								<el-option v-for="item in wayListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="jssTabsRadio == '备用金提取'">
							<el-select v-model="listQuery.statusList" clearable placeholder="请选择申请状态" filterable multiple collapse-tags>
								<el-option v-for="item in statusListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="jssTabsRadio == '备用金提取'">
							<el-select v-model="listQuery.typeList" clearable placeholder="请选择提取类型" filterable multiple collapse-tags>
								<el-option v-for="item in typeListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="jssTabsRadio == '支付记录'">
							<!-- <el-date-picker
								v-model="ApplyTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="交易开始时间"
								end-placeholder="交易结束时间"
							/> -->
							<el-date-picker
								v-model="ApplyTime"
								type="datetimerange"
								start-placeholder="交易开始时间"
								format="YYYY-MM-DD  HH:mm:ss"
								value-format="YYYY-MM-DDTHH:mm:ss.000Z"
								range-separator="至"
								end-placeholder="交易结束时间"
								:default-time="defaultTime"
							/>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="clickSearch('查询')">查询</el-button>
						<el-button type="info" @click="clickResetButton()">重置</el-button>
					</div>
				</div>
			</el-drawer>
			<el-table
				v-if="jssTabsRadio == '支付记录'"
				border
				:data="zfjlTableData"
				:cell-style="{ borderBottomColor: '#E1E1D8' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
				max-height="78vh"
				style="width: 100%"
			>
				<el-table-column show-overflow-tooltip fixed type="index" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="applyNo" label="申请单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyNo == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyNo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="applyType" label="申请类型" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyType == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.applyType }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="orderType" label="收支类型" min-width="170" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.orderType == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.orderType }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="dealType" label="交易类型" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.dealType }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="way" label="交易形式" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.way == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.way }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="money" label="交易金额(元)" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.money == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.money }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCode" label="设备编号" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.assetCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="dealTime" label="交易时间" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.dealTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="billno" label="交易单号" min-width="300" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.billno == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.billno }}
					</template>
				</el-table-column>
			</el-table>
			<el-row class="row-box mb-10" v-if="jssTabsRadio == '借用授权'">
				<el-row class="w100">
					<el-col :span="24" style="text-align: center">
						<img src="../../assets/no-data.svg" class="wh60" alt="" />
					</el-col>
				</el-row>
				<el-row class="w100">
					<el-col :span="24" style="text-align: center">
						<span style="color: #bfbfbf; font-size: 16px">暂未开发</span>
					</el-col>
				</el-row>
			</el-row>
			<!-- <el-table
                v-if="jssTabsRadio == '借用授权'"
                border 
                :data="jysqTableData" 
                :cell-style="{ borderBottomColor: '#E1E1D8'}" 	
                :row-style="{ backgroundColor: '#F3F3E5' }" 
                :header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
                style="width: 100%">
                <el-table-column show-overflow-tooltip fixed type="index" label="序号" min-width="80" align="center"> </el-table-column>
            </el-table> -->
			<el-table
				v-if="jssTabsRadio == '备用金提取'"
				border
				:data="byjtixTableData"
				:cell-style="{ borderBottomColor: '#E1E1D8' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
				style="width: 100%"
			>
				<el-table-column show-overflow-tooltip fixed type="index" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="applyType" label="提取类型" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyType }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="money" label="提取金额(元)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.money == undefined" style="width: 20%; margin-left: 40%" />
						{{ utils.toThousands(scope.row.money) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="reason" label="提取原因" min-width="170" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.reason == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.reason }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="status" label="申请状态" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.status == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.status }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="orderNo" label="申请单号" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.orderNo == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.orderNo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createAt }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="updateAt" label="更新时间" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.updateAt }}
					</template>
				</el-table-column>
			</el-table>
			<div v-if="total > 0" class="pagination-container">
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
		<el-dialog v-model="dialogVisible" title="借用单设备明细" width="70%">
			<div class="mb-3">单号：{{ clickRow.serialNumber }}</div>
			<div class="table-box">
				<el-table
					border
					:data="assetCodeTableData"
					:cell-style="{ borderBottomColor: '#E1E1D8' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: '400', color: '#333333' }"
					style="width: 100%"
				>
					<el-table-column prop="brand" label="品牌" align="center" width="100" />
					<el-table-column prop="specification" label="规格型号" align="center" width="140" />
					<el-table-column show-overflow-tooltip prop="name" label="数量(台)" align="center" width="100">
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
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="listQueryExport"
			:exportFuc="getExportFuc()"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog v-model="showChange" title="更换法人" width="30%">
			注意事项:
			<div>①核实NC账号在报单系统的法人是否更换</div>
			<div>②需维护AMS经销商指定实名信息</div>
			<div>③更换后经销商在商贸版需要重新实名并签署《借用合同》</div>
			<div class="text-center mt-20px">
				<el-button @click="showChange = false">取消</el-button>
				<el-button type="primary" @click="changeLegal">确认更换</el-button>
			</div>
		</el-dialog>
	</div>
</template>
<script setup lang="ts">
import utils from '/@/utils/index';
import {
	dealerListFetchDetail,
	dealerListFetchDealerPaymentRecordPageList,
	dealerListFetchDealerImprestExtractApplyPageList,
	dealerListExportPaymentRecordList,
	dealerListExportImprestExtractApplyList,
	changeLegalApi,
} from '../../api/distributorManagement';
import { useRoute } from 'vue-router';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import { Local } from '/@/utils/storage';
//字典
const userInfo = Local.get('userInfo');
const route = useRoute();
const zfjlTableData = ref([]);
const jysqTableData = ref([]);
const byjtixTableData = ref([]);
const drawerShow = ref(false);
const showChange = ref(false);
const showExport = ref();
const ApplyTime = ref<any>([dayjs().startOf('month').format('YYYY-MM-DDTHH:mm:ss.000Z'), dayjs(new Date()).format('YYYY-MM-DDTHH:mm:ss.000Z')]); // 创建时间
const applyFetchDetail = ref<any>({
	deviceBorrowDeposit: {},
	deviceBorrowSignOrderList: [],
});
const defaultTime: [Date, Date] = [new Date(2000, 1, 1, 0, 0, 0), new Date(2000, 2, 1, 23, 59, 59)]; // '00:00:00', '08:00:00'
const badges = computed(() => {
	let count = 0;

	if (listQuery.value.applyNo) count++;
	if (listQuery.value.assetCode) count++;
	if (listQuery.value.applyTypeList.length > 0) count++;
	if (listQuery.value.wayList.length > 0) count++;
	if (listQuery.value.statusList.length > 0) count++;
	if (listQuery.value.checkType) count++;
	if (ApplyTime.value) count++;
	return count ? count : '';
});
const total = ref(0);
const listQuery = ref({
	applyNo: '',
	assetCode: '',
	applyTypeList: [],
	wayList: [],
	statusList: [],
	typeList: [],
	pageNum: 1,
	checkType: null,
	pageSize: 20,
	dealTimeEnd: ApplyTime.value ? ApplyTime.value[1] : '',
	dealTimeStart: ApplyTime.value ? ApplyTime.value[0] : '',
});
const listQueryExport = ref({});
const typeListOptions = ref([
	{
		label: '备用金账余',
		value: 1,
	},
	{
		label: '备用金返利',
		value: 2,
	},
]);
const applyTypeListOptions = ref([
	{
		label: '设备借用',
		value: 1,
	},
	{
		label: '备用金充值',
		value: 0,
	},
	{
		label: '投放申请',
		value: 2,
	},
	{
		label: '退机申请',
		value: 3,
	},
	{
		label: '备用金提取',
		value: 4,
	},
	{
		label: '设备交接',
		value: 5,
	},
]);
const wayListOptions = ref([
	{
		label: '备用金账余',
		value: 1,
	},
	{
		label: '备用金返利',
		value: 2,
	},
	{
		label: 'NC账余',
		value: 3,
	},
]);
const statusListOptions = ref([
	{
		label: '审批中',
		value: '10',
	},
	{
		label: '已完成',
		value: '30',
	},
	{
		label: '已取消(申请拒绝)',
		value: '20',
	},
	{
		label: '已取消',
		value: '40',
	},
]);

const dialogVisible = ref(false);
const assetCodeTableData = ref([]);
const clickRow = ref<any>({});
const shenpiDialogVisible = ref(false);
const selectRow = ref<any>({});
const jssTabsRadio = ref('支付记录');
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};

const changeLegal = async () => {
	const data = await changeLegalApi({ dealerAccount: applyFetchDetail.value.dealerAccount });
	ElMessage.success(data.message);
	showChange.value = false;
};

const getDealerListFetchDetail = (id: any) => {
	dealerListFetchDetail({ id: id }).then((res) => {
		applyFetchDetail.value = res.data;
		applyFetchDetail.value.deviceBorrowSignOrderList = res.data.deviceBorrowSignOrderList ? res.data.deviceBorrowSignOrderList : [];
	});
};
const getDealerListFetchDealerPaymentRecordPageList = (id: any) => {
	const params = {
		applyNo: listQuery.value.applyNo,
		applyTypeList: listQuery.value.applyTypeList,
		assetCode: listQuery.value.assetCode,
		dealTimeEnd: listQuery.value.dealTimeEnd,
		dealTimeStart: listQuery.value.dealTimeStart,
		id: id,
		pageNum: listQuery.value.pageNum,
		pageSize: listQuery.value.pageSize,
		wayList: listQuery.value.wayList,
		checkType: listQuery.value.checkType,
	};
	dealerListFetchDealerPaymentRecordPageList(params).then((res) => {
		zfjlTableData.value = res.data.records;
		total.value = res.data.total;
	});
};
const getDealerListFetchDealerImprestExtractApplyPageList = (id: any) => {
	const params = {
		applyNo: listQuery.value.applyNo,
		id: id,
		pageNum: listQuery.value.pageNum,
		pageSize: listQuery.value.pageSize,
		typeList: listQuery.value.typeList,
		statusList: listQuery.value.statusList,
	};
	dealerListFetchDealerImprestExtractApplyPageList(params).then((res) => {
		byjtixTableData.value = res.data.records;
		total.value = res.data.total;
	});
};

const clickSearch = (name: any) => {
	if (name == '查询') {
		listQuery.value.pageNum = 1;
	}
	if (jssTabsRadio.value == '支付记录') {
		listQuery.value.dealTimeStart = ApplyTime.value ? ApplyTime.value[0] : '';
		listQuery.value.dealTimeEnd = ApplyTime.value ? ApplyTime.value[1] : '';
		listQuery.value.statusList = [];
		getDealerListFetchDealerPaymentRecordPageList(route.query.id);
	} else if (jssTabsRadio.value == '借用授权') {
		total.value = 0;

		listQuery.value.statusList = [];
	} else if (jssTabsRadio.value == '备用金提取') {
		ApplyTime.value = null;
		listQuery.value.dealTimeStart = '';
		listQuery.value.dealTimeEnd = '';
		getDealerListFetchDealerImprestExtractApplyPageList(route.query.id);
	}
	drawerShow.value = false;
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
		if (jssTabsRadio.value == '支付记录') {
			listQueryExport.value = {
				applyNo: listQuery.value.applyNo,
				applyTypeList: listQuery.value.applyTypeList,
				assetCode: listQuery.value.assetCode,
				dealTimeEnd: listQuery.value.dealTimeEnd,
				dealTimeStart: listQuery.value.dealTimeStart,
				id: route.query.id,
				pageNum: listQuery.value.pageNum,
				pageSize: listQuery.value.pageSize,
				wayList: listQuery.value.wayList,
			};
			listQuery.value.statusList = [];
		} else if (jssTabsRadio.value == '借用授权') {
			total.value = 0;

			listQuery.value.statusList = [];
		} else if (jssTabsRadio.value == '备用金提取') {
			ApplyTime.value = null;
			listQuery.value.dealTimeStart = '';
			listQuery.value.dealTimeEnd = '';
			listQueryExport.value = {
				applyNo: listQuery.value.applyNo,
				id: route.query.id,
				pageNum: listQuery.value.pageNum,
				pageSize: listQuery.value.pageSize,
				typeList: listQuery.value.typeList,
				statusList: listQuery.value.statusList,
			};
		}
		showExport.value = true;
	}
};
const clickResetButton = () => {
	ApplyTime.value = [dayjs().startOf('month').format('YYYY-MM-DDTHH:mm:ss.000Z'), dayjs(new Date()).format('YYYY-MM-DDTHH:mm:ss.000Z')];
	listQuery.value = {
		applyNo: '',
		assetCode: '',
		applyTypeList: [],
		wayList: [],
		statusList: [],
		typeList: [],
		pageNum: 1,
		pageSize: 20,
		dealTimeEnd: '',
		dealTimeStart: '',
		checkType: null,
	};
	clickSearch();
};
const exportModalName = () => {
	if (jssTabsRadio.value == '支付记录') {
		return 'AMS今麦郎【' + applyFetchDetail.value.dealerAccount + applyFetchDetail.value.ncDealerName + '】的支付记录.xls';
	} else if (jssTabsRadio.value == '借用授权') {
		return 'AMS今麦郎【' + applyFetchDetail.value.dealerAccount + applyFetchDetail.value.ncDealerName + '】的借用授权记录.xls';
	} else if (jssTabsRadio.value == '备用金提取') {
		return 'AMS今麦郎【' + applyFetchDetail.value.dealerAccount + applyFetchDetail.value.ncDealerName + '】的备用金提取记录.xls';
	}
};
const getExportFuc = () => {
	if (jssTabsRadio.value == '支付记录') {
		return dealerListExportPaymentRecordList;
	} else if (jssTabsRadio.value == '借用授权') {
	} else if (jssTabsRadio.value == '备用金提取') {
		return dealerListExportImprestExtractApplyList;
	}
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	clickSearch();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	clickSearch();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	clickSearch();
};
const jssTabsRadioChange = () => {
	if (jssTabsRadio.value == '支付记录') {
		ApplyTime.value = [dayjs().startOf('month').format('YYYY-MM-DDTHH:mm:ss.000Z'), dayjs(new Date()).format('YYYY-MM-DDTHH:mm:ss.000Z')];
		listQuery.value.dealTimeStart = ApplyTime.value ? ApplyTime.value[0] : '';
		listQuery.value.dealTimeEnd = ApplyTime.value ? ApplyTime.value[1] : '';
		listQuery.value.statusList = [];
		getDealerListFetchDealerPaymentRecordPageList(route.query.id);
	} else if (jssTabsRadio.value == '借用授权') {
		total.value = 0;

		listQuery.value.statusList = [];
	} else if (jssTabsRadio.value == '备用金提取') {
		ApplyTime.value = null;
		listQuery.value.statusList = ['10', '30'];
		getDealerListFetchDealerImprestExtractApplyPageList(route.query.id);
	}
};
const clickBorrowContractUrl = (url: any) => {
	window.open(url);
};
const router = useRouter();
const handleClick = () => {
	router.push({
		path: '/distributorManagement/imprestRecharge',
		query: {
			dealerAccount: applyFetchDetail.value.dealerAccount,
		},
	});
};
onMounted(() => {
	getDealerListFetchDetail(route.query.id);
	getDealerListFetchDealerPaymentRecordPageList(route.query.id);
});
// 审批状态判断
const getStatusText1 = (serialNumber: any) => {
	// 根据不同的 serialNumber 返回相应的文本
	if (serialNumber == 0) {
		return '待审批';
	} else if (serialNumber == -1) {
		return '已取消';
	} else if (serialNumber == 1) {
		return '审批中';
	} else if (serialNumber == 2) {
		return '审批通过';
	} else if (serialNumber == 3) {
		return '审批不通过';
	} else {
		return '未知状态';
	}
};
const clickPreviewUrl = (url: any) => {
	if (url) {
		window.open(url);
	} else {
		ElMessageBox.confirm('暂无签收单!', '提示', {
			confirmButtonText: '确定',
			showCancelButton: false,
			// cancelButtonText: '取消',
			type: 'warning',
		})
			.then(() => {})
			.catch(() => {});
	}
};
const getTime = (val: any) => {
	// return dayjs.duration(val, 'seconds').format('HH:mm:ss');
	let h = parseInt(val / 60 / 60);
	let m = parseInt((val / 60) % 60);
	let s = parseInt(val % 60);
	//三元表达式 补零 如果小于10 则在前边进行补零 如果大于10 则不需要补零
	h = h < 10 ? '0' + h : h;
	m = m < 10 ? '0' + m : m;
	s = s < 10 ? '0' + s : s;
	// console.log('小时',  `${h}:${m}:${s}`)
	return `${h}:${m}:${s}`;
};
</script>
<style lang="scss" scoped>
:deep(.el-drawer.rtl) {
	height: calc(100% - 180px) !important;
	top: 180px !important;
	width: 22% !important;
}
:deep(.el-radio-group) {
	background: #ebebeb !important;
}
:deep(.el-radio-button__inner) {
	border: none !important;
}
// :deep .table-box .el-table--fit {
//     border: 1px solid #E1E1D8 !important;
// }

// :deep(.el-timeline-item__tail) {
//     left: 20px ;
// }
// :deep(.el-dialog__header.show-close) {
// 	border-bottom: 1px solid #dcdfe6;
// }

// :deep(.el-tabs--card > .el-tabs__header) {
// 	border: none !important;
// }
// :deep(.el-tabs--card > .el-tabs__header .el-tabs__nav) {
// 	background: #ebebeb !important;

// 	border: none !important;
// }
// :deep(.el-tabs--card > .el-tabs__header .el-tabs__item) {
// 	border-bottom: none !important;
// }
// :deep(.el-tabs__item.is-active) {
// 	color: #ffffff !important;
// 	background: var(--el-color-primary) !important;
// }
.header-box {
	.col-box {
		border: 1px solid #ffffff;
		border-radius: 4px;
		background: #f3f3e5;
		width: 100%;
		height: 600px;
		overflow-y: auto;
		.shenqing-box {
			display: flex;
			align-items: center;
			padding: 14px 0 0 20px;
			font-size: 20px;
			color: #333333;
			font-weight: bold;
			.button {
				padding: 4px 6px;
				background: #f09e9e;
				border-radius: 2px;
				color: #ffffff;
				font-weight: 400;
				font-size: 12px;
			}
		}
		.hetong-button-box {
			text-align: center;

			.hetong-button {
				width: 80%;
				margin: 20px auto 0;
				padding: 10px 20px;
				background: #1c8df5;
				color: #ffffff;
				border-radius: 4px;
				cursor: pointer;
			}
		}
		.time-box {
			padding: 4px 0 0 20px;
			font-size: 14px;
			color: #666666;
			line-height: 20px;
		}
		.divider-box {
			margin: 10px 0 !important ;
		}
		.row-box {
			padding: 0px 0 0 20px;
			display: flex;
			align-items: center;
			font-size: 16px;
			color: #333333;
			.value {
				font-size: 40px;
				font-weight: 500;
				color: #333333;
			}
			.lable {
				font-size: 16px;
				color: #999999;
			}
		}

		.table-box {
			padding: 14px 20px;
		}
		// padding: 14px 0 0 20px;
	}
	.col-box-right {
		border: 1px solid #ffffff;
		border-radius: 4px;
		background: #f3f3e5;
		width: 100%;
		height: 290px;
		.shenqing-box {
			display: flex;
			align-items: center;
			padding: 14px 0 0 20px;
			font-size: 20px;
			color: #333333;
			font-weight: bold;
			.button {
				padding: 4px 6px;
				background: #f09e9e;
				border-radius: 2px;
				color: #ffffff;
				font-weight: 400;
				font-size: 12px;
			}
		}
		.divider-box {
			margin: 10px 0 !important ;
		}
		.row-box {
			padding: 0px 0 18px 20px;
			display: flex;
			align-items: self-start;
			font-size: 16px;
			color: #333333;
			.value {
				font-size: 36px;
				font-weight: 500;
				color: #333333;
			}
			.lable {
				font-size: 16px;
				color: #999999;
			}
		}
		.chongzhijilu-button {
			padding: 4px 10px;
			font-size: 14px;
			background: #1c8df5;
			color: #ffffff;
			border-radius: 4px;
			cursor: pointer;
		}
		.card-box {
			margin: 0 20px 0;
			border-radius: 2px;
			border: 1px solid rgba(210, 210, 210, 0.4);
			padding: 14px 15px;
			background: rgba(255, 255, 255, 0.4);
			.value {
				font-size: 22px;
				font-weight: 500;
				color: #333333;
			}
			.lable {
				font-size: 16px;
				color: #999999;
			}
		}
		.card-box1 {
			margin: 0 20px 0;
			border-radius: 2px;
			border: 1px solid rgba(210, 210, 210, 0.4);
			padding: 14px 15px;
			background: rgba(255, 255, 255, 0.4);
			.value {
				font-size: 18px;
				font-weight: 500;
				color: #333333;
			}
			.lable {
				font-size: 16px;
				color: #999999;
				.dian {
					display: inline-block;
					width: 8px;
					height: 8px;
					border-radius: 50%;
					background: #1c8df5;
				}
				.dian1 {
					display: inline-block;
					width: 8px;
					height: 8px;
					border-radius: 50%;
					background: #22a60a;
				}
			}
		}
	}
	.col-box-right2 {
		margin-top: 10px;
		border: 1px solid #ffffff;
		border-radius: 4px;
		background: #f3f3e5;
		width: 100%;
		height: 150px;
		.shenqing-box {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 14px 20px 0 20px;
			font-size: 20px;
			color: #333333;
			font-weight: bold;
			.button {
				width: 86px;
				height: 32px;
				line-height: 32px;
				text-align: center;
				background: #ff0005;
				border-radius: 5px;
				color: #ffffff;
				font-weight: 400;
				font-size: 14px;
				cursor: pointer;
			}
		}
		.divider-box {
			margin: 10px 0 !important ;
		}
		.conten-box {
			padding: 14px 20px 14px 20px;
		}
	}
}
.footer-table-box {
	border: 1px solid #ffffff;
	border-radius: 4px;
	background: #f3f3e5;
	text-align: center;
	// position: fixed;
	// top: 100;
	.title {
		padding: 20px 0 15px 20px;
		font-weight: 600;
		font-size: 22px;
		color: #333333;
	}
	.pagination-container {
		display: inline-block;
		margin: 20px 0;
	}
}
</style>
