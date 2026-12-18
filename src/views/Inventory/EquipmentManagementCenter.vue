<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">设备管理中心</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="20">
					<el-input v-model="assetCode" :placeholder="selectType == '1' ? '请输入设备条码' : selectType == '2' ? '请输入门店编码' : ''" class="input-with-select" clearable>
						<template #prepend>
							<el-select v-model="selectType" placeholder="搜索类型" class="prepend-select">
								<el-option label="设备条码" value="1" />
								<el-option label="门店编码" value="2" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="clickSearch()" />
						</template>
					</el-input>
				</el-col>
				<el-col :span="4" align="right">
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
				<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
					<div class="drawer-body">
						<el-form class="form-box" label-position="top" label-width="auto">
							<el-form-item v-if="organization1Show" label="选择营销中心">
								<el-select v-model="organization1" clearable placeholder="" @change="organization1Change">
									<el-option v-for="item in organization1Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization2Show" label="选择战区">
								<el-select v-model="organization2" clearable placeholder="" @change="organization2Change">
									<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization3Show" label="选择大区">
								<el-select v-model="organization3" clearable placeholder="" @change="organization3Change">
									<el-option v-for="item in organization3Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization4Show" label="选择营业部">
								<el-select v-model="organization4" clearable placeholder="选择营业部" @change="organization4Change">
									<el-option v-for="item in organization4Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization5Show" label="选择营业所">
								<el-select v-model="organization5" clearable placeholder="选择营业所" @change="organization5Change">
									<el-option v-for="item in organization5Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<!-- <el-form-item label="品牌">
								<el-select v-model="brand" clearable placeholder="" @change="changeBrand">
									<el-option v-for="item in brandOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="brand" label="设备规格">
								<el-select v-model="devSpecification" clearable placeholder="">
									<el-option v-for="item in devSpecificationOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item> -->
						
							<el-form-item label="在线状态">
								<el-select v-model="online" clearable placeholder="">
									<el-option v-for="item in onlineOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="选择月份">
								<el-date-picker
									v-model="dateValue"
									type="month"
									style="width: 100%"
									size="large"
									placeholder="请选择月份"
									:disabled-date="disableCurrent"
									value-format="YYYY-MM"
									format="YYYY年MM月"
									class="page-main-search-summary"
									:clearable="false"
									:editable="false"
								/>
							</el-form-item>
							<el-form-item label="纯度">
								<el-select v-model="listQuery.iceRoadRatioLevel" clearable placeholder="">
									<el-option v-for="item in purityOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item  label="型号">
								<el-select v-model="devSpecification" clearable placeholder="">
									<el-option v-for="item in devSpecificationOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item> 
							<el-form-item  label="销量">
								<el-select v-model="doorCountLevel" clearable placeholder="">
									<el-option v-for="item in doorCountLevelOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item> 
							<el-form-item label="是否锁机">
								<el-select v-model="listQuery.lockFlag" clearable placeholder="">
									<el-option label="是" :value="1" />
									<el-option label="否" :value="0" />
								</el-select>
							</el-form-item>
							<el-form-item label="冰箱类型">
								<el-select v-model="listQuery.isSmart" clearable placeholder="">
									<el-option label="智能冰箱" :value="0" />
									<el-option label="AI冰箱" :value="1" />
									<el-option label="自贩型" :value="2" />
									<el-option label="含定位模块" :value="3" />
								</el-select>
							</el-form-item>
						</el-form>
						<div class="drawer-footer">
							<el-button type="primary" @click="clickSearch()">查询</el-button>
							<el-button type="info" @click="clickResetButton()">重置</el-button>
						</div>
					</div>
				</el-drawer>
			</el-row>
		</PageMain>

		<PageMain class="page-centent">
			<el-table
				border
				v-loading="loading"
				:cell-style="{ borderBottomColor: '#E1E1D8' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:data="tableData"
				style="width: 100%"
				:header-cell-class-name="tableHeaderClassName"
				max-height="65vh"
				@header-click="headerClick"
			>
				<el-table-column show-overflow-tooltip label="" align="center" fixed>
					<template #header>
						<el-icon v-if="headerShow1" size="16"  style="float: right;cursor: pointer;">
							<Expand />
						</el-icon>
						<el-icon v-else  size="16" style="float: right;cursor: pointer;">
							<Fold />
						</el-icon>
					</template>
					<el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.regionName }}
						</template>
					</el-table-column>
					<el-table-column v-if="!headerShow1" show-overflow-tooltip prop="partitionName" label="大区" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.partitionName }}
						</template>
					</el-table-column>
					<el-table-column  show-overflow-tooltip prop="departmentName" label="营业部" min-width="130" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.departmentName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="officeName" label="营业所" min-width="130" align="center">
						
						<template #default="scope">
							<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.officeName }}
						</template>
					</el-table-column>
					
					
					<el-table-column show-overflow-tooltip prop="shopCode" label="门店编码" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.shopCode == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.shopCode }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" min-width="220" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />
							<span class="link" @click="toDetail(scope.row.assetCode)">{{ scope.row.assetCode }}</span>
							<span v-if="scope.row.lockFlag === 1" class="text-red-600 ml-2 border-1 border-solid text-11px p-2px">锁机</span>
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="date" label="基础信息" min-width="140" align="center">
					<template #header>
						<span>基础信息 </span> 
						<el-icon v-if="headerShow2" size="16" style="float: right;cursor: pointer;">
							<Expand />
						</el-icon>
						<el-icon v-else size="16" style="float: right;cursor: pointer;">
							<Fold />
						</el-icon>
					</template>
					<el-table-column v-if="headerShow2" show-overflow-tooltip prop="brand" label="品牌" min-width="110" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.brand }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="devSpecification" label="型号" min-width="160" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.devSpecification }}
						</template>
					</el-table-column>
					<el-table-column v-if="headerShow2" show-overflow-tooltip prop="approvalEndTime" label="审批时间" min-width="200" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.approvalEndTime == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.approvalEndTime }}
						</template>
					</el-table-column>
					<el-table-column v-if="headerShow2" show-overflow-tooltip prop="depositTime" label="缴纳押金时间" min-width="200" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.depositTime == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.depositTime }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="devPosStatusTime" label="投放时间" min-width="200" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.devPosStatusTime == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.devPosStatusTime }}
						</template>
					</el-table-column>
					<el-table-column v-if="headerShow2" show-overflow-tooltip prop="leaveUnused" label="新机闲置天数" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.leaveUnused == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.leaveUnused }}
						</template>
					</el-table-column>
				</el-table-column>

				<el-table-column show-overflow-tooltip prop="date" label="开机管理" min-width="140" align="center">
					<template #header>
						<span>开机管理 </span> 
						<el-icon v-if="headerShow4" size="16" style="float: right;cursor: pointer;">
							<Expand />
						</el-icon>
						<el-icon v-else size="16" style="float: right;cursor: pointer;">
							<Fold />
						</el-icon>
					</template>
					<el-table-column show-overflow-tooltip prop="dailyActivity" label="当前状态" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.dailyActivity == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.dailyActivity }}
						</template>
					</el-table-column>
					<el-table-column v-if="headerShow4" show-overflow-tooltip prop="worksum;" label="昨日开机时长(小时)" min-width="160" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.worksum == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.worksum }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="countWorksum" label="月开机天数" min-width="110" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.countWorksum == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.countWorksum }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="effectiveDailyActivity" label="有效日活天数" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.effectiveDailyActivity == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.effectiveDailyActivity }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="avgWorkSum" label="日台均开机时长(小时)" min-width="170" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.avgWorkSum == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.avgWorkSum }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="date" label="销量管理" min-width="140" align="center">
					<el-table-column show-overflow-tooltip prop="sumDoorCount" label="总销量(箱)" min-width="110" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.sumDoorCount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.sumDoorCount }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="sumPurityDoorCount" label="本品销量(箱)" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.sumPurityDoorCount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.sumPurityDoorCount }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="avgDoorCount" label="日台均销量(瓶)" min-width="130" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.avgDoorCount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.avgDoorCount }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="avgPurityDoorCount" label="本品日台均销量(瓶)" min-width="160" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.avgPurityDoorCount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.avgPurityDoorCount }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="date" label="条码管理" min-width="140" align="center">
					<el-table-column show-overflow-tooltip prop="sku" label="条码数" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.sku == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.sku }}
						</template>
					</el-table-column>
					<!-- <el-table-column show-overflow-tooltip prop="bpSku" label="本品条码数" min-width="110" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.bpSku == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.bpSku }}
						</template>
					</el-table-column> -->
					<!-- <el-table-column
				show-overflow-tooltip prop="bpSkuProportion" label="本品条码占比" min-width="140" align="center">
                        <template #default="scope">
                            <el-divider
                                v-if="
                                    scope.row.bpSkuProportion ==
                                        undefined
                                " style="
                                    width: 20%;
                                    margin-left: 40%;
    "
                            />
                            
                            {{ scope.row.bpSkuProportion }}
                        </template>
                    </el-table-column> -->
				</el-table-column>
				<el-table-column show-overflow-tooltip label="纯度管理" min-width="140" align="center">
					<template #header>
						<span>纯度管理 </span> 
						<el-icon v-if="headerShow3" size="16" style="float: right;cursor: pointer;">
							<Expand />
						</el-icon>
						<el-icon v-else  size="16" style="float: right;cursor: pointer;">
							<Fold />
						</el-icon>
					</template>
					<el-table-column v-if="headerShow3" show-overflow-tooltip prop="iceChannelNumber" label="冰道数" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.iceChannelNumber == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.iceChannelNumber }}
						</template>
					</el-table-column>
					<!-- <el-table-column  v-if="headerShow3" show-overflow-tooltip prop="vaildObject" label="本品冰道数" min-width="110" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.vaildObject == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.vaildObject }}
						</template>
					</el-table-column> -->
					<el-table-column  v-if="headerShow3" show-overflow-tooltip prop="objectDisplay;" label="纯度标准" min-width="110" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.objectDisplay == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.objectDisplay }}
						</template>
					</el-table-column>
					
					<el-table-column show-overflow-tooltip prop="yesterdayPlumpness" label="昨日纯度(%)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.yesterdayPlumpness == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.yesterdayPlumpness }}
						</template>
					</el-table-column>
					<el-table-column  show-overflow-tooltip prop="purity" label="昨日专摆纯度(%)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.purity == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.purity }}
						</template>
					</el-table-column>
					<el-table-column  show-overflow-tooltip prop="plumpness" label="纯度(%)" min-width="110" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.plumpness == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.plumpness }}
						</template>
					</el-table-column>
					<el-table-column  show-overflow-tooltip prop="iceRoadRatio" label="专摆纯度(%)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.iceRoadRatio == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.iceRoadRatio }}
						</template>
					</el-table-column>
					<el-table-column  v-if="headerShow3" show-overflow-tooltip prop="sumLayer" label="合格层数(层)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.sumLayer == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.sumLayer }}
						</template>
					</el-table-column>
					
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="date" label="" min-width="140" align="center">
					<el-table-column show-overflow-tooltip prop="shopName" label="门店名称" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.shopName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.shopName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="address" label="门店地址" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.address == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.address }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="shopUserName" label="店主" min-width="110" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.shopUserName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.shopUserName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="shopUserAccount" label="店主账号" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.shopUserAccount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.shopUserAccount }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="officeManage" label="所长" min-width="110" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.officeManage == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.officeManage }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="officeManagePhone" label="所长电话" min-width="130" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.officeManagePhone == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.officeManagePhone }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="businessAgentName" label="业代" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.businessAgentName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.businessAgentName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="businessAgentPhone" label="业代电话" min-width="130" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.businessAgentPhone == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.businessAgentPhone }}
						</template>
					</el-table-column>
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
			:exportFuc="movingPinExportMovingPinDetailList"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="设备管理中心">
