<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">
				<span>经销商默认押金-新建</span>
			</div>
		</div>
		<PageMain class="page-centent">
			<div class="flex items-center my-5">
				<span class="min-w-100px">采购年份</span>
				<el-select v-model="purchaseYear" clearable placeholder="选择采购年份" class="!w-200px">
					<el-option v-for="item in yearsArr" :key="item" :label="item" :value="item" />
				</el-select>
				<el-button class="ml-5" @click="add" type="primary">添加型号</el-button>
				<el-checkbox @change="recalcDeposit" class="ml-10" v-model="moneyFixed" label="按照权重占比计算的押金不足100时,是否默认100" />
			</div>
			<el-table
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="list"
				style="width: 100%"
				max-height="75vh"
			>
				<el-table-column v-for="(item, key) in columns" :key="key" :prop="item.prop" :label="item.label" :min-width="item.width" align="center">
					<template #default="scope">
						<slot v-if="item.prop === 'actions'" :name="scope.column.property" :row="scope.row">
							<el-button @click="removeDeposit(scope.$index)" type="primary" v-if="scope.$index !== 0">删除</el-button>
						</slot>
						<slot v-if="item.prop === 'devSpecification'" :name="scope.column.property" :row="scope.row">
							<el-select v-if="scope.$index !== 0" v-model="scope.row[scope.column.property]" clearable placeholder="选择规格型号" filterable>
								<el-option v-for="item in devSpecificationArr" :key="item" :label="item" :value="item" />
							</el-select>
						</slot>
						<slot
							v-if="
								item.prop === 'oneYearDeposit' ||
								item.prop === 'twoYearDeposit' ||
								item.prop === 'threeYearDeposit' ||
								item.prop === 'fourYearDeposit' ||
								item.prop === 'otherDeposit'
							"
							:name="scope.column.property"
							:row="scope.row"
						>
							<el-input-number
								v-if="scope.$index === 0"
								:precision="0"
								v-model="scope.row[scope.column.property]"
								:min="0"
								:max="100"
								@change="recalcDeposit"
								style="max-width: 150px"
								controls-position="right"
							>
								<template #suffix>
									<span>%</span>
								</template>
							</el-input-number>
							<span v-else>{{ scope.row[scope.column.property] }}</span>
						</slot>
						<slot v-if="item.prop === 'deposit'" :name="scope.column.property" :row="scope.row">
							<span v-if="scope.$index === 0">{{ scope.row[scope.column.property] }}</span>
							<span v-else>
								<!-- @input.native="calcDeposit" -->
								<el-input-number
									style="max-width: 150px"
									@change="calcDeposit(scope.row)"
									:precision="0"
									:min="0"
									:controls="false"
									v-model="scope.row[scope.column.property]"
									placeholder="请输入"
								>
								</el-input-number>
							</span>
						</slot>
					</template>
				</el-table-column>
			</el-table>
			<div class="mt-10">
				<el-button type="primary" @click="submit">提交</el-button>
				<el-button @click="saveLocal">保存</el-button>
				<el-button @click="reset">重置</el-button>
			</div>
		</PageMain>
	</div>
</template>
<script setup lang="ts" name="新建默认押金配置">
import { saveDefaultDepositApi, fetchDepositWeightApi, createDepositWeightApi } from '/@/api/deposit';
import { configControllerAmsConfigSpecification } from '/@/api/PurchasingManagement';
import { Local } from '/@/utils/storage';
import { ElMessage } from 'element-plus';

interface DepositItem {
	devSpecification?: string;
	deposit?: string | number;
	oneYearDeposit: number;
	twoYearDeposit: number;
	threeYearDeposit: number;
	fourYearDeposit: number;
	otherDeposit: number;
}

class Initialization {
	devSpecification: string = '';
	deposit: string | number = '权重%';
	oneYearDeposit: number = 0;
	twoYearDeposit: number = 0;
	threeYearDeposit: number = 0;
	fourYearDeposit: number = 0;
	otherDeposit: number = 0;
	update(data: Partial<DepositItem>) {
		Object.assign(this, data);
	}
}

const list = ref<DepositItem[]>([new Initialization()]);
const devSpecificationArr = ref<any>([]);
const moneyFixed = ref(true);
const columns = ref<any>([
	{ prop: 'devSpecification', label: '规格型号', width: '180' },
	{ prop: 'deposit', label: '押金(元)', width: '180' },
	{ prop: 'oneYearDeposit', label: '1年机(元)', width: '180' },
	{ prop: 'twoYearDeposit', label: '2年机(元)', width: '180' },
	{ prop: 'threeYearDeposit', label: '3年机(元)', width: '180' },
	{ prop: 'fourYearDeposit', label: '4年机(元)', width: '180' },
	{ prop: 'otherDeposit', label: '其他机(元)', width: '180' },
	{ prop: 'actions', label: '操作', width: '180' },
]);
const yearsArr = ref<any>([]);

