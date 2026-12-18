<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">
				<el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
					<el-tab-pane label="锁机列表" name="锁机列表"></el-tab-pane>
					<el-tab-pane label="解锁机记录" name="解锁机记录"></el-tab-pane>
				</el-tabs>
			</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]" >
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
						<el-form-item label="客户编号">
							<el-input v-model="customerCode" :suffix-icon="Search" class="w100" placeholder="客户编号" />
						</el-form-item>
						<el-form-item label="客户名称">
							<el-input v-model="customerName" :suffix-icon="Search" class="w100" placeholder="客户名称" />
						</el-form-item>
						<el-form-item label="设备条码">
							<el-input v-model="assetCode" :suffix-icon="Search" class="w100" placeholder="设备条码" />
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
						<el-form-item label="锁机时间">
							<el-date-picker
								v-model="LockTime"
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
				<el-table-column show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" min-width="170" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.assetCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="lockReason" label="锁机原因" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.lockReason == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.lockReason }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="lockTime" label="锁机时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.lockTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.lockTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="customerCode" label="客户编码" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.customerCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.customerCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="customerName" label="客户名称" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.customerName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.customerName }}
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
				<el-table-column show-overflow-tooltip prop="applyName" label="申请人" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyPhone" label="申请人电话" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyPhone == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyPhone }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyTime" label="申请时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.applyTime }}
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
			:exportFuc="deviceLockApplyExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" >
import { configControllerGetSubdivision } from '../../api/assetList';

import { deviceLockApplyFetchList, deviceLockApplyExport } from '../../api/Lock';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';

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
	if (customerCode.value) count++;
	if (customerName.value) count++;
	if (ApplyTime.value) count++;
	if (LockTime.value) count++;
	return count ? count : '';
});
const activeName = ref('锁机列表')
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
const assetCode = ref('');
const customerCode = ref('');
const customerName = ref('');

let deptId = userInfo.deptId;
const ApplyTime = ref(null); // 申请时间
const LockTime = ref(null); // 锁机时间
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const query = ref({
	assetCode: assetCode.value,
	isApply: false,
	deptId: deptId,
	level: deptLevel,
	customerName: customerName.value,
	customerCode: customerCode.value,
	startApplyTime: '',
	endApplyTime: '',
	startLockTime: '',
	endLockTime: '',
});

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	isApply: false,
	assetCode: assetCode.value,
	deptId: deptId,
	level: deptLevel,
	customerName: customerName.value,
	customerCode: customerCode.value,
	startApplyTime: '',
	endApplyTime: '',
	startLockTime: '',
	endLockTime: '',
});
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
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
		listQuery.value.deptId = organization1.value;
		listQuery.value.level = deptLevel1.value;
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
const getDeviceLockApplyFetchList = async () => {
	loading.value = true;
	
	const data = await deviceLockApplyFetchList(listQuery.value);
	console.log('ssssssssssssssssss', data.data.records);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		listQuery.value.assetCode = assetCode.value;
		listQuery.value.customerCode = customerCode.value;
		listQuery.value.customerName = customerName.value;
		listQuery.value.startApplyTime = ApplyTime.value ? ApplyTime.value[0] : '';
		listQuery.value.endApplyTime = ApplyTime.value ? ApplyTime.value[1] : '';
		listQuery.value.startLockTime = LockTime.value ? LockTime.value[0] : '';
		listQuery.value.endLockTime = LockTime.value ? LockTime.value[1] : '';

		query.value.assetCode = assetCode.value;
		query.value.customerCode = customerCode.value;
		query.value.customerName = customerName.value;
		query.value.deptId = listQuery.value.deptId;
		query.value.level = listQuery.value.level;
		query.value.startApplyTime = ApplyTime.value ? ApplyTime.value[0] : '';
		query.value.endApplyTime = ApplyTime.value ? ApplyTime.value[1] : '';
		query.value.startLockTime = LockTime.value ? LockTime.value[0] : '';
		query.value.endLockTime = LockTime.value ? LockTime.value[1] : '';

		getDeviceLockApplyFetchList();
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
		assetCode.value = '';
		customerCode.value = '';
		customerName.value = '';
		ApplyTime.value = null;
		LockTime.value = null;
		query.value.deptId = listQuery.value.deptId;
		query.value.level = deptLevel;
		clickSearch();
	}
};
const handleClick = (e:any) => {
	activeName.value = e.props.label
	if(e.props.label === '锁机列表') {
		router.push({
			path: '/inventory/LockList',
			
		});
	} else {
		router.push({
			path: '/inventory/LockRequest',
			
		});
	}
	
}
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
onMounted(() => {
	getinfo();
	getDeviceLockApplyFetchList();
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
		getDeviceLockApplyFetchList();
	}
};
const handleCurrentChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = val;
		getDeviceLockApplyFetchList();
	}
};
const firstPage = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		getDeviceLockApplyFetchList();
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
			getDeviceLockApplyFetchList();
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
		' ' +
		'锁机列表.xls';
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
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
:deep .el-tabs__item {
	font-size: 22px !important;
	font-weight: bold;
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
