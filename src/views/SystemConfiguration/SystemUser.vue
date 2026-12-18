<template>
	<div>
		<div class="flex justify-between align-content page-header">
			<div class="title">系统用户</div>
			<div>
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="showSearch = true">筛选</el-button>
					</el-badge>
					<el-button
						type="primary"
						class="m-1"
						@click="
							() => {
								if (total > 4000) {
									showTips = true;
								} else {
									showExport = true;
								}
							}
						"
						v-if="userInfo.roleIds.includes(1)"
					>
						导出
					</el-button>
				</div>
		</div>
		<!-- <PageMain>
			<el-row justify="end">
				<div>
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="showSearch = true">筛选</el-button>
					</el-badge>
					<el-button
						type="primary"
						class="m-1"
						@click="
							() => {
								if (total > 4000) {
									showTips = true;
								} else {
									showExport = true;
								}
							}
						"
						v-if="userInfo.roleIds.includes(1)"
					>
						导出
					</el-button>
				</div>
			</el-row>
		</PageMain> -->
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="list"
				v-loading="loading"
				style="width: 100%"
				max-height="75vh"
			>
				<el-table-column show-overflow-tooltip type="index" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="roleName" label="角色" min-width="140" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="account" label="登录账号" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="name" label="姓名" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="mobile" label="手机号" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="enableName" label="状态" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="authFlag" label="是否实名" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="authType" label="实名类型" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部" min-width="140" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="officeName" label="营业所" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="210" align="center" />
				<el-table-column show-overflow-tooltip prop="updateAt" label="更新时间" min-width="210" align="center" />
				<el-table-column show-overflow-tooltip label="操作" min-width="120" align="center" fixed="right">
					<template #default="scope">
						<el-button link type="primary" @click="edit(scope)">重置密码</el-button>
					</template>
				</el-table-column>
			</el-table>
			<div v-if="list.length > 0" class="pagination-container">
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
					<button type="button" class="btn-prev" @click="handleCurrentChange(1)">
						<span>首页</span>
					</button>
				</el-pagination>
			</div>
		</PageMain>
		<el-drawer v-model="showSearch" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="showSearch = false">
			<div class="drawer-body">
				<el-form class="form-box" label-position="top" label-width="auto">
					<el-form-item v-if="organization2Show" label="战区">
						<el-select v-model="listQuery.regionId" clearable placeholder="选择战区" filterable @change="orgChange($event, '大区')">
							<el-option v-for="item in organization2Options" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item v-if="organization3Show" label="大区">
						<el-select v-model="listQuery.partitionId" clearable placeholder="选择大区" filterable @change="orgChange($event, '营业部')">
							<el-option v-for="item in organization3Options" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item v-if="organization4Show" label="营业部">
						<el-select v-model="listQuery.departmentId" clearable placeholder="选择营业部" filterable @change="orgChange($event, '营业所')">
							<el-option v-for="item in organization4Options" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item v-if="organization5Show" label="营业所">
						<el-select v-model="listQuery.officeId" clearable placeholder="选择营业所" filterable>
							<el-option v-for="item in organization5Options" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item label="角色">
						<el-select v-model="listQuery.roleId" clearable placeholder="选择角色" filterable>
							<el-option v-for="item in roles" :key="item.id" :label="item.name" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item label="登录账号">
						<el-input v-model="listQuery.account" placeholder="请填写登录账号" />
					</el-form-item>
					<el-form-item label="姓名">
						<el-input v-model="listQuery.username" placeholder="请填写姓名" />
					</el-form-item>
					<el-form-item label="手机号">
						<el-input v-model="listQuery.mobile" placeholder="请填写手机号" type="number" />
					</el-form-item>
					<el-form-item label="实名类型">
						<el-select v-model="listQuery.authType" clearable placeholder="选择角色" filterable>
							<el-option label="不限" value="null" />
							<el-option label="企业" :value="1" />
							<el-option label="个人" :value="2" />
							<el-option label="未实名" :value="3" />
						</el-select>
					</el-form-item>
					<el-form-item label="状态">
						<el-select v-model="listQuery.enable" clearable placeholder="选择状态" filterable>
							<el-option label="禁用" :value="1" />
							<el-option label="启用" :value="0" />
						</el-select>
					</el-form-item>
				</el-form>
				<div class="drawer-footer">
					<el-button type="primary" @click="fetchUserList">查询</el-button>
					<el-button type="info" @click="reset">重置</el-button>
				</div>
			</div>
		</el-drawer>
		<ExportModal
			v-if="showExport"
			name="AMS系统用户.xls"
			:query="listQuery"
			:exportFuc="userExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog center v-model="resetVisible" title="重置密码" width="500">
			<div>
				您确认要对
				<span class="text-red-600">{{ resetForm.roleName }}{{ resetForm.name }}</span>
				登录账号
				<span class="text-red-600">{{ resetForm.account }}</span>
				的密码进行重置吗?
			</div>
			<div>
				重置后的密码为 <span class="text-red-600 text-20px ml-5">{{ resetForm.defaultPassword }}</span>
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button
						@click="
							() => {
								resetVisible = false;
								resetForm = {};
							}
						"
					>
						取消
					</el-button>
					<el-button type="primary" @click="submit"> 确定重置 </el-button>
				</div>
			</template>
		</el-dialog>
		<el-dialog v-model="showTips" title="提示" width="500">
			数据超过4000条,请增加筛选条件后再导出
			<template #footer>
				<div class="dialog-footer">
					<el-button type="primary" @click="showTips = false"> 确认 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="系统用户">
