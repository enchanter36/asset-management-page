<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">
				<el-tabs v-model="activeName" class="demo-tabs" @tab-change="clickTab">
					<el-tab-pane label="组织架构SFA" name="组织架构SFA"></el-tab-pane>
					<el-tab-pane label="组织架构NC(若无法修改请联系冰箱管理组协调完善网点通的营业部编号)" name="组织架构NC"></el-tab-pane>
					
				</el-tabs>
			</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]" >
					<el-button class="m-1" @click="clickShaiXuanButton()">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						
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
						<el-form-item v-if="organization5Show && (activeName == '组织架构SFA')" label="选择营业所">
							<el-select v-model="organization5" clearable placeholder="选择营业所" filterable @change="organization5Change">
								<el-option v-for="item in organization5Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>

						<el-form-item v-if="activeName == '组织架构NC'" label="结算中心">
							<el-select v-model="listQuery.costCenterCode" clearable placeholder="结算中心">
								<el-option v-for="item in costCenterCodeOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="activeName == '组织架构SFA'" label="层级">
							<el-select v-model="listQuery.deptLevel" clearable placeholder="层级">
								<el-option v-for="item in deptLevelOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="状态">
							<el-select v-model="listQuery.state" placeholder="状态">
								<el-option v-for="item in stateOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="数据异常">
							<el-select v-model="listQuery.exceptionFlag" clearable placeholder="数据异常">
								<el-option v-for="item in exceptionFlagOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						
						<el-form-item label="更新时间">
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
		<PageMain class="page-centent" v-if="activeName == '组织架构SFA'">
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
				<el-table-column show-overflow-tooltip prop="regionCode" label="战区编号" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.regionCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="regionName" label="战区名称" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.regionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionCode" label="大区编号" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区名称" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentCode" label="营业部编号" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部名称" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="officeCode" label="营业所编号" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.officeCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.officeCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="officeName" label="营业所名称" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.officeName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="deptLevel" label="层级" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.deptLevel == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.deptLevel }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="state" label="状态" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.state == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.state }}
					</template>
				</el-table-column>
				
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createAt }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="updateAt" label="更新时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.updateAt }}
					</template>
				</el-table-column>
				<el-table-column fixed="right" show-overflow-tooltip label="变更记录" min-width="140" align="center">
					<template #default="scope">
						<el-button link type="primary" style="color: #0091FF;" @click="clickRowLook(scope.row)">查看</el-button>	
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
		<PageMain class="page-centent" v-if="activeName == '组织架构NC'">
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
				<el-table-column show-overflow-tooltip prop="regionCode" label="战区编号" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.regionCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="regionName" label="战区名称" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.regionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionCode" label="大区编号" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区名称" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentCode" label="营业部编号" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部名称" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementCenterCode" label="结算中心编号" min-width="150" align="center">
					<template #default="scope">
						<el-input v-if="editRowIndex == scope.$index " v-model="editableRowData.settlementCenterCode" :readonly="true"/>
						<div  v-if="editRowIndex !== scope.$index">
							<el-divider v-if="scope.row.settlementCenterCode == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.settlementCenterCode  }}</span>	
						</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="settlementCenterName" label="结算中心名称" min-width="300" align="center">
					<template #default="scope">
						<el-select
							v-if="editRowIndex == scope.$index "
							v-model="editableRowData.settlementCenterName"
							placeholder="请选择"
							size="large"
							@change="changeSettlementCenter"
							>
							<el-option
								v-for="item in costCenterCodeOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							/>
						</el-select>
						<div  v-if="editRowIndex !== scope.$index">
							<el-divider v-if="scope.row.settlementCenterName == undefined" style="width: 20%; margin-left: 40%" /> 
							<span>{{ scope.row.settlementCenterName  }}</span>	
						</div>	
						<!-- <el-divider v-if="scope.row.settlementCenterName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.settlementCenterName }} -->
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="state" label="状态" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.state == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.state }}
					</template>
				</el-table-column>
				
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createAt }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="updateBy" label="修改人" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.updateBy == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.updateBy }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="updateAt" label="更新时间" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.updateAt }}
					</template>
				</el-table-column>
				<el-table-column v-if="[1].some(item => userInfo.roleIds.includes(item)) ? true : false" fixed="right" show-overflow-tooltip label="操作" min-width="140" align="center">
					<template #default="scope">
						<el-button v-if="(editRowIndex !== scope.$index) && (scope.row.departmentCode)" link type="primary" style="color: #0091FF;" @click="handleEdit(scope.$index, scope.row)">编辑</el-button>	
						<el-button v-if="editRowIndex === scope.$index" link type="primary" style="color: #0091FF;" @click="handleSave()">确定</el-button>	
						<el-button v-if="editRowIndex === scope.$index" link type="primary" style="color: #0091FF;" @click="handleCancel()">取消</el-button>	
					</template>
				</el-table-column>
				<el-table-column fixed="right" show-overflow-tooltip prop="applyTime" label="变更记录" min-width="120" align="center">
					<template #default="scope">
						<el-button link type="primary" style="color: #0091FF;" @click="clickRowLook(scope.row)">查看</el-button>	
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
			:exportFuc="activeName == '组织架构SFA' ? configSystemDeptExportSfaDeptList : configSystemDeptExportNcDeptList"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="组织架构">
import { configControllerGetSubdivision, listEchoSettlementCenterList } from '../../api/assetList';

