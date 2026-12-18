<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">
				<span>经销商默认押金</span>
				<span class="text-sm ml-10px text-gray-500"
					>*当不存在【经销商特例押金配置】时，操作(押金清算、设备借用、退机申请)获取设备对应采购年份的不同设备年限的经销商押金</span
				>
			</div>
			<div>
				<el-button v-if="role.includes(14) || role.includes(1)" @click="router.push('/defaultDeposit/create')" type="primary" class="m-1">新建</el-button>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="showExport = true">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="采购年份">
							<el-select v-model="listQuery.purchaseYear" clearable placeholder="选择采购年份">
								<el-option v-for="item in yearsArr" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item label="规格型号">
							<el-select v-model="listQuery.devSpecification" clearable placeholder="选择规格型号" filterable>
								<el-option v-for="item in devSpecificationArr" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="fetchDefaultDeposit">查询</el-button>
						<el-button type="info" @click="reset">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</div>
		<PageMain class="page-centent">
			<el-table
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="list"
				style="width: 100%"
				max-height="75vh"
			>
				<!-- <el-table-column type="index" :index="fetchIndex" label="序号" min-width="80" align="center" show-overflow-tooltip> </el-table-column> -->

				<el-table-column prop="purchaseYear" label="采购年份" min-width="140" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.purchaseYear == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.purchaseYear }}
					</template>
				</el-table-column>
				<el-table-column prop="devSpecification" label="规格型号" min-width="200" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column prop="deposit" label="押金(元)" min-width="150" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.deposit == undefined" style="width: 20%; margin-left: 40%" />
						<span v-if="!scope.row.edit">{{ scope.row.deposit }}</span>
						<el-input-number
							v-else
							:precision="0"
							v-model="scope.row[scope.column.property]"
							:min="0"
							style="max-width: 100px"
							controls-position="right"
						>
						</el-input-number>
					</template>
				</el-table-column>
				<el-table-column prop="oneYearDeposit" label="1年机(元)" min-width="150" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.oneYearDeposit == undefined" style="width: 20%; margin-left: 40%" />
						<span v-if="!scope.row.edit">{{ scope.row[scope.column.property] }}</span>
						<el-input-number
							v-else
							:precision="0"
							v-model="scope.row[scope.column.property]"
							:min="0"
							style="max-width: 100px"
							controls-position="right"
						>
						</el-input-number>
					</template>
				</el-table-column>
				<el-table-column prop="twoYearDeposit" label="2年机(元)" min-width="150" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.twoYearDeposit == undefined" style="width: 20%; margin-left: 40%" />
						<span v-if="!scope.row.edit">{{ scope.row[scope.column.property] }}</span>
						<el-input-number
							v-else
							:precision="0"
							v-model="scope.row[scope.column.property]"
							:min="0"
							style="max-width: 100px"
							controls-position="right"
						>
						</el-input-number>
					</template>
				</el-table-column>
				<el-table-column prop="threeYearDeposit" label="3年机(元)" min-width="150" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.threeYearDeposit == undefined" style="width: 20%; margin-left: 40%" />
						<span v-if="!scope.row.edit">{{ scope.row[scope.column.property] }}</span>
						<el-input-number
							v-else
							:precision="0"
							v-model="scope.row[scope.column.property]"
							:min="0"
							style="max-width: 100px"
							controls-position="right"
						>
						</el-input-number>
					</template>
				</el-table-column>
				<el-table-column prop="fourYearDeposit" label="4年机(元)" min-width="150" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.fourYearDeposit == undefined" style="width: 20%; margin-left: 40%" />
						<span v-if="!scope.row.edit">{{ scope.row[scope.column.property] }}</span>
						<el-input-number
							v-else
							:precision="0"
							v-model="scope.row[scope.column.property]"
							:min="0"
							style="max-width: 100px"
							controls-position="right"
						>
						</el-input-number>
					</template>
				</el-table-column>
				<el-table-column prop="otherDeposit" label="其他机(元)" min-width="150" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.otherDeposit == undefined" style="width: 20%; margin-left: 40%" />
						<span v-if="!scope.row.edit">{{ scope.row[scope.column.property] }}</span>
						<el-input-number
							v-else
							:precision="0"
							v-model="scope.row[scope.column.property]"
							:min="0"
							style="max-width: 100px"
							controls-position="right"
						>
						</el-input-number>
					</template>
				</el-table-column>
				<el-table-column prop="updateAt" label="修改时间" min-width="220" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.updateAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.updateAt }}
					</template>
				</el-table-column>
				<el-table-column prop="updateByName" label="修改人" min-width="150" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-divider v-if="scope.row.updateByName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.updateByName }}
					</template>
				</el-table-column>
				<el-table-column prop="applyName" label="操作" min-width="180" align="center" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="role.some((num) => num === 1 || num === 14)">
							<el-button @click="editRow(scope)" v-if="!scope.row.edit" type="text" class="look-button">修改</el-button>
							<div v-else>
								<el-button type="text" class="look-button" @click="editDefaultDeposit(scope.row)">确认</el-button>
								<el-button type="text" class="look-button" @click="fetchDefaultDeposit">取消</el-button>
							</div>
						</div>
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
		<ExportModal
			v-if="showExport"
			name="经销商默认押金.xls"
			:query="listQuery"
			:exportFuc="exportDefaultDepositApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="默认押金配置列表">
