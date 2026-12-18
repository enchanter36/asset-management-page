<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">设备借用</div>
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

						<el-form-item label="账号">
							<el-input v-model="listQuery.dealerMobile" :suffix-icon="Search" class="w100" placeholder="经销商手机号" />
						</el-form-item>
						<el-form-item label="名称">
							<el-input v-model="listQuery.dealerName" :suffix-icon="Search" class="w100" placeholder="经销商名称" />
						</el-form-item>
						<el-form-item label="设备借用申请单号">
							<el-input v-model="listQuery.serialNumber" :suffix-icon="Search" class="w100" placeholder="设备借用申请单号" />
						</el-form-item>
						<el-form-item label="申请状态">
							<el-select v-model="listQuery.statusList" clearable placeholder="申请状态" filterable multiple collapse-tags>
								<el-option
									v-for="item in adverDocumentStatusEnum.enumShebeijieyongOptionList"
									:key="item.value"
									:label="item.label"
									:value="item.value"
								/>
							</el-select>
						</el-form-item>
						<el-form-item label="借用类型">
							<el-select v-model="typeList" clearable placeholder="借用类型" filterable>
								<el-option v-for="item in typeListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="经销商等级">
							<el-select v-model="listQuery.dealerLevel" clearable placeholder="经销商等级" filterable>
								<el-option v-for="item in dealerLevelOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="出借方仓库编号">
							<el-input v-model="listQuery.warehouseCode" :suffix-icon="Search" class="w100" placeholder="出借方仓库编号" />
						</el-form-item>
						<el-form-item label="出借方仓库名称">
							<el-input v-model="listQuery.warehouseName" :suffix-icon="Search" class="w100" placeholder="出借方仓库名称" />
						</el-form-item>
						<el-form-item label="创建时间">
							<el-date-picker
								v-model="ApplyTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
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
				<el-table-column show-overflow-tooltip fixed prop="serialNumber" label="设备借用申请单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.serialNumber == undefined" style="width: 20%; margin-left: 40%" />
						<span class="blue-link" @click="handleClick(scope.row)">{{ scope.row.serialNumber }}</span>
					</template>
				</el-table-column>

				<el-table-column show-overflow-tooltip fixed prop="statusName" label="申请状态" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.statusName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.statusName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="typeName" label="借用类型" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.typeName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.typeName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="dealerAccount" label="经销商账号" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealerAccount == undefined || scope.row.dealerAccount == null" style="width: 20%; margin-left: 40%" />
						<span v-else> {{ scope.row.dealerAccount }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="dealerCorpName" label="经销商名称" min-width="340" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealerCorpName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.dealerCorpName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="dealerStar" label="经销商等级" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealerStar == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.dealerStar }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="borrowNum" label="借用数量(台)" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.borrowNum == undefined" style="width: 20%; margin-left: 40%" />

						{{ utils.toThousands(scope.row.borrowNum) }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositDealer" label="押金总额(元)" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.depositDealer == undefined" style="width: 20%; margin-left: 40%" />
						<span> {{ utils.toThousands(scope.row.depositDealer) }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseCode" label="出借仓库编号" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.warehouseCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseName" label="出借仓库名称" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.warehouseName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseUserName" label="出借仓库服务商" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.warehouseUserName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createAt }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositDealerTime" label="押金缴纳时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.depositDealerTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.depositDealerTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="approveCompleteTime" label="审批完成时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.approveCompleteTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.approveCompleteTime }}
					</template>
				</el-table-column>
				<!-- <el-table-column show-overflow-tooltip prop="deliveryPayTime" label="确认发货付款时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deliveryPayTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deliveryPayTime }}
					</template>
				</el-table-column> -->
				<el-table-column show-overflow-tooltip prop="completeTime" label="完成时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.completeTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.completeTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="previewUrlList" label="签收单" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.previewUrlList == undefined" style="width: 20%; margin-left: 40%" />
						<span class="blue-link" @click="clickPreviewUrl(scope.row.previewUrlList ? scope.row.previewUrlList[0] : '')">{{
							scope.row.previewUrlList ? scope.row.previewUrlList[0] : ''
						}}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyUserName" label="申请人" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyUserName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="actions" label="操作" min-width="120" align="center">
					<template #default="scope">
						<el-button
							type="primary"
							v-if="[51, 52].includes(scope.row.status) && [1, 13, 14].some((value) => role.includes(value))"
							@click="refund(scope.row)"
						>
							重试
						</el-button>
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
			:exportFuc="deviceBorrowApplyExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="设备借用">