import { listEchoAssetList, listEchoAssetListExport, configControllerGetSubdivision } from '../../api/assetList';
import { movingPinDetailList, movingPinExportMovingPinDetailList } from '../../api/OutputManagementTable';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search,Expand, Fold } from '@element-plus/icons-vue';
import { stockUpRequisitionQueryBrands, getSpecification } from '/@/api/equipment_procurement';
interface options {
	value: number | string | null;
	label: number | string | null;
}
const brand = ref();
const headerShow1 = ref(false)
const headerShow2 = ref(false)
const headerShow3 = ref(false)
const headerShow4 = ref(false)
const brandOptions = ref<options[]>([]);
const devSpecification = ref();
const doorCountLevel = ref() 
const badges = computed(() => {
	let count = 0;
	if (organization1Show.value && organization1.value) count++;
	if (organization2Show.value && organization2.value) count++;
	if (organization3Show.value && organization3.value) count++;
	if (organization4Show.value && organization4.value) count++;
	if (organization5Show.value && organization5.value) count++;
	if (brand.value) count++;
	if (devSpecification.value) count++;
	if (online.value || online.value === 0) count++;
	if (dateValue.value) count++;
	if (listQuery.value.iceRoadRatioLevel) count++;
	if (listQuery.value.isSmart) count++;
	if(doorCountLevel.value) count++;
	
	if (typeof listQuery.value.lockFlag === 'number') count++;
	return count ? count : '';
});
const devSpecificationOptions = ref<options[]>([
	// {
	// 	value: '300型',
	// 	label: '300型',
	// },
	// {
	// 	value: '600型',
	// 	label: '600型',
	// },
	// {
	// 	value: '800型',
	// 	label: '800型',
	// },
	// {
	// 	value: '1200型',
	// 	label: '1200型',
	// }
	
	
]);
const doorCountLevelOptions = ref<options[]>([
	{
		value: '1',
		label: '大于50箱',
	},
	{
		value: '2',
		label: '30~50箱',
	},
	{
		value: '3',
		label: '20箱~30箱',
	},
	{
		value: '4',
		label: '10箱~20箱',
	},
	{
		value: '5',
		label: '10箱以下',
	}
	
	
]);
const online = ref<any>('');
const onlineOptions = ref<options[]>([
	{
		value: 0,
		label: '离线',
	},
	{
		value: 1,
		label: '在线',
	},
]);
const purityOptions = ref<options[]>([
	{
		value: 5,
		label: '50%以下',
	},
	{
		value: 4,
		label: '50%~70%',
	},
	{
		value: 3,
		label: '70%~80%',
	},
	{
		value: 2,
		label: '80%~100%',
	},
	{
		value: 1,
		label: '100%以上',
	},
]);
const isBusLockOptions = ref<options[]>([
	{
		value: 0,
		label: '否',
	},
	{
		value: 1,
		label: '是',
	},
]);
const selectType = ref('1');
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
const purchasingYearOptions = ref<options[]>([]);
const assetCode = ref('');
const dateValue = ref('');
let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const query = ref({
	assetCode: assetCode.value,
	deptId: deptId,
	date: dateValue.value,
	brand: brand.value,
	devSpecification: devSpecification.value,
	doorCountLevel: doorCountLevel.value,
	online: online.value,
	iceRoadRatioLevel: null,
	isBusLock: null,
	shopCode: ''
});

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	assetCode: assetCode.value,
	deptId: deptId,
	date: dateValue.value,
	brand: brand.value,
	devSpecification: devSpecification.value,
	doorCountLevel: doorCountLevel.value,
	online: online.value,
	lockFlag: '',
	iceRoadRatioLevel: null,
	isBusLock: null,
	isSmart: null,
	shopCode: ''
});
const disableCurrent = (time: any) => {
	return time.getTime() > dayjs().subtract(1, 'day');
};

