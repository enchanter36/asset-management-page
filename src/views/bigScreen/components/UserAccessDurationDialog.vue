<template>
	<el-dialog v-model="visible" class="user-access-duration-dialog" width="60vw" append-to-body :close-on-click-modal="false" :show-close="true">
		<template #header>
			<div class="text-24px text-#30343b font-600 leading-32px">用户访问时长看板</div>
		</template>

		<div class="px-4px pb-2px">
			<div class="user-access-filters mb-18px flex items-start justify-between gap-12px">
				<div class="flex flex-wrap items-center gap-12px">
					<el-date-picker v-model="filters.statDate" class="!w-150px" type="date" value-format="YYYY-MM-DD" :clearable="false" />
					<el-cascader
						v-model="filters.deptPath"
						:options="deptTreeOptions"
						:props="deptCascaderProps"
						class="!w-180px"
						placeholder="选择组织"
						:show-all-levels="false"
						filterable
						clearable
						@change="handleDeptChange"
					/>
					<el-select v-model="filters.roleId" class="!w-140px" placeholder="选择角色" :clearable="true" :loading="rolesLoading" filterable>
						<el-option v-for="item in roleOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-button type="primary" @click="searchRecords">查询</el-button>
					<el-button @click="resetFilters">重置</el-button>
				</div>
				<el-button class="shrink-0" type="primary" :loading="exporting" @click="exportRecords">导出</el-button>
			</div>

			<el-table
				v-loading="tableLoading"
				:data="tableData"
				style="width: 100%"
				height="55vh"
				border
				header-cell-class-name="user-access-table-header"
				:header-cell-style="fixedColumnCellStyle"
				:cell-style="fixedColumnCellStyle"
			>
				<el-table-column resizable prop="name" show-overflow-tooltip label="姓名" min-width="110" fixed="left" />
				<el-table-column
					resizable
					prop="roleName"
					label="角色"
					width="160"
					fixed="left"
					class-name="user-access-nowrap"
					label-class-name="user-access-nowrap"
				/>
				<el-table-column resizable prop="loginAccount" label="登录账号" min-width="220" />
				<el-table-column
					resizable
					prop="userCode"
					label="网点通人员编码"
					width="220"
					class-name="user-access-nowrap"
					label-class-name="user-access-nowrap"
				/>
				<el-table-column resizable prop="theater" label="战区" min-width="160" />
				<el-table-column resizable prop="region" label="大区" min-width="160" />
				<el-table-column resizable prop="businessDept" label="营业部" min-width="160" />
				<el-table-column resizable prop="salesOffice" label="营业所" min-width="160" />
				<el-table-column
					prop="dailyAccessDuration"
					label="当日累计访问时长（分钟）"
					min-width="210"
					resizable
					class-name="user-access-nowrap"
					label-class-name="user-access-nowrap"
				/>
				<el-table-column
					prop="dailyAccessCount"
					label="当日累计访问次数"
					min-width="160"
					resizable
					class-name="user-access-nowrap"
					label-class-name="user-access-nowrap"
				/>
				<el-table-column resizable prop="statDate" label="时间" min-width="160" class-name="user-access-nowrap" label-class-name="user-access-nowrap" />
			</el-table>

			<div class="mt-18px flex justify-end">
				<el-pagination
					v-model:current-page="pagination.pageNum"
					v-model:page-size="pagination.pageSize"
					:page-sizes="[10, 15, 20]"
					:total="pagination.total"
					layout="prev, pager, next, sizes"
					background
					@current-change="fetchRecords"
					@size-change="handleSizeChange"
				/>
			</div>
		</div>
	</el-dialog>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';
import { ElMessage, type CascaderProps } from 'element-plus';
import { configControllerGetDeptTree } from '/@/api/common';
import { exportDashboardAccessDurationApi, fetchDashboardAccessDurationPageApi, type DashboardAccessDurationParams } from '/@/api/dashboardAccess';
import { fetchAllRolesApi } from '/@/api/user';
import utils from '/@/utils';
import { Local } from '/@/utils/storage';

interface RoleOption {
	label: string;
	value: number;
}

interface AccessDurationRecord {
	name: string;
	roleName: string;
	loginAccount: string;
	userCode: string;
	theater: string;
	region: string;
	businessDept: string;
	salesOffice: string;
	dailyAccessDuration: number | string;
	dailyAccessCount: number | string;
	statDate: string;
}

const fixedColumnCellStyle = ({ columnIndex }: { columnIndex: number }) => (columnIndex < 2 ? { backgroundColor: '#f5f5e8' } : {});

const props = defineProps<{ modelValue: boolean }>();
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const visible = computed({
	get: () => props.modelValue,
	set: (value: boolean) => emit('update:modelValue', value),
});