import { configControllerGetSubdivision } from '../../api/assetList';
import { deviceBorrowApplyFetchApplyPageList, deviceBorrowApplyExport, refundDepositApi } from '../../api/distributorManagement';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted, computed } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
import utils from '/@/utils/index';
import AdverDocumentStatusEnum from '/@/dictionaries/AdverDocumentStatusEnum';

const role = Local.get('userInfo').roleIds;
//字典
const adverDocumentStatusEnum = AdverDocumentStatusEnum;
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};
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
	if (listQuery.value.dealerMobile) count++;
	if (listQuery.value.dealerName) count++;
	if (listQuery.value.serialNumber) count++;
	if (listQuery.value.statusList.length > 0) count++;
	if (typeList.value) count++;
	if (listQuery.value.dealerLevel) count++;
	if (listQuery.value.warehouseCode) count++;
	if (listQuery.value.warehouseName) count++;
	// if (dealerName.value) count++;
	// if (dealerLevel.value) count++;
	if (ApplyTime.value) count++;
	return count ? count : '';
});
const ApplyTime = ref(null); // 创建时间
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);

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

let deptId = userInfo.deptId;

const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const dealerName = ref(null);
const dealerLevel = ref(null);
const typeListOptions = ref<options[]>([
	{
		label: '在用冰箱',
		value: 1,
	},
	{
		label: '预约冰箱',
		value: 3,
	},
	{
		label: '全款购买',
		value: 4,
	},
]);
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

const typeList = ref(null);
const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	deptId: deptId,
	level: deptLevel,
	dealerMobile: '',
	dealerName: '',
	serialNumber: '',
	statusList: [],
	typeList: typeList.value ? [typeList.value] : [],
	dealerLevel: null,
	warehouseCode: '',
	warehouseName: '',
	applyDateStart: '',
	applyDateEnd: '',
});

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

const refund = async (row: any) => {
	const data = await refundDepositApi({ applyId: row.id });
	ElMessage.success(data.message);
	clickSearch();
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
const getDeviceBorrowApplyFetchApplyPageList = async () => {
	loading.value = true;
	const data = await deviceBorrowApplyFetchApplyPageList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	(listQuery.value.typeList = typeList.value ? [typeList.value] : []), (listQuery.value.applyDateStart = ApplyTime.value ? ApplyTime.value[0] : '');
	listQuery.value.applyDateEnd = ApplyTime.value ? ApplyTime.value[1] : '';
	getDeviceBorrowApplyFetchApplyPageList();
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
	ApplyTime.value = null;
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
		deptId: userInfo.deptId,
		level: deptLevel,
		dealerMobile: '',
		dealerName: '',
		serialNumber: '',
		statusList: [],
		typeList: typeList.value ? [typeList.value] : [],
		dealerLevel: null,
		warehouseCode: '',
		warehouseName: '',
		applyDateStart: '',
		applyDateEnd: '',
	};

	dealerLevel.value = null;
	clickSearch();
};
const tableHeaderClassName = ({}) => {};
onMounted(() => {
	getinfo();
	getDeviceBorrowApplyFetchApplyPageList();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getDeviceBorrowApplyFetchApplyPageList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getDeviceBorrowApplyFetchApplyPageList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getDeviceBorrowApplyFetchApplyPageList();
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
		showExport.value = true;
	}
};

const exportModalName = () => {
	let name = '';
	name += 'AMS设备借用申请单.xls';
	return name;
};
const router = useRouter();

const handleClick = (val: any) => {
	router.push({
		path: '/distributorManagement/EquipmentBorrowing/EquipmentBorrowingDetail',
		query: {
			serialNumber: val.serialNumber,
			processId: val.processId,
			id: val.id,
		},
	});
};
const clickPreviewUrl = (url: any) => {
	window.open(url);
};
</script>
<style lang="scss" scoped>
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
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