const getinfo = () => {
	if (deptLevel === 1) {
		organization1Show.value = true;
		getSubdivision('营销中心');
	} else if (deptLevel === 2) {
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
			res.label = res.deptName;
			return res;
		});
	} else if (name === '战区') {
		organization2Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '大区') {
		organization3Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业部') {
		organization4Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业所') {
		organization5Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	}
};
const organization1Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization2Show.value = true;
		getSubdivision('战区');

		organization1Name.value = organization1Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		organization2Show.value = false;
		organization1Name.value = '';
	}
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
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization1.value;
		organization3Show.value = false;
		organization2Name.value = '';
	}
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
		organization3Name.value = organization3Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization2.value;
		organization4Show.value = false;
		organization3Name.value = '';
	}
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
		organization4Name.value = organization4Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization3.value;
		organization5Show.value = false;
		organization4Name.value = '';
	}
	organization5.value = '';
	organization5Name.value = '';
};
const organization5Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization5Name.value = organization5Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization4.value;
		organization5Name.value = '';
		// organization2Show.value = false
		// organization3Show.value = false
		// organization4Show.value = false
		// organization5Show.value = false
	}
};
const getMovingPinDetailList = async () => {
	loading.value = true;
	listQuery.value.date = dateValue.value;
	console.log('ssssssssssssssssss', listQuery.value);
	const data = await movingPinDetailList(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};
const getBrands = async () => {
	const data = await stockUpRequisitionQueryBrands();
	brandOptions.value = data.data.map((res: any, index: any) => {
		res.value = res.brand;
		res.label = res.brand;
		return res;
	});
};
const getSpecifications = async () => {
	const data = await getSpecification();
	
	const uniqueNumbers = [...new Set(
		data.data.map((item:any) => item.match(/\d+/)[0])
	)]
	devSpecificationOptions.value = uniqueNumbers.map((item:any) => {
		return 	{
			value: item + '型',
			label: item + '型',
		}
		
	})
}
const changeBrand = (val: any) => {
	let list = null;
	devSpecification.value = null;
	if (val) {
		list = brandOptions.value.filter((item) => {
			return item.label === val;
		})[0].specifications;
		// devSpecificationOptions.value = list.map((res: any, index: any) => {
		// 	return {
		// 		value: res,
		// 		label: res,
		// 	};
		// });
	}
};
const clickSearch = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		if(selectType.value == '1') {
			listQuery.value.assetCode = assetCode.value;
			listQuery.value.shopCode = '';
			query.value.assetCode = assetCode.value;
			query.value.shopCode = '';
			
		} else if(selectType.value == '2') {
			listQuery.value.shopCode = assetCode.value;
			listQuery.value.assetCode = '';
			query.value.shopCode = assetCode.value;
			query.value.assetCode = ''
			
		}
		listQuery.value.pageNum = 1;
		// listQuery.value.assetCode = assetCode.value;
		listQuery.value.brand = brand.value;
		listQuery.value.devSpecification = devSpecification.value;
		listQuery.value.doorCountLevel = doorCountLevel.value;
		listQuery.value.online = online.value;

		// query.value.assetCode = assetCode.value;
		query.value.date = dateValue.value;
		query.value.brand = brand.value;
		query.value.devSpecification = devSpecification.value;
		query.value.doorCountLevel = doorCountLevel.value;
		query.value.online = online.value;
		query.value.deptId = listQuery.value.deptId;
		getMovingPinDetailList();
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
		assetCode.value = '';
		dateValue.value = '';

		brand.value = '';
		devSpecification.value = '';
		doorCountLevel.value = ''
		online.value = '';
		query.value.deptId = listQuery.value.deptId;
		listQuery.value.iceRoadRatioLevel = null;
		listQuery.value.lockFlag = '';
		listQuery.value.isSmart = null
		dateValue.value = dayjs().date() === 1 ? dayjs().add(-1, 'month').format('YYYY-MM') : dayjs().format('YYYY-MM');
		clickSearch();
	}
};
const headerClick = (e:any,index:any) => {
	if(e.label == '') {
		headerShow1.value = !headerShow1.value
	} else if(e.label == '基础信息') {
		headerShow2.value = !headerShow2.value
	} else if(e.label == '开机管理') {
		headerShow4.value = !headerShow4.value
	} else if(e.label == '纯度管理') {
		headerShow3.value = !headerShow3.value
	}  
}
const tableHeaderClassName = ({ row, rowIndex, column }) => {
	if ([].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name0';
	} else if (['基础信息'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name1';
	} else if (['开机管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name2';
	} else if (['销量管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name3';
	} else if (['sku管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name4';
	} else if (['纯度管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name5';
	} else if ([''].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name6';
	} else if (rowIndex === 1) {
		return 'table-header-dongxiao-class-rowIndex1';
	}
};
onMounted(() => {
	dateValue.value = dayjs().date() === 1 ? dayjs().add(-1, 'month').format('YYYY-MM') : dayjs().format('YYYY-MM');
	query.value.date = dateValue.value;
	getinfo();
	// getMovingPinDetailList();
	getBrands();
	getSpecifications()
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
		getMovingPinDetailList();
	}
};
const handleCurrentChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = val;
		getMovingPinDetailList();
	}
};
const firstPage = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		getMovingPinDetailList();
	}
};

const clickExport = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		query.value.iceRoadRatioLevel = listQuery.value.iceRoadRatioLevel;
		showExport.value = true;
	}
};

const isEditRowSave = () => {
	ElMessageBox.confirm('是否放弃当前正在编辑的备货数量?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			editRowIndex.value = -1;
			editStatus.value = false;
			listQuery.value.pageNum = 1;
			getMovingPinDetailList();
		})
		.catch(() => {});
};
const exportModalName = () => {
	let name = '';
	name +=
		deptName +
		organization1Name.value +
		organization2Name.value +
		organization3Name.value +
		organization4Name.value +
		organization5Name.value +
		assetCode.value +
		' ' +
		dayjs(dateValue.value).format('YYYY年MM月') +
		'设备明细.xls';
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
</script>
<style lang="scss" scoped>

.justify-content {
	justify-content: center;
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
.suoji {
	border: 1px solid var(--el-color-primary);
	color: var(--el-color-primary);
	margin-left: 4px;
	padding: 2px 6px;
	border-radius: 6px;
}
</style>
<style>
.table-header-dongxiao-class-rowIndex1 {
	background: #fcecd6 !important;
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
