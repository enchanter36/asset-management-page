<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">换户申请</div>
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
						<el-form-item label="单据状态">
							<el-select v-model="status" clearable placeholder="单据状态" multiple collapse-tags>
								<el-option v-for="item in adverDocumentStatusEnum.enumHuanhuOptionList" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="设备条码">
							<el-input v-model="assetCode" :suffix-icon="Search" class="w100" placeholder="设备条码" />
						</el-form-item>
						<el-form-item label="新客户">
							<el-input v-model="keyword" :suffix-icon="Search" class="w100" placeholder="新客户编码或名称" />
						</el-form-item>
						<el-form-item label="新投放申请">
							<el-input v-model="newPutInSn" :suffix-icon="Search" class="w100" placeholder="新投放申请" />
						</el-form-item>
						<el-form-item label="原客户">
							<el-input v-model="oldCustomer" :suffix-icon="Search" class="w100" placeholder="原客户编码或名称" />
						</el-form-item>
						<el-form-item label="原投放申请">
							<el-input v-model="oldPutInSn" :suffix-icon="Search" class="w100" placeholder="原投放申请" />
						</el-form-item>

						<el-form-item label="申请时间">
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
						<el-form-item label="完成时间">
							<el-date-picker
								v-model="FinishTime"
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
				<el-table-column show-overflow-tooltip fixed prop="serialNumber" label="申请单号" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.serialNumber == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.serialNumber }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="status" label="单据状态" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.status == undefined" style="width: 20%; margin-left: 40%" />
						{{ adverDocumentStatusEnum.huanhuStatus[scope.row.status] }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="assetCode" label="设备条码" min-width="170" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.assetCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="newCustomerCode" label="新客户编号" min-width="130" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.newCustomerCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.newCustomerCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="newCustomerName" label="新客户名称" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.newCustomerName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.newCustomerName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="newPutInSn" label="新投放申请单号" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.newPutInSn == undefined" style="width: 20%; margin-left: 40%" />
						<span @click="handleClick(scope.row.newPutInSn)" class="blue-link"> {{ scope.row.newPutInSn }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="depositAmount" label="押金金额" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.depositAmount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.depositAmount }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="oldCustomerCode" label="原客户编号" min-width="130" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.oldCustomerCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.oldCustomerCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="oldCustomerName" label="原客户名称" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.oldCustomerName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.oldCustomerName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="oldPutInSn" label="原投放申请单号" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.oldPutInSn == undefined" style="width: 20%; margin-left: 40%" />
						<span @click="handleClick(scope.row.oldPutInSn)" class="blue-link"> {{ scope.row.oldPutInSn }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceType" label="设备属性" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deviceType == 0 ? '全新机' : scope.row.deviceType == 1 ? '次新机' : '' }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.brand }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceModel" label="设备规格" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deviceModel == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deviceModel }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyName" label="申请人" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyTime" label="申请时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="finishTime" label="完成时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.finishTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.finishTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="sourceType" label="申请来源" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.sourceType == undefined" style="width: 20%; margin-left: 40%" />

						{{
							scope.row.sourceType == 0
								? '今麦郎-管理版'
								: scope.row.sourceType == 1
								? '勤策'
								: scope.row.sourceType == 2
								? '网点通'
								: scope.row.sourceType == 3
								? 'IOT'
								: ''
						}}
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
			:exportFuc="relocationApplyExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="换户申请">
import { configControllerGetSubdivision } from '../../api/assetList';

import { deviceLockApplyFetchList, deviceLockApplyExport } from '../../api/Lock';
import { relocationApplyFetchDetailList, relocationApplyExport } from '../../api/applicationChangeAccount';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
import AdverDocumentStatusEnum from '/@/dictionaries/AdverDocumentStatusEnum';
//字典
const adverDocumentStatusEnum = AdverDocumentStatusEnum;
interface options {
	value: number | string | null;
	label: number | string | null;
	level: number | string | null;
}
const badges = computed(() => {
	let count = 0;
	if (organization1Show.value && organization1.value) count++;
	if (organization2Show.value && organization2.value) count++;
	if (organization3Show.value && organization3.value) count++;
	if (organization4Show.value && organization4.value) count++;
	if (organization5Show.value && organization5.value) count++;
	if (assetCode.value) count++;
	if (keyword.value) count++;
	if (oldCustomer.value) count++;
	if (newPutInSn.value) count++;
	if (oldPutInSn.value) count++;
	if (FinishTime.value) count++;
	if (ApplyTime.value) count++;
	if (status.value.length > 0) count++;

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
const status = ref([10, 30, 31, 40, 61, 60]);
const keyword = ref(''); // 新客户关键字
const newPutInSn = ref(''); // 新投放申请单号
const oldCustomer = ref(''); // 原客户关键字
const oldPutInSn = ref(''); //原投放申请单号

const assetCode = ref('');

let deptId = userInfo.deptId;
const ApplyTime = ref(null); // 申请时间
const FinishTime = ref(null); // 完成时间
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const query = ref({
	assetCode: assetCode.value,
	isApply: false,
	deptId: deptId,
	level: deptLevel,
	startApplyTime: '',
	endApplyTime: '',
	startFinishTime: '',
	endFinishTime: '',
	keyword: keyword.value,
	newPutInSn: newPutInSn.value,
	oldCustomer: oldCustomer.value,
	oldPutInSn: oldPutInSn.value,
	status: status.value.length > 0 ? status.value.join(',') : '',
});

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	deptId: deptId,
	level: deptLevel,
	mine: false,

	keyword: keyword.value,
	oldCustomer: oldCustomer.value,
	newPutInSn: newPutInSn.value,
	oldPutInSn: oldPutInSn.value,
	// isApply: false,
	assetCode: assetCode.value,
	startApplyTime: '',
	endApplyTime: '',
	startFinishTime: '',
	endFinishTime: '',
	status: status.value.length > 0 ? status.value.join(',') : '',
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
	const data = await relocationApplyFetchDetailList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		listQuery.value.keyword = keyword.value;
		listQuery.value.oldCustomer = oldCustomer.value;
		listQuery.value.assetCode = assetCode.value;
		listQuery.value.newPutInSn = newPutInSn.value;
		listQuery.value.oldPutInSn = oldPutInSn.value;
		listQuery.value.startFinishTime = FinishTime.value ? FinishTime.value[0] : '';
		listQuery.value.endFinishTime = FinishTime.value ? FinishTime.value[1] : '';
		listQuery.value.startApplyTime = ApplyTime.value ? ApplyTime.value[0] : '';
		listQuery.value.endApplyTime = ApplyTime.value ? ApplyTime.value[1] : '';
		listQuery.value.status = status.value.length > 0 ? status.value.join(',') : '';

		query.value.keyword = keyword.value;
		query.value.oldCustomer = oldCustomer.value;
		query.value.assetCode = assetCode.value;
		query.value.newPutInSn = newPutInSn.value;
		query.value.oldPutInSn = oldPutInSn.value;
		query.value.startFinishTime = FinishTime.value ? FinishTime.value[0] : '';
		query.value.endFinishTime = FinishTime.value ? FinishTime.value[1] : '';
		query.value.deptId = listQuery.value.deptId;
		query.value.level = listQuery.value.level;
		query.value.startApplyTime = ApplyTime.value ? ApplyTime.value[0] : '';
		query.value.endApplyTime = ApplyTime.value ? ApplyTime.value[1] : '';
		query.value.status = status.value.length > 0 ? status.value.join(',') : '';
		getRelocationApplyFetchDetailList();
	}
	drawerShow.value = false;
};
const clickResetButton = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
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
		status.value = [10, 30, 31, 40, 61, 60];
		assetCode.value = '';
		keyword.value = '';
		oldCustomer.value = '';
		newPutInSn.value = '';
		oldPutInSn.value = '';
		ApplyTime.value = null;
		FinishTime.value = null;
		query.value.deptId = listQuery.value.deptId;
		query.value.level = deptLevel;

		clickSearch();
	}
};
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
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
	name += 'AMS换户申请.xls';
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
