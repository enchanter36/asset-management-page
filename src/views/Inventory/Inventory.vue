<template>
	<div>
		<div class="flex justify-between align-content page-header">
			<div class="title">盘点管理报表</div>
			<el-radio-group v-model="tabPosition" @change="changeListData">
				<el-radio-button label="list">汇总</el-radio-button>
				<el-radio-button label="detail">明细</el-radio-button>
			</el-radio-group>
		</div>
		<div v-if="tabPosition === 'list'">
			<PageMain>
				<el-row>
					<el-col :span="18">
						<el-select v-model="listQuery.hierarchy" class="m-1 !w-150px" @change="fetchList">
							<el-option label="战区" :value="1"> </el-option>
							<el-option label="大区" :value="2"> </el-option>
							<el-option label="营业部" :value="3"> </el-option>
							<el-option label="营业所" :value="4"> </el-option>
							<el-option label="业代" :value="5"> </el-option>
						</el-select>
						<!-- <el-cascader :props="props" :show-all-levels="false" v-model="orgId" clearable /> -->
						<el-date-picker
							value-format="YYYY-MM"
							type="month"
							:disabled-date="disabledDate"
							@change="
								() => {
									fetchSummaryList();
								}
							"
							:clearable="false"
							v-model="listQuery.month"
							class="m-1 !w-50"
							placeholder="选择月"
						>
						</el-date-picker>
						<el-button type="primary" class="m-1" @click="fetchList()">查询</el-button>
						<el-button type="info" class="m-1" @click="reset">重置</el-button>
					</el-col>
					<el-col :span="6" align="right">
						<el-button type="primary" class="m-1" @click="clickExport"> 导出 </el-button>
					</el-col>
				</el-row>
			</PageMain>
			<PageMain class="page-centent">
				<el-table
					border
					:cell-style="{ height: '35px', padding: '0', fontWeight: 600, color: '#909399' }"
					:header-cell-style="headerRowStyle"
					:data="tableData"
					:row-key="(row) => row.id"
					v-loading="loading"
					style="width: 100%"
					id="invest"
					:max-height="'calc(100vh - ' + offsetTop + ')'"
				>
					<el-table-column show-overflow-tooltip label="" fixed>
						<el-table-column
							show-overflow-tooltip
							v-for="item in colList"
							:label="item.label"
							:prop="item.prop"
							:key="item.prop"
							min-width="120"
							align="center"
						></el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="本月盘点" align="center">
						<el-table-column show-overflow-tooltip label="上旬" align="center">
							<el-table-column show-overflow-tooltip label="在店数量（台）" prop="inShopNumTop" min-width="140" align="center"></el-table-column>
							<el-table-column show-overflow-tooltip label="在线（台）" prop="onlineNumTop" min-width="130" align="center"></el-table-column>
							<el-table-column show-overflow-tooltip label="离线（台）" prop="offlineNumTop" min-width="130" align="center"></el-table-column>
							<el-table-column show-overflow-tooltip label="达成率（%）" prop="achieveRatioTop" min-width="130" align="center"></el-table-column>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="中旬" align="center">
							<el-table-column show-overflow-tooltip label="在店数量（台）" prop="inShopNumMiddle" min-width="140" align="center"></el-table-column>
							<el-table-column show-overflow-tooltip label="在线（台）" prop="onlineNumMiddle" min-width="130" align="center"></el-table-column>
							<el-table-column show-overflow-tooltip label="离线（台）" prop="offlineNumMiddle" min-width="130" align="center"></el-table-column>
							<el-table-column show-overflow-tooltip label="达成率（%）" prop="achieveRatioMiddle" min-width="130" align="center"></el-table-column>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="下旬" align="center">
							<el-table-column show-overflow-tooltip label="在店数量（台）" prop="inShopNumBottom" min-width="140" align="center"></el-table-column>
							<el-table-column show-overflow-tooltip label="在线（台）" prop="onlineNumBottom" min-width="130" align="center"></el-table-column>
							<el-table-column show-overflow-tooltip label="离线（台）" prop="offlineNumBottom" min-width="130" align="center"></el-table-column>
							<el-table-column show-overflow-tooltip label="达成率（%）" prop="achieveRatioBottom" min-width="130" align="center"></el-table-column>
						</el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="上月盘点" align="center">
						<el-table-column show-overflow-tooltip label="上旬" align="center">
							<el-table-column
								show-overflow-tooltip
								label="在店数量（台）"
								prop="inShopNumTopLastMonth"
								min-width="140"
								align="center"
							></el-table-column>
							<el-table-column show-overflow-tooltip label="在线（台）" prop="onlineNumTopLastMonth" min-width="130" align="center"></el-table-column>
							<el-table-column
								show-overflow-tooltip
								label="离线（台）"
								prop="offlineNumTopLastMonth"
								min-width="130"
								align="center"
							></el-table-column>
							<el-table-column
								show-overflow-tooltip
								label="达成率（%）"
								prop="achieveRatioTopLastMonth"
								min-width="130"
								align="center"
							></el-table-column>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="中旬" align="center">
							<el-table-column
								show-overflow-tooltip
								label="在店数量（台）"
								min-width="140"
								prop="inShopNumMiddleLastMonth"
								align="center"
							></el-table-column>
							<el-table-column
								show-overflow-tooltip
								label="在线（台）"
								prop="onlineNumMiddleLastMonth"
								min-width="130"
								align="center"
							></el-table-column>
							<el-table-column
								show-overflow-tooltip
								label="离线（台）"
								prop="offlineNumMiddleLastMonth"
								min-width="130"
								align="center"
							></el-table-column>
							<el-table-column
								show-overflow-tooltip
								label="达成率（%）"
								prop="achieveRatioMiddleLastMonth"
								min-width="130"
								align="center"
							></el-table-column>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="下旬" align="center">
							<el-table-column
								show-overflow-tooltip
								label="在店数量（台）"
								prop="inShopNumBottomLastMonth"
								min-width="140"
								align="center"
							></el-table-column>
							<el-table-column
								show-overflow-tooltip
								label="在线（台）"
								prop="onlineNumBottomLastMonth"
								min-width="130"
								align="center"
							></el-table-column>
							<el-table-column
								show-overflow-tooltip
								label="离线（台）"
								prop="offlineNumBottomLastMonth"
								min-width="130"
								align="center"
							></el-table-column>
							<el-table-column
								show-overflow-tooltip
								label="达成率（%）"
								prop="achieveRatioBottomLastMonth"
								min-width="130"
								align="center"
							></el-table-column>
						</el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="异常预警" align="center">
						<el-table-column show-overflow-tooltip prop="locationExceptionNum" label="定位异常数量（台）" min-width="160" align="center">
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="locationExceptionRatio" label="定位异常占比（%）" min-width="160" align="center">
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="offlineNumMonth" label="月离线数（台）" min-width="160" align="center"> </el-table-column>
						<el-table-column show-overflow-tooltip prop="offlineNumMonthRatio" label="月离线占比（%）" min-width="160" align="center">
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
		</div>
		<div v-else>
			<PageMain>
				<el-row>
					<el-col :span="18">
						<el-cascader :props="props" :show-all-levels="false" v-model="orgId" clearable />

						<el-date-picker
							value-format="YYYY-MM"
							type="month"
							:disabled-date="disabledDate"
							@change="
								() => {
									fetchSummaryList();
								}
							"
							:clearable="false"
							v-model="detailQuery.month"
							class="m-1 !w-50"
							placeholder="选择月"
						>
						</el-date-picker>
						<el-button type="primary" class="m-1" @click="fetchList()">查询</el-button>
						<el-button type="info" class="m-1" @click="reset">重置</el-button>
					</el-col>
					<el-col :span="6" align="right">
						<el-button type="primary" class="m-1" @click="clickExport"> 导出 </el-button>
					</el-col>
				</el-row>
			</PageMain>
			<PageMain class="page-centent">
				<el-table
					border
					:cell-style="{ height: '35px', padding: '0', fontWeight: 600, color: '#909399' }"
					:header-cell-style="headerRowStyle"
					:data="tableData"
					:row-key="(row) => row.id"
					v-loading="loading"
					style="width: 100%"
					id="invest"
					:max-height="'calc(100vh - ' + offsetTop + ')'"
				>
					<el-table-column show-overflow-tooltip label="" fixed="left">
						<el-table-column
							show-overflow-tooltip
							v-for="item in colDetailList"
							:label="item.label"
							:prop="item.prop"
							:key="item.prop"
							min-width="120"
							align="center"
						></el-table-column>
						<el-table-column show-overflow-tooltip prop="fourthCol" label="营业所" min-width="120" align="center"></el-table-column>
						<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" min-width="140" align="center"></el-table-column>
						<el-table-column show-overflow-tooltip prop="arrivalTime" label="到店时间" min-width="140" align="center"></el-table-column>
						<el-table-column show-overflow-tooltip prop="shopCode" label="门店编码" min-width="120" align="center"></el-table-column>
						<el-table-column show-overflow-tooltip prop="shopName" label="门店名称" min-width="120" align="center"></el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="上月盘点" align="center">
						<el-table-column show-overflow-tooltip prop="lastMonthUp" label="上旬" align="center"></el-table-column>
						<el-table-column show-overflow-tooltip prop="lastMonthMiddle" label="中旬" align="center"></el-table-column>
						<el-table-column show-overflow-tooltip prop="lastMonthBottom" label="下旬" align="center"></el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="本月盘点" align="center">
						<el-table-column show-overflow-tooltip prop="currentMonthUp" label="上旬" align="center"></el-table-column>
						<el-table-column show-overflow-tooltip prop="currentMonthMiddle" label="中旬" align="center"></el-table-column>
						<el-table-column show-overflow-tooltip prop="currentMonthBottom" label="下旬" align="center"></el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="异常预警" align="center">
						<el-table-column show-overflow-tooltip prop="locateAbnormal" label="定位异常" min-width="120" align="center"> </el-table-column>
						<el-table-column show-overflow-tooltip prop="monthOffline" label="月离线" min-width="120" align="center"> </el-table-column>
					</el-table-column>
				</el-table>
				<div v-if="tableData.length > 0" class="pagination-container">
					<el-pagination
						v-model:current-page="detailQuery.pageNum"
						background
						:page-sizes="[10, 20, 30, 40]"
						prev-text="上一页"
						next-text="下一页"
						:page-size="detailQuery.pageSize"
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
		</div>
		<ExportModal
			v-if="showExport"
			:name="exportName"
			:query="tabPosition === 'list' ? listQuery : detailQuery"
			:exportFuc="tabPosition === 'list' ? inventorySummaryExport : inventoryDetailExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
	</div>
