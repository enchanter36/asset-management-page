<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">充值记录</div>
			<el-button
				v-if="userInfo.roleIds.includes(13) || userInfo.roleIds.includes(33) || userInfo.roleIds.includes(1) || userInfo.roleIds.includes(14)"
				class="m-1"
				type="primary"
				@click="visible = true"
			>
				<img class="w-20px mr-5px" src="@/assets/deposit/money.png" alt="" />
				充值
			</el-button>
		</div>
		<PageMain>
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="rowStyle"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="depositList"
				style="width: 100%; overflow-x: auto; text-align: center"
				v-loading="loading"
				max-height="calc(100vh - 320px)"
			>
				<el-table-column show-overflow-tooltip prop="no" label="序号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="costCenterName" width="300" label="结算中心" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="totalAmount" label="充值金额(元)" align="center">
					<template #default="{ row }">
						<div class="!text-blue-500">
							{{ row.totalAmount }}
						</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="充值日期" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="account" label="操作人账号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="name" label="操作人名称" align="center"></el-table-column>
			</el-table>
		</PageMain>
		<el-dialog v-model="visible" title="充值" width="500">
			<div class="mb-35px">
				<span class="text-16px font-bold">结算中心：</span>
				<span class="ml-40px text-16px font-bold">{{ name }}</span>
			</div>
			<div>
				<span class="text-16px font-bold">充值金额：</span>
				<el-input-number precision="2" placeholder="充值金额" class="ml-40px" v-model="money" />
				<span class="ml-10px text-16px font-bold">元</span>
			</div>
			<template #footer>
				<div class="text-center">
					<el-button
						color="#DBDBDB"
						@click="
							() => {
								visible = false;
								money = 0;
							}
						"
					>
						取消
					</el-button>
					<el-button type="primary" @click="submit"> 确定 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup lang="ts" name="DepositRechargeRecords">
import { fetchRechargeApi, RechargeApi } from '/@/api/deposit';
import { Local } from '/@/utils/storage';

const route = useRoute();
const visible = ref(false);
const userInfo = Local.get('userInfo');
const depositList = ref([]);
const query = ref<any>({
	costCenterNameId: null,
});
const loading = ref(false);
const name = ref<string>('');
const money = ref<number>(0);

const fetchList = async () => {
	loading.value = true;
	const { data } = await fetchRechargeApi(query.value);
	depositList.value = data;
	loading.value = false;
};

const rowStyle = () => {
	return { backgroundColor: '#F3F3E5' };
};

watch(
	() => route,
	async () => {
		if (route.params.id) {
			query.value.costCenterNameId = Number(route.params.id);
			fetchList();
			name.value = route.params.name as string;
		}
	},
	{
		immediate: true,
	}
);

const submit = async () => {
	const data = await RechargeApi({
		costCenterNameId: query.value.costCenterNameId,
		money: money.value.toFixed(2),
	});
	if (data.success) {
		ElMessage.success('充值成功');
		fetchList();
	}
	visible.value = false;
};
</script>

<style scoped>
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