import { configControllerAmsConfigSpecification } from '/@/api/PurchasingManagement';
import { fetchDefaultDepositApi, exportDefaultDepositApi, editDefaultDepositApi } from '/@/api/deposit';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Local } from '../../utils/storage';

class Initialization {
	devSpecification?: string = '';
	purchaseYear?: string = new Date().getFullYear().toString();
	pageNum?: number = 1;
	pageSize?: number = 20;
}

const router = useRouter();
const showExport = ref<boolean>(false);
const drawerShow = ref<boolean>(false);
const total = ref<number>(0);
const loading = ref(false);
const editRowIndex = ref(0);
const devSpecificationArr = ref<any>([]);
const yearsArr = ref<any>([]);
const listQuery = ref(new Initialization());
const list = ref([]);
const role = Local.get('userInfo').roleIds;

const hasEdit = computed(() => {
	return list.value.some((item) => item.edit);
});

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
				key !== 'pageSize' &&
				key !== 'type'
			) {
				nonEmptyCount++;
			}
		}
	}
	return nonEmptyCount;
});

const fetchYears = () => {
	const currentYear = new Date().getFullYear();
	const nextYear = currentYear + 1;
	for (let year = 2025; year <= nextYear; year++) {
		yearsArr.value.push(year.toString());
	}
};
fetchYears();

const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	fetchDefaultDeposit();
};

const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	fetchDefaultDeposit();
};

const fetchConfigControllerAmsConfigSpecification = async () => {
	const { data } = await configControllerAmsConfigSpecification();
	devSpecificationArr.value = data;
};
fetchConfigControllerAmsConfigSpecification();

const fetchDefaultDeposit = async () => {
	loading.value = true;
	const data = await fetchDefaultDepositApi(listQuery.value);
	data.data.rows.map((item) => (item.edit = false));
	list.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};
fetchDefaultDeposit();

const editDefaultDeposit = async (d: any) => {
	const data = await editDefaultDepositApi(d);
	ElMessage.success(data.message);
	fetchDefaultDeposit()
};

const editRow = (d: any) => {
	console.log(hasEdit.value);
	if (hasEdit.value) {
		ElMessageBox.confirm('是否放弃当前正在编辑的押金?', '提示', {
			confirmButtonText: '是',
			cancelButtonText: '否',
			type: 'warning',
		})
			.then(() => {
				const index = list.value.findIndex((item) => item.edit === true);
				if (index !== -1) list.value[index].edit = false;
				d.row.edit = true;
			})
			.catch(() => {});
	} else {
		d.row.edit = true;
	}
};

const reset = () => {
	Object.assign(listQuery.value, new Initialization());
	fetchDefaultDeposit();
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
.look-button {
	color: #0091ff;
	cursor: pointer;
}
</style>