</template>

<script setup lang="ts" name="盘点管理报表">
import { CascaderProps } from 'element-plus';
import { getDeptList } from '/@/api/relocation';
import { inventoryDetail, inventoryDetailExport, inventorySummary, inventorySummaryExport } from '/@/api/inventory';

const showExport = ref<boolean>(false);
const offsetTop = ref<string>('0px');
const tableData = ref<any>([]);
const loading = ref(false);
const tabPosition = ref('list');
const exportName = ref<string>('');
const listQuery = ref<any>({
	deptId: null,
	month: new Date().getFullYear() + '-' + (new Date().getMonth() + 1).toString().padStart(2, '0'),
	pageNum: 1,
	pageSize: 20,
	hierarchy: undefined,
});
const detailQuery = ref<any>({
	deptId: null,
	month: new Date().getFullYear() + '-' + (new Date().getMonth() + 1).toString().padStart(2, '0'),
	pageNum: 1,
	pageSize: 20,
});
const total = ref();
const userInfo = ref<any>({});
const orgId = ref<Array<number>>([]);
const id = ref(1);
const colList = ref([
	{
		label: '战区',
		prop: 'firstCol',
	},
	{
		label: '大区',
		prop: 'secondCol',
	},
	{
		label: '营业部',
		prop: 'thirdCol',
	},
	{
		label: '营业所',
		prop: 'fourthCol',
	},
	{
		label: '业代',
		prop: 'fifthCol',
	},
]);
const colDetailList = ref([
	{
		label: '战区',
		prop: 'firstCol',
	},
	{
		label: '大区',
		prop: 'secondCol',
	},
	{
		label: '营业部',
		prop: 'thirdCol',
	},
]);