import { fetchUserListApi, userExport, fetchAllRolesApi, resetPasswordApi } from '/@/api/user';
import { configControllerGetSubdivision } from '/@/api/assetList';
import { Local } from '/@/utils/storage';
import { ElMessage } from 'element-plus';

class Initialization {
	/**
	 * 用户查询参数
	 */
	/**
	 * 登录账号
	 */
	account?: string = '';
	/**
	 * 实名类型 null:不限 1:企业 2:个人 3:未实名
	 */
	authType?: number | null = null;
	/**
	 * 营业部id
	 */
	departmentId?: number;
	/**
	 * 是否启用 0:启用 1:禁用 null:不限
	 */
	enable?: number | null = 0;
	/**
	 * 手机号
	 */
	mobile?: string = '';
	/**
	 * 营业所id
	 */
	officeId?: number | null = null;
	/**
	 * 页码
	 */
	pageNum?: number = 1;
	/**
	 * 每页条数
	 */
	pageSize?: number = 20;
	/**
	 * 大区id
	 */
	partitionId?: number;
	/**
	 * 战区id
	 */
	regionId?: number | null = null;
	/**
	 * 角色id
	 */
	roleId?: number | null = null;
	/**
	 * 用户姓名
	 */
	username?: string;
}

class resetFormI {
	account?: string = '';
	password?: string = '';
}

const listQuery = ref(new Initialization());
const resetForm = ref<any>({});
const resetVisible = ref<boolean>(false);
const showExport = ref<boolean>(false);
const showSearch = ref<boolean>(false);
const list = ref<any>([]);
const total = ref<number>(0);
const showTips = ref<boolean>(false);
const userInfo = Local.get('userInfo');
const loading = ref<boolean>(false);
const organization2Show = ref(true);
const organization3Show = ref(false);
const organization4Show = ref(false);
const organization5Show = ref(false);
const organization2Options = ref<any>([]);
const organization3Options = ref<any>([]);
const organization4Options = ref<any>([]);
const organization5Options = ref<any>([]);
const roles = ref<any>([]);

const badges = computed(() => {
	let nonEmptyCount = 0;
	for (const key in listQuery.value) {
		if (listQuery.value.hasOwnProperty(key)) {
			const value = listQuery.value[key];
			if (
				value !== null &&
				value !== undefined &&
				(Array.isArray(value) ? value.length > 0 : value !== '') &&
				key !== 'pageNum' &&
				key !== 'pageSize'
			) {
				nonEmptyCount++;
			}
		}
	}
	return nonEmptyCount;
});

const handleCurrentChange = (val: number) => {
	listQuery.value.pageNum = val;
	fetchUserList();
};

const submit = async () => {
	// if (!resetForm.value.password) {
	// 	ElMessage.error('请输入密码');
	// 	return false;
	// }
	resetVisible.value = false;
	let { defaultPassword: password, account } = resetForm.value;
	const data = await resetPasswordApi({ password, account });
	if (data.success) {
		ElMessage.success(data.data);
	} else {
		ElMessage.error(data.data);
	}
	fetchUserList();
};

const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	fetchUserList();
};

const edit = (data: any) => {
	resetForm.value = data.row;
	resetVisible.value = true;
};

const fetchUserList = async () => {
	loading.value = true;
	showSearch.value = false;
	const { data } = await fetchUserListApi(listQuery.value);
	loading.value = false;
	total.value = data.total;
	list.value = data.rows;
};
fetchUserList();

const reset = () => {
	Object.assign(listQuery.value, new Initialization());
	organization3Show.value = organization4Show.value = organization5Show.value = false;
	organization3Options.value = organization4Options.value = organization5Options.value = [];
	fetchUserList();
};

const orgChange = async (e: any, name: string) => {
	if (e) {
		if (name === '大区') {
			organization3Show.value = true;
		} else if (name === '营业部') {
			organization4Show.value = true;
		} else if (name === '营业所') {
			organization5Show.value = true;
		}
		fetchSubdivision(name);
	} else {
		if (name === '大区') {
			organization3Show.value = organization4Show.value = organization5Show.value = false;
		} else if (name === '营业部') {
			organization4Show.value = organization5Show.value = false;
		} else if (name === '营业所') {
			organization5Show.value = false;
		}
	}
};

const fetchSubdivision = async (name: any = '战区') => {
	let id: number | null = null;
	if (name === '战区') {
		id = Local.get('userInfo').deptId as number;
	} else if (name === '大区') {
		id = listQuery.value.regionId as number;
	} else if (name === '营业部') {
		id = listQuery.value.partitionId as number;
	} else if (name === '营业所') {
		id = listQuery.value.departmentId as number;
	}
	const { data } = await configControllerGetSubdivision({ id });
	if (name === '战区') {
		organization2Options.value = data;
	} else if (name === '大区') {
		organization3Options.value = data;
	} else if (name === '营业部') {
		organization4Options.value = data;
	} else if (name === '营业所') {
		organization5Options.value = data;
	}
};
fetchSubdivision();

const fetchAllRoles = async () => {
	const { data } = await fetchAllRolesApi();
	roles.value = data;
};
fetchAllRoles();
</script>

<style lang="scss" scoped>
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
.auto-width-select .el-select-dropdown {
	width: auto !important;
}
.page-header {
	padding: 20px 20px 0 20px;
	font-size: 28px;
	font-weight: bold;
	display: flex;
	align-items: center;
	.title {
		font-size: 22px;
		font-weight: bold;
		margin-right: 10px;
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