const purchaseYear = ref<number>(2025);

const calcDeposit = useDebounceFn((data: any) => {
	// if (moneyFixed.value) {
	// 	if (data.oneYearDeposit < 100 && data.deposit > 0) data.oneYearDeposit = 100;
	// 	if (data.twoYearDeposit < 100 && data.deposit > 0) data.twoYearDeposit = 100;
	// 	if (data.threeYearDeposit < 100 && data.deposit > 0) data.threeYearDeposit = 100;
	// 	if (data.fourYearDeposit < 100 && data.deposit > 0) data.fourYearDeposit = 100;
	// 	if (data.otherDeposit < 100 && data.deposit > 0) data.otherDeposit = 100;
	// } else {
	// 	data.oneYearDeposit = data.deposit * list.value[0].oneYearDeposit * 0.01;
	// 	data.twoYearDeposit = data.deposit * list.value[0].twoYearDeposit * 0.01;
	// 	data.threeYearDeposit = data.deposit * list.value[0].threeYearDeposit * 0.01;
	// 	data.fourYearDeposit = data.deposit * list.value[0].fourYearDeposit * 0.01;
	// 	data.otherDeposit = data.deposit * list.value[0].otherDeposit * 0.01;
	// }
	const originalOneYearDeposit = data.deposit * list.value[0].oneYearDeposit * 0.01;
	const originalTwoYearDeposit = data.deposit * list.value[0].twoYearDeposit * 0.01;
	const originalThreeYearDeposit = data.deposit * list.value[0].threeYearDeposit * 0.01;
	const originalFourYearDeposit = data.deposit * list.value[0].fourYearDeposit * 0.01;
	const originalOtherDeposit = data.deposit * list.value[0].otherDeposit * 0.01;
	if (moneyFixed.value && originalOneYearDeposit < 100) {
		data.oneYearDeposit = 100;
	} else {
		data.oneYearDeposit = originalOneYearDeposit;
	}
	if (moneyFixed.value && originalTwoYearDeposit < 100) {
		data.twoYearDeposit = 100;
	} else {
		data.twoYearDeposit = originalTwoYearDeposit;
	}
	if (moneyFixed.value && originalThreeYearDeposit < 100) {
		data.threeYearDeposit = 100;
	} else {
		data.threeYearDeposit = originalThreeYearDeposit;
	}
	if (moneyFixed.value && originalFourYearDeposit < 100) {
		data.fourYearDeposit = 100;
	} else {
		data.fourYearDeposit = originalFourYearDeposit;
	}
	if (moneyFixed.value && originalOtherDeposit < 100) {
		data.otherDeposit = 100;
	} else {
		data.otherDeposit = originalOtherDeposit;
	}
}, 100);

const recalcDeposit = () => {
	if (list.value.length >= 1) {
		for (let i = 1; i < list.value.length; i++) {
			const item = list.value[i];
			const originalOneYearDeposit = item.deposit * list.value[0].oneYearDeposit * 0.01;
			const originalTwoYearDeposit = item.deposit * list.value[0].twoYearDeposit * 0.01;
			const originalThreeYearDeposit = item.deposit * list.value[0].threeYearDeposit * 0.01;
			const originalFourYearDeposit = item.deposit * list.value[0].fourYearDeposit * 0.01;
			const originalOtherDeposit = item.deposit * list.value[0].otherDeposit * 0.01;
			if (moneyFixed.value && originalOneYearDeposit < 100) {
				item.oneYearDeposit = 100;
			} else {
				item.oneYearDeposit = originalOneYearDeposit;
			}
			if (moneyFixed.value && originalTwoYearDeposit < 100) {
				item.twoYearDeposit = 100;
			} else {
				item.twoYearDeposit = originalTwoYearDeposit;
			}
			if (moneyFixed.value && originalThreeYearDeposit < 100) {
				item.threeYearDeposit = 100;
			} else {
				item.threeYearDeposit = originalThreeYearDeposit;
			}
			if (moneyFixed.value && originalFourYearDeposit < 100) {
				item.fourYearDeposit = 100;
			} else {
				item.fourYearDeposit = originalFourYearDeposit;
			}
			if (moneyFixed.value && originalOtherDeposit < 100) {
				item.otherDeposit = 100;
			} else {
				item.otherDeposit = originalOtherDeposit;
			}
		}
		// if (moneyFixed.value) {
		// 	for (let i = 1; i < list.value.length; i++) {
		// 		const item = list.value[i];
		// 		if (item.oneYearDeposit < 100 && item.deposit > 0) item.oneYearDeposit = 100;
		// 		if (item.twoYearDeposit < 100 && item.deposit > 0) item.twoYearDeposit = 100;
		// 		if (item.threeYearDeposit < 100 && item.deposit > 0) item.threeYearDeposit = 100;
		// 		if (item.fourYearDeposit < 100 && item.deposit > 0) item.fourYearDeposit = 100;
		// 		if (item.otherDeposit < 100 && item.deposit > 0) item.otherDeposit = 100;
		// 	}
		// } else {
		// 	for (let i = 1; i < list.value.length; i++) {
		// 		const item = list.value[i];
		// 		item.oneYearDeposit = item.deposit * list.value[0].oneYearDeposit * 0.01;
		// 		item.twoYearDeposit = item.deposit * list.value[0].twoYearDeposit * 0.01;
		// 		item.threeYearDeposit = item.deposit * list.value[0].threeYearDeposit * 0.01;
		// 		item.fourYearDeposit = item.deposit * list.value[0].fourYearDeposit * 0.01;
		// 		item.otherDeposit = item.deposit * list.value[0].otherDeposit * 0.01;
		// 	}
		// }
	}
};