const props: CascaderProps = {
	lazy: true,
	checkStrictly: true,
	label: 'label',
	value: 'value',
	lazyLoad(node, resolve) {
		const { level, data } = node;
		let id: any = null;
		if (level == 0) {
			if (userInfo.value.deptLevel == 1 || userInfo.value.deptLevel == 2) {
				getDeptList(null).then((res) => {
					resolve(
						res.data.map((item: any) => {
							return {
								label: item.deptName,
								value: item.id,
							};
						})
					);
				});
			} else {
				resolve([{ label: userInfo.value.deptName, value: userInfo.value.deptId }]);
			}
		} else {
			id = data?.value;
			getDeptList(id).then((res) => {
				resolve(
					res.data.map((item: any) => {
						return {
							label: item.deptName,
							value: item.id,
						};
					})
				);
			});
		}
	},
};

const disabledDate = (time: any) => time.getTime() > Date.now();

onBeforeMount(() => {
	userInfo.value = JSON.parse(localStorage.getItem('system-management-page:userInfo') as any);
});

onMounted(() => {
	if (userInfo.value.deptLevel === 5) listQuery.value.hierarchy = 3;
	if (userInfo.value.deptLevel === 4) listQuery.value.hierarchy = 2;
	if (userInfo.value.deptLevel === 3 || userInfo.value.deptLevel === 2) listQuery.value.hierarchy = 1;
	if (userInfo.value.deptLevel === 6) listQuery.value.hierarchy = 4;
	if (userInfo.value.roleIds.includes(10)) listQuery.value.hierarchy = 5;
	fetchSummaryList();
	nextTick(() => {
		offsetTop.value = document.getElementById('invest')!.offsetTop + 120 + 'px';
	});
});