const defaultStatDate = () => dayjs().subtract(1, 'day').format('YYYY-MM-DD');
const defaultDeptId = Local.get('userInfo')?.deptId ?? null;
const deptCascaderProps: CascaderProps = {
	emitPath: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos',
};
const filters = reactive({
	statDate: defaultStatDate() as string | null,
	deptPath: [] as number[],
	deptId: defaultDeptId as number | null,
	roleId: null as number | null,
});
const pagination = reactive({ pageNum: 1, pageSize: 15, total: 0 });
const deptTreeOptions = ref<any[]>([]);
const roleOptions = ref<RoleOption[]>([]);
const tableData = ref<AccessDurationRecord[]>([]);
const tableLoading = ref(false);
const rolesLoading = ref(false);
const exporting = ref(false);

const getRecordValue = (record: Record<string, any>, keys: string[]) => {
	for (const key of keys) {
		const value = record[key];
		if (value !== undefined && value !== null && value !== '') return value;
	}
	return '--';
};

const mapRecord = (record: Record<string, any>): AccessDurationRecord => ({
	name: getRecordValue(record, ['name', 'userName', 'realName']),
	roleName: getRecordValue(record, ['roleName', 'role']),
	loginAccount: getRecordValue(record, ['loginAccount', 'account', 'username']),
	userCode: getRecordValue(record, ['userCode', 'employeeCode', 'userId']),
	theater: getRecordValue(record, ['regionName']),
	region: getRecordValue(record, ['partitionName']),
	businessDept: getRecordValue(record, ['departmentName']),
	salesOffice: getRecordValue(record, ['officeName']),
	dailyAccessDuration: getRecordValue(record, ['totalDurationMinutes']),
	dailyAccessCount: getRecordValue(record, ['visitCount']),
	statDate: getRecordValue(record, ['statDate', 'date']),
});

const buildRequestParams = (): DashboardAccessDurationParams => ({
	pageNum: pagination.pageNum,
	pageSize: pagination.pageSize,
	...(filters.deptId !== null ? { deptId: filters.deptId } : {}),
	...(filters.roleId !== null ? { roleId: filters.roleId } : {}),
	...(filters.statDate ? { statDate: filters.statDate } : {}),
});

const fetchDeptTree = async () => {
	const { data } = await configControllerGetDeptTree({ deptName: '' });
	deptTreeOptions.value = data || [];
};

const fetchRoles = async () => {
	rolesLoading.value = true;
	try {
		const { data } = await fetchAllRolesApi();
		roleOptions.value = (data || []).map((item: Record<string, any>) => ({
			label: String(item.roleName ?? item.name ?? item.label),
			value: Number(item.id ?? item.roleId ?? item.value),
		}));
	} finally {
		rolesLoading.value = false;
	}
};

const fetchRecords = async () => {
	tableLoading.value = true;
	try {
		const { data } = await fetchDashboardAccessDurationPageApi(buildRequestParams());
		const records = data?.records ?? data?.rows ?? data?.list ?? [];
		tableData.value = records.map(mapRecord);
		pagination.total = Number(data?.total ?? data?.totalCount ?? 0);
	} finally {
		tableLoading.value = false;
	}
};

const handleDeptChange = (value: number[] | null) => {
	filters.deptId = value?.[value.length - 1] ?? defaultDeptId;
};

const searchRecords = () => {
	pagination.pageNum = 1;
	void fetchRecords();
};

const handleSizeChange = () => {
	pagination.pageNum = 1;
	void fetchRecords();
};

const resetFilters = () => {
	filters.statDate = defaultStatDate();
	filters.deptPath = [];
	filters.deptId = defaultDeptId;
	filters.roleId = null;
	pagination.pageNum = 1;
	void fetchRecords();
};

const exportRecords = async () => {
	exporting.value = true;
	try {
		const data = await exportDashboardAccessDurationApi(buildRequestParams());
		utils.exportDocument(data, `用户访问时长看板_${filters.statDate || '全部'}.xlsx`);
		ElMessage.success('导出成功');
	} finally {
		exporting.value = false;
	}
};

watch(visible, (isVisible) => {
	if (!isVisible) return;
	if (deptTreeOptions.value.length === 0) void fetchDeptTree();
	if (roleOptions.value.length === 0) void fetchRoles();
	void fetchRecords();
});
</script>

<style lang="scss" scoped>
:deep(.user-access-duration-dialog) {
	border-radius: 10px;
	overflow: hidden;

	.el-dialog__header {
		margin-right: 0;
		padding: 24px 40px;
		border-bottom: 1px solid #e6eaf1;
	}

	.el-dialog__headerbtn {
		top: 26px;
		right: 28px;
	}

	.el-dialog__body {
		padding: 18px 40px 28px;
	}

	.el-table {
		--el-table-border-color: #e8ebf1;
		--el-table-header-bg-color: #f4f6fa;
		--el-table-row-hover-bg-color: #f7f9fd;
		color: #31343a;
	}

	.el-table__cell {
		padding: 12px 0;
	}

	.el-table__cell.user-access-nowrap .cell {
		white-space: nowrap;
	}

	.user-access-table-header {
		color: #24282f;
		font-weight: 600;
	}

	.el-pagination.is-background .el-pager li.is-active {
		background-color: #4977ef;
	}
}
</style>