import { configSystemDeptGetSfaDeptList, configSystemDeptExportSfaDeptList, configSystemDeptGetNcDeptList, configSystemDeptExportNcDeptList, configSystemDeptEditCostCenter } from '../../api/systemConfiguration';
import { dayjs, ElMessage, ElMessageBox, RowJustify } from 'element-plus';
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
	if(listQuery.value.costCenterCode) count++;
	if(listQuery.value.state) count++;
	if(listQuery.value.exceptionFlag) count++;
	if(listQuery.value.deptLevel && (activeName.value == '组织架构SFA')) count++;
	if (LockTime.value) count++;
	return count ? count : '';
});
const activeName = ref('组织架构SFA')
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);
const editRowIndex = ref();
const editStatus = ref(false);
const editableRowData = ref(); //编辑行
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
const costCenterCodeOptions = ref<options[]>([]);
const stateOptions = ref([
	{
		label: '正常',
		value: '0'
	},
	{
		label: '停用',
		value: '1'
	}
])
const exceptionFlagOptions = ref([
	{
		label: '否',
		value: '0'
	},
	{
		label: '是',
		value: '1'
	}
])
const deptLevelOptions = ref([
	{
		label: '战区',
		value: '3'
	},
	{
		label: '大区',
		value: '4'
	},
	{
		label: '营业部',
		value: '5'
	},
	{
		label: '营业所',
		value: '6'
	}
])
let deptId = userInfo.deptId;

const LockTime = ref(null); // 锁机时间
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	deptId: deptId,
	level: deptLevel,
	beginDate: '',
	endDate: '',
	costCenterCode: null,
	state: '0',
	exceptionFlag: null,
	deptLevel: '6'
});
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now()
};
const getListEchoSettlementCenterList = async () => {
	const data = await listEchoSettlementCenterList()
	costCenterCodeOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res.costCenter,
			label: res.costCenterName,
		};
	});
}
const getinfo = () => {
	if (deptLevel === 2 || deptLevel === 1) {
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
const getDeptList = async () => {
	loading.value = true;
	if(activeName.value == '组织架构SFA') {
		const data = await configSystemDeptGetSfaDeptList(listQuery.value);
		tableData.value = data.data.rows;
		total.value = data.data.total;
		loading.value = false;
	} else {
		const data = await configSystemDeptGetNcDeptList(listQuery.value);
		tableData.value = data.data.rows;
		total.value = data.data.total;
		loading.value = false;
	}
	
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.beginDate = LockTime.value ? LockTime.value[0] : '';
	listQuery.value.endDate = LockTime.value ? LockTime.value[1] : '';
	handleCancel()
	drawerShow.value = false;
};
const clickResetButton = () => {
	if (deptLevel === 2 || deptLevel === 1) {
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
	LockTime.value = null;
	listQuery.value.beginDate = ''
	listQuery.value.endDate = ''
	listQuery.value.costCenterCode = null
	listQuery.value.state = '0'
	listQuery.value.exceptionFlag = null
	if(activeName.value == '组织架构SFA') {
		 listQuery.value.deptLevel = '6'
		
	}
	clickSearch();
};
const clickTab = (e:any) => {
	clickResetButton()
}
	
const changeSettlementCenter = (e:any) => {
	editableRowData.value.settlementCenterCode = costCenterCodeOptions.value.filter((item: any) => item.value === e)[0].value;
}
const clickRowLook = (val:any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		let data = val
		data.activeName = activeName.value
		router.push({
			path: '/systemConfiguration/Organization/ChangeRecord',
			query: {
				rows: JSON.stringify(data)
			},
			
		});
	}

	
}
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
onMounted(() => {
	getinfo();
	getDeptList();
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
		getDeptList();
	}
};
const handleCurrentChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = val;
		getDeptList();
	}
};
const firstPage = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		getDeptList();
	}
};
const clickShaiXuanButton = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		drawerShow.value = true;
	}
}
const clickExport = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		showExport.value = true;
	}
};
const handleEdit = (index: any,row: any) => {
	if(editStatus.value) {
		isEditRowSave();
	} else {
		console.log('row', row)
		editableRowData.value = row
		editRowIndex.value = index;
		editStatus.value = true;
	}
	
}
const handleSave = () => {
	ElMessageBox.confirm('成本中心变更后未确认完成的费用结算会在次日更新，已确认的不会进行变更。是否确认调整结算中心?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	}).then(() => {
		configSystemDeptEditCostCenter({departmentCode: editableRowData.value.departmentCode,costCenterCode: editableRowData.value.settlementCenterCode}).then(res => {
			handleCancel()
			ElMessage({
				message: '修改成功',
				type: 'success',
			})
		})
	}).catch(() => {handleCancel()});
	
}
const handleCancel = () => {
	editRowIndex.value = -1;
	editStatus.value = false;
	editableRowData.value = {}
	listQuery.value.pageNum = 1;
	tableData.value = []
	getDeptList();
}
const isEditRowSave = () => {
	ElMessageBox.confirm('是否放弃当前正在编辑的' + activeName.value + '?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			editRowIndex.value = -1;
			editStatus.value = false;
			listQuery.value.pageNum = 1;
			getDeptList();
		})
		.catch(() => {});
};
const exportModalName = () => {
	let name = '';
	name += 'AMS' + activeName.value + '.xls';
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
		display: flex;
		align-items: center;
		height: 40px;
		line-height: 40px;
		margin-right: 10px;
		font-size: 22px;
		font-weight: bold;
		.tishi {
			padding-bottom: 15px;
		}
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