const fetchList = () => {
	if (tabPosition.value == 'list') {
		fetchSummaryList(true);
	} else {
		fetchDetailList(true);
	}
};
const fetchSummaryList = (x = false) => {
	if (x) {
		listQuery.value.pageNum = 1;
	}
	loading.value = true;
	if (orgId.value.length > 0) {
		listQuery.value.deptId = orgId.value[orgId.value.length - 1];
	} else {
		listQuery.value.deptId = null;
	}
	inventorySummary(listQuery.value).then((res) => {
		if (res.data) {
			tableData.value = res.data.rows;
			colList.value = [
				{ label: '战区', prop: 'firstCol' },
				{ label: '大区', prop: 'secondCol' },
				{ label: '营业部', prop: 'thirdCol' },
				{ label: '营业所', prop: 'fourthCol' },
				{ label: '业代', prop: 'fifthCol' },
			];
			for (let i = 0; i < colList.value.length; ) {
				if (
					(tableData.value.length == 1 && tableData.value[0][colList.value[i].prop]) ||
					(tableData.value.length > 1 && tableData.value[1][colList.value[i].prop])
				) {
					i++;
				} else {
					colList.value.splice(i, 1);
				}
			}
			total.value = res.data.total;
		}
		loading.value = false;
	});
};
const fetchDetailList = (x = false) => {
	if (x) {
		detailQuery.value.pageNum = 1;
	}
	loading.value = true;
	if (orgId.value.length > 0) {
		detailQuery.value.deptId = orgId.value[orgId.value.length - 1];
	} else {
		detailQuery.value.deptId = null;
	}
	inventoryDetail(detailQuery.value).then((res) => {
		if (res.data) {
			tableData.value = res.data.rows;
			colDetailList.value = [
				{
					label: '战区',
					prop: 'firstCol',
				},
				{
					label: '大区',
					prop: 'secondCol',
				},
				{
					label: '营业部',
					prop: 'thirdCol',
				},
			];
			for (let i = 0; i < colDetailList.value.length; ) {
				if (tableData.value.length > 0 && tableData.value[0][colDetailList.value[i].prop]) {
					i++;
				} else {
					colDetailList.value.splice(i, 1);
				}
			}
			total.value = res.data.total;
		}
		loading.value = false;
	});
};
const changeListData = () => {
	tableData.value = [];
	reset();
};
const firstPage = () => {
	if (tabPosition.value === 'list') {
		listQuery.value.pageNum = 1;
		fetchSummaryList();
	} else {
		detailQuery.value.pageNum = 1;
		fetchDetailList();
	}
};
const handleSizeChange = (val: any) => {
	if (tabPosition.value === 'list') {
		listQuery.value.pageSize = val;
		fetchSummaryList();
	} else {
		detailQuery.value.pageSize = val;
		fetchDetailList();
	}
};
const handleCurrentChange = (val: any) => {
	if (tabPosition.value === 'list') {
		listQuery.value.pageNum = val;
		fetchSummaryList();
	} else {
		detailQuery.value.pageNum = val;
		fetchDetailList();
	}
};
const headerRowStyle = ({ column }: any) => {
	if (column.label === '') {
		return { background: '#EAF6FF', color: '#333' };
	} else if (column.label === '本月盘点') {
		return { background: '#F7DDDD', color: '#333' };
	} else if (column.label === '上月盘点') {
		return { background: '#DDF7E8', color: '#333' };
	} else if (column.label === '异常预警') {
		return { background: '#FCECD6', color: '#333' };
	} else {
		return { background: '#FCECD6', color: '#333' };
	}
};
const clickExport = () => {
	if (orgId.value.length > 0) {
		listQuery.value.deptId = orgId.value[orgId.value.length - 1];
		detailQuery.value.deptId = orgId.value[orgId.value.length - 1];
	} else {
		listQuery.value.deptId = null;
		detailQuery.value.deptId = null;
	}
	exportName.value = (listQuery.value.month ? listQuery.value.month : '') + '盘点管理报表' + (tabPosition.value == 'list' ? '汇总' : '明细') + '.xls';
	showExport.value = true;
};
const reset = () => {
	orgId.value = [];
	if (tabPosition.value == 'list') {
		listQuery.value = {
			deptId: null,
			month: new Date().getFullYear() + '-' + (new Date().getMonth() + 1).toString().padStart(2, '0'),
			pageNum: 1,
			pageSize: 20,
			hierarchy: undefined,
		};
	} else {
		detailQuery.value = {
			deptId: null,
			month: new Date().getFullYear() + '-' + (new Date().getMonth() + 1).toString().padStart(2, '0'),
			pageNum: 1,
			pageSize: 20,
		};
	}

	fetchList();
};
</script>

<style scoped lang="scss">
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