const fetchYears = () => {
	const currentYear = new Date().getFullYear();
	const nextYear = currentYear + 1;
	for (let year = 2025; year <= nextYear; year++) {
		yearsArr.value.push(year);
	}
};
fetchYears();

const fetchConfigControllerAmsConfigSpecification = async () => {
	const { data } = await configControllerAmsConfigSpecification();
	devSpecificationArr.value = data;
};
fetchConfigControllerAmsConfigSpecification();

const fetchDepositWeight = async () => {
	const { data } = await fetchDepositWeightApi({ type: 1 });
	console.log(data, 12);
	if (data) {
		const initData = new Initialization();
		initData.update({
			oneYearDeposit: data.oneYearRatio,
			twoYearDeposit: data.twoYearRatio,
			threeYearDeposit: data.threeYearRatio,
			fourYearDeposit: data.fourYearRatio,
			otherDeposit: data.otherRatio,
		});
		moneyFixed.value = data.defaultFlag === 0 ? false : true;
		list.value.splice(0, list.value.length, initData);
		list.value.push({
			devSpecification: '',
			deposit: 0,
			oneYearDeposit: 0,
			twoYearDeposit: 0,
			threeYearDeposit: 0,
			fourYearDeposit: 0,
			otherDeposit: 0,
		});
	} else {
		list.value.push({
			devSpecification: '',
			deposit: 0,
			oneYearDeposit: 0,
			twoYearDeposit: 0,
			threeYearDeposit: 0,
			fourYearDeposit: 0,
			otherDeposit: 0,
		});
	}
};

const initializeList = () => {
	console.log(Local.get('defaultDeposit'));
	const formerData = Local.get('defaultDeposit');
	if (formerData && formerData.arr.length >= 1) {
		list.value = formerData.arr;
		moneyFixed.value = formerData.moneyFixed;
		// fetchDepositWeight();
	} else {
		fetchDepositWeight();
	}
};
initializeList();

const removeDeposit = (index: number) => {
	list.value.splice(index, 1);
};

const submit = async () => {
	if (!purchaseYear.value) {
		ElMessage.error('请选择采购年份');
		return;
	}
	if (list.value.slice(1).some((item) => !item.devSpecification)) {
		ElMessage.error('请选择规格型号');
		return;
	}
	const { cloned } = useCloned(list.value[0]);
	cloned.value.type = 1;
	cloned.value.defaultFlag = moneyFixed.value ? 1 : 0;
	cloned.value.oneYearRatio = cloned.value.oneYearDeposit;
	cloned.value.twoYearRatio = cloned.value.twoYearDeposit;
	cloned.value.threeYearRatio = cloned.value.threeYearDeposit;
	cloned.value.fourYearRatio = cloned.value.fourYearDeposit;
	cloned.value.otherRatio = cloned.value.otherDeposit;
	console.log(cloned.value);
	await createDepositWeightApi(cloned.value);
	console.log(list.value, 12);
	list.value.map((item) => (item.purchaseYear = purchaseYear.value));
	const saveData = await saveDefaultDepositApi(list.value.slice(1));
	ElMessage.success(saveData.message);
};

const add = () => {
	list.value.push({
		devSpecification: '',
		deposit: 0,
		oneYearDeposit: 0,
		twoYearDeposit: 0,
		threeYearDeposit: 0,
		fourYearDeposit: 0,
		otherDeposit: 0,
	});
};

const reset = () => {
	purchaseYear.value = 2025;
	list.value.splice(0, list.value.length, new Initialization());
	console.log(list.value);
	list.value.push({
		devSpecification: '',
		deposit: 0,
		oneYearDeposit: 0,
		twoYearDeposit: 0,
		threeYearDeposit: 0,
		fourYearDeposit: 0,
		otherDeposit: 0,
	});
	moneyFixed.value = false;
	fetchDepositWeight();
	Local.remove('defaultDeposit');
};

const saveLocal = () => {
	console.log(list.value);
	Local.set('defaultDeposit', { moneyFixed: moneyFixed.value, arr: list.value });
};
</script>

<style lang="scss" scoped>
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
