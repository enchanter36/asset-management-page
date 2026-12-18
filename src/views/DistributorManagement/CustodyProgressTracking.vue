<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">收押进度追踪</div>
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
							<el-input v-model="mobile" :suffix-icon="Search" class="w100" placeholder="账号" />
						</el-form-item>
						<el-form-item label="名称">
							<el-input v-model="dealerName" :suffix-icon="Search" class="w100" placeholder="名称" />
						</el-form-item>
						<el-form-item label="等级">
							<el-select v-model="dealerLevel" clearable placeholder="等级" filterable>
								<el-option v-for="item in dealerLevelOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="借用签约状态">
							<el-checkbox-group v-model="signStatusList">
								<el-checkbox label="已签约" value="1" />
								<el-checkbox label="未签约" value="2" />
							</el-checkbox-group>
						</el-form-item>
						<el-form-item label="冰箱是否全部借用">
							<el-checkbox-group v-model="isBorrowList">
								<el-checkbox label="是" value="1" />
								<el-checkbox label="否" value="2" />
							</el-checkbox-group>
						</el-form-item>
						<el-form-item label="是否存在待缴纳押金">
							<el-checkbox-group v-model="isDepositList">
								<el-checkbox label="是" value="1" />
								<el-checkbox label="否" value="2" />
							</el-checkbox-group>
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
				<el-table-column show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="dealerAccount" label="账号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealerAccount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.dealerAccount }}
					</template>
				</el-table-column>

				<el-table-column show-overflow-tooltip prop="dealerName" label="名称" min-width="170" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealerName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.dealerName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="dealerLevel" label="等级" min-width="130" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.dealerLevel == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.dealerLevel }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="borrowContractUrl" label="借用签约" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.borrowContractUrl == undefined || scope.row.borrowContractUrl == null" style="width: 20%; margin-left: 40%" />
						<span v-else @click="handleClick(scope.row.borrowContractUrl)" class="blue-link"> {{ '查看合同' }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceTotalCount" label="总数量(台)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceTotalCount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deviceTotalCount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceBorrowCount" label="已借用(台)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceBorrowCount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deviceBorrowCount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceNoBorrowCount" label="待借用(台)" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceNoBorrowCount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deviceNoBorrowCount }}
					</template>
				</el-table-column>
        <el-table-column show-overflow-tooltip prop="borrowDeviceNumNotArrived" label="未到货订单(台)" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.borrowDeviceNumNotArrived == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.borrowDeviceNumNotArrived }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositTotal" label="总押金(元)" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.depositTotal == undefined" style="width: 20%; margin-left: 40%" />
						<span> {{ scope.row.depositTotal }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositPaid" label="已缴纳押金(元)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.depositPaid == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.depositPaid }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositNoPaid" label="待缴纳押金(元)" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.depositNoPaid == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.depositNoPaid }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositLeft" label="剩余押金(元)" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.depositLeft == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.depositLeft }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="officeName" label="营业所" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.officeName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deptName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deptName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="140" align="center">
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
			:query="query"
			:exportFuc="listEchoDepositScheduleListExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="收押进度追踪">
import { configControllerGetSubdivision } from '../../api/assetList';
import { listEchoDepositSchedulePageList, listEchoDepositScheduleListExport } from '../../api/distributorManagement';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted, computed } from 'vue';
import { Session, Local } from '../../utils/storage';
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
	if (mobile.value) count++;
	if (dealerName.value) count++;
	if (dealerLevel.value) count++;
	if (signStatusList.value.length > 0) count++;
	if (isBorrowList.value.length > 0) count++;
	if (isDepositList.value.length > 0) count++;
	return count ? count : '';
});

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
const mobile = ref(null);
const dealerName = ref(null);
const dealerLevel = ref(null);
const signStatusList = ref([]);
const isBorrowList = ref([]);
const isDepositList = ref([]);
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
const query = ref({
	// isApply: false,
	deptId: deptId,
	level: deptLevel,
	regionId: organization2.value,
	partitionId: organization3.value,
	departmentId: organization4.value,
	officeId: organization5.value,
	mobile: mobile.value,
	dealerName: dealerName.value,
	dealerLevel: dealerLevel.value,
	signStatusList: signStatusList.value,
	isBorrowList: isBorrowList.value,
	isDepositList: isDepositList.value,
});

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	deptId: deptId,
	level: deptLevel,
	regionId: organization2.value,
	partitionId: organization3.value,
	departmentId: organization4.value,
	officeId: organization5.value,
	mobile: mobile.value,
	dealerName: dealerName.value,
	dealerLevel: dealerLevel.value,
	signStatusList: signStatusList.value,
	isBorrowList: isBorrowList.value,
	isDepositList: isDepositList.value,
	// mine: false,

	// // isApply: false,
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
	const data = await listEchoDepositSchedulePageList(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.regionId = organization2.value;
	listQuery.value.partitionId = organization3.value;
	listQuery.value.departmentId = organization4.value;
	listQuery.value.officeId = organization5.value;
	listQuery.value.mobile = mobile.value;
	listQuery.value.dealerName = dealerName.value;

	listQuery.value.dealerLevel = dealerLevel.value;
	listQuery.value.signStatusList = signStatusList.value;
	listQuery.value.isBorrowList = isBorrowList.value;
	listQuery.value.isDepositList = isDepositList.value;

	query.value.mobile = mobile.value;
	query.value.dealerName = dealerName.value;
	query.value.regionId = organization2.value;
	query.value.partitionId = organization3.value;
	query.value.departmentId = organization4.value;
	query.value.officeId = organization5.value;
	query.value.dealerLevel = dealerLevel.value;
	query.value.signStatusList = signStatusList.value;
	query.value.isBorrowList = isBorrowList.value;
	query.value.isDepositList = isDepositList.value;

	// query.value.deptId = listQuery.value.deptId;
	// query.value.level = listQuery.value.level;

	getRelocationApplyFetchDetailList();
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
	listQuery.value.deptId = userInfo.deptId;
	listQuery.value.level = deptLevel;

	query.value.deptId = listQuery.value.deptId;
	query.value.level = deptLevel;
	mobile.value = null;
	dealerLevel.value = null;
	dealerName.value = null;
	signStatusList.value = [];
	isBorrowList.value = [];
	isDepositList.value = [];
	clickSearch();
};
const tableHeaderClassName = ({}) => {};
onMounted(() => {
	getinfo();
	getRelocationApplyFetchDetailList();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getRelocationApplyFetchDetailList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getRelocationApplyFetchDetailList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getRelocationApplyFetchDetailList();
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
	name += 'AMS经销商收押进度追踪表.xls';
	return name;
};
const router = useRouter();

const handleClick = (val: any) => {
	window.open(val);
	// router.push({
	// 	path: '/Relocation/advertising',
	// 	query: {
	// 		serialNumber: val,
	// 	},
	// 	// state: { id: JSON.stringify(row) },
	// });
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
