<template>
	<div class="pd">
		<div class="mb-14px text-20px font-bold">经销商借用押金详情</div>
		<el-card>
			<template #header>
				<div class="flex justify-between">
					<div class="flex items-center">
						<span class="title mr-5">{{ detail.orderNo }}</span>
						<span
							:class="detail.stateName === '待生效' ? 'bg-orange-400' : detail.stateName === '生效中' ? 'bg-green-400' : 'bg-gray-400'"
							class="px-10px py-6px rounded-1 text-white text-12px"
						>
							{{ detail.stateName }}
						</span>
						<span class="ml-10">有效期: {{ detail.effectTime || '暂无' }} ~ {{ detail.deadTime }}</span>
					</div>
					<div>
						<el-button class="m-1" :disabled="!detail.fileUrl" @click="preview">点击查看附件</el-button>
						<el-button
							v-if="
								(userInfo.roleIds.includes(17) || userInfo.roleIds.includes(1)) && (detail.stateName === '待生效' || detail.stateName === '生效中')
							"
							type="primary"
							class="m-1"
							@click="throttledFn"
						>
							{{ detail.stateName === '待生效' ? '生效' : '失效' }}
						</el-button>
					</div>
				</div>
			</template>
			<div class="top-content">
				<div class="top-content-row">
					<div class="top-content-item-f">
						<label>层级:</label>
						{{ detail.levelName }}
					</div>
					<div class="top-content-item-f">
						<label>编号:</label>
						{{ detail.targetCode }}
					</div>
					<div class="top-content-item-f">
						<label>名称:</label>
						{{ detail.targetName }}
					</div>
					<div class="top-content-item-f">
						<label>创建人:</label>
						{{ detail.createUserName }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>创建时间:</label>
						{{ detail.createAt }}
					</div>
					<div class="top-content-item">
						<label>生效人:</label>
						{{ detail.effectUserName }}
					</div>
					<div class="top-content-item">
						<label>生效时间:</label>
						{{ detail.effectTime }}
					</div>
					<div class="top-content-item">
						<label>失效时间:</label>
						{{ detail.deadTime }}
					</div>
				</div>
			</div>
		</el-card>
		<div class="mt-5">
			<div class="mb-14px text-20px font-bold">押金配置</div>
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="detail.detailsVos"
				style="width: 100%"
				max-height="calc(100vh - 300px)"
			>
				<el-table-column show-overflow-tooltip type="index" label="序号" align="center" width="80"></el-table-column>
				<el-table-column show-overflow-tooltip prop="devSpecification" label="规格型号" align="center" width="250"> </el-table-column>
				<el-table-column show-overflow-tooltip prop="shopDeposit" label="门店押金金额(经销商代缴)" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="dealerDeposit" label="经销商押金金额" align="center"> </el-table-column>
			</el-table>
		</div>
	</div>
</template>

<script setup lang="ts">
import { useDepositStore } from '/@/stores/dealerDeposit';
import { storeToRefs } from 'pinia';
import { Local } from '/@/utils/storage';
import { effectDealerBorrowingDepositApi, fetchDealerBorrowingDepositListApi } from '../../api/systemConfiguration';

const userStore = useDepositStore();
const { detail } = storeToRefs(userStore);
const userInfo = Local.get('userInfo');

const preview = () => {
	window.open(detail.value.fileUrl);
};

const throttledFn = useThrottleFn(() => {
	effectDealerBorrowingDeposit();
}, 1000);

const effectDealerBorrowingDeposit = async () => {
	const data = await effectDealerBorrowingDepositApi({ id: detail.value.id, flag: detail.value.stateName === '待生效' ? 1 : 0 });
	if (data.success) {
		fetchDetail();
	}
};

const fetchDetail = async () => {
	const { data: list } = await fetchDealerBorrowingDepositListApi({ orderNo: detail.value.orderNo });
	if (list.rows.length !== 0) {
		userStore.save(list.rows[0]);
	}
};

fetchDetail();
</script>

<style scoped lang="scss">
.top-content {
	border-radius: 7px;
	flex-wrap: wrap;
	&-item {
		width: 20%;
		font-size: 14px;
		margin: 15px;
		display: inline-block;
	}
	&-item-f {
		width: 20%;
		font-size: 14px;
		margin: 0px 15px 15px 15px;
		display: inline-block;
	}
}
.pd {
	padding: 20px;
}
label {
	color: #6c7380;
	margin-right: 3px;
}
:deep(.el-tabs__item.is-active) {
	background-color: #bb1b1b; /* 修改背景颜色 */
	color: white;
}
:deep(.el-card.is-always-shadow) {
	box-shadow: none !important;
}
.title {
	font-size: 18px;
	font-weight: bold;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
.top-content-base {
	display: flex;
	justify-content: flex-start;
	align-content: center;
	background-color: white;
	border-radius: 7px;
	flex-wrap: wrap;
	&-item {
		width: 20%;
		font-size: 14px;
		margin: 15px;
	}
	&-item-f {
		width: 20%;
		font-size: 14px;
		margin: 0 15px 15px 15px;
	}
}
</style>
