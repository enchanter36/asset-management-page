<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">押金管理</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
			</div>
		</div>
		<el-row class="px-20px mt-14px mb-20px" :gutter="20">
			<el-col :span="8">
				<div class="h-full relative rounded-10px bg-primaryColor-10 border-2 border-solid border-white px-40px py-30px">
					<div>收取押金</div>
					<div class="text-40px mt-25px">￥{{ depositAll.collectDeposit || '--' }}</div>
					<img src="@/assets/deposit/2.png" alt="" class="w-144px h-119px absolute bottom-0 right-0" />
				</div>
			</el-col>
			<el-col :span="8">
				<div class="h-full relative rounded-10px bg-primaryColor-10 border-2 border-solid border-white px-40px py-30px">
					<div>退还押金</div>
					<div class="text-40px mt-25px">￥{{ depositAll.returnTheDepositMoney || '--' }}</div>
					<img src="@/assets/deposit/3.png" alt="" class="w-116px absolute bottom-0 right-20px" />
				</div>
			</el-col>
			<el-col :span="8">
				<div class="relative rounded-10px bg-primaryColor-10 border-2 border-solid border-white px-40px py-30px">
					<div>备用池预警</div>
					<div class="text-40px mt-25px">￥{{ depositAll.balance || '--' }}</div>
					<div class="text-14px" style="color: #838383">当前备用池剩余金额</div>
					<img src="@/assets/deposit/1.png" alt="" class="w-127px absolute bottom-0 right-20px" />
				</div>
			</el-col>
		</el-row>
		<PageMain>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="时间">
							<el-date-picker
								value-format="YYYY-MM-DD"
								v-model="query.range"
								type="daterange"
								range-separator="至"
								start-placeholder="开始日期"
								end-placeholder="结束日期"
							/>
						</el-form-item>
						<el-form-item label="结算中心">
							<el-select v-model="query.costCenterNameId" class="w100" clearable placeholder="结算中心">
								<el-option v-for="item in costCenter" :key="item.id" :label="item.costCenterName" :value="item.id" />
							</el-select>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="selectBtn">查询</el-button>
						<el-button type="info" @click="reset">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</PageMain>
		<PageMain>
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="rowStyle"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="depositList"
				style="width: 100%; overflow-x: auto; text-align: center"
				v-loading="loading"
				class="deposit-management-table"
				max-height="calc(100vh - 320px)"
			>
				<el-table-column show-overflow-tooltip prop="no" label="序号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="costCenterName" width="300" label="结算中心" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="collectDeposit" label="收押金额(元)" align="center">
					<template #default="{ row }">
						<div
							class="!text-blue-500 underline cursor-pointer"
							@click="
								router.push(`/Relocation/deposit?costCenterId=${row.costCenterNameId}&documentStatus=1&start=${query.range[0]}&end=${query.range[1]}`)
							"
						>
							{{ row.collectDeposit }}
						</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="returnTheDepositMoney" label="退押金额(元)" align="center">
					<template #default="{ row }">
						<div
							class="!text-blue-500 underline cursor-pointer"
							@click="
								router.push(
									`/Relocation/deposit?costCenterId=${row.costCenterNameId}&documentStatus=2&returnStart=${query.range[0]}&returnEnd=${query.range[1]}`
								)
							"
						>
							{{ row.returnTheDepositMoney }}
						</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="reserveQuota" label="备用池额度(元)" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="balance" label="备用池余额(元)" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="warningRatio" label="备用池预警比例" align="center">
					<template #default="{ row }"> {{ row.warningRatio }}% </template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="actions" label="操作" align="center">
					<template #default="{ row }">
						<el-button type="primary" link @click="router.push(`/Relocation/rechargeRecords/${row.costCenterNameId}/${row.costCenterName}`)">
							充值记录
						</el-button>
					</template>
				</el-table-column>
			</el-table>
		</PageMain>
	</div>
</template>

<script setup lang="ts" name="押金管理">
import { useRouter } from 'vue-router';
import { fetchDepositListApi, fetchCostCenterListApi } from '/@/api/deposit';
import dayjs from 'dayjs';

const drawerShow = ref(false);
const depositList = ref([]);
const query = ref<any>({
	costCenterNameId: null,
	end: '',
	start: '',
	range: [dayjs().startOf('month').format('YYYY-MM-DD'), dayjs().format('YYYY-MM-DD')],
});
const loading = ref(false);
const router = useRouter();
const costCenter = ref<any>([]);
const depositAll = ref<any>({});

const fetchCostCenterList = async () => {
	const { data } = await fetchCostCenterListApi();
	costCenter.value = data;
};
fetchCostCenterList();

const badges = computed(() => {
	let nonEmptyCount = 0;
	for (const key in query.value) {
		if (query.value.hasOwnProperty(key)) {
			const value = query.value[key];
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

const fetchList = async () => {
	loading.value = true;
	const { cloned } = useCloned(query.value);
	if (cloned.value.range) cloned.value.start = cloned.value.range[0];
	if (cloned.value.range) cloned.value.end = cloned.value.range[1];
	cloned.value.costCenterNameId = cloned.value.costCenterNameId ? [cloned.value.costCenterNameId] : [];
	delete cloned.value.range;
	const { data } = await fetchDepositListApi(cloned.value);
	depositList.value = data.list;
	depositAll.value = data.all;
	loading.value = false;
};

const selectBtn = () => {
	query.value.pageNum = 1;
	fetchList();
};

const reset = () => {
	query.value = {
		costCenterNameId: null,
		end: '',
		start: '',
		pageSize: 20,
		pageNum: 1,
		range: [dayjs().startOf('month').format('YYYY-MM-DD'), dayjs().format('YYYY-MM-DD')],
	};
	fetchList();
};

const rowStyle = ({ row }: any) => {
	if (row.state === 1) {
		return { backgroundColor: '#F3EDE0', color: 'red' };
	} else {
		return { backgroundColor: '#F3F3E5' };
	}
};

fetchList();
</script>

<style scoped>
:deep(.deposit-management-table .el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell) {
	background-color: transparent !important;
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
		font-size: 22px;
		font-weight: bold;
		margin-right: 10px;
	}
}
.input-width {
	width: 200px;
}
.pagination-container {
	display: flex;
	justify-content: center;
	align-content: center;
	margin-top: 20px;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
