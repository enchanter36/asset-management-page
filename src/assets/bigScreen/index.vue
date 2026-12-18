<template>
	<div class="bg w-full h-full">
		<div class="flex px-60px justify-between header text-center leading-50px h-65px w-full">
			<div>
				<el-cascader
					:props="cascaderProps"
					:placeholder="userInfo.deptName"
					size="small"
					ref="cascaderRef"
					class="mb-15px !w-120px"
					@change="refreshAll(true)"
					v-model="globalParams.deptId"
					clearable
					:getCheckedNodes="true"
					:show-all-levels="false"
				/>
			</div>
			<div>市场设备经营驾驶舱</div>
			<div>
				<el-select @change="changeYear" size="small" v-model="globalParams.year" placeholder="年度" class="!w-120px mb-15px">
					<el-option v-for="item in years" :key="item" :label="item" :value="item" />
				</el-select>
				<el-select clearable @change="refreshAll" size="small" v-model="globalParams.month" placeholder="月度" class="!w-120px mb-15px ml-10px">
					<el-option v-for="item in months" :key="item.key" :label="item.name" :value="item.key" />
				</el-select>
			</div>
		</div>
		<el-row class="px-8px h-[calc(100%-65px)] overflow-y-hidden">
			<el-col :span="6" class="h-[calc(100vh-115px)]">
				<el-row class="text-white">
					<div class="w-full blue flex h-80px justify-between px-10px pb-20px pt-15px">
						<div class="flex flex-col justify-between items-center w-3/10">
							<div class="flex justify-center items-center">
								<img src="@/assets/bigScreen/icon_bx.png" class="w-13px h-16px" alt="" />
								<span class="ml-8px">冰箱(台)</span>
							</div>
							<div class="text-26px">{{ transformNumer(fridgeCount.fridgeCount) }}</div>
						</div>
						<!-- <img src="@/assets/bigScreen/dash.png" class="w-1px h-4/5" alt="" /> -->
						<div class="w-3/10 flex flex-col justify-between items-center pl-10px">
							<div>公司</div>
							<div class="text-20px">
								<span>{{ transformNumer(fridgeCount.companyFridgeCount) }}</span>
								<span class="mx-5px">|</span>
								<span>{{ fridgeCount.companyFridgeCountPercent || '--' }}%</span>
							</div>
						</div>
						<div class="w-3/10 flex flex-col justify-between items-center">
							<div>客户</div>
							<div class="text-20px">
								<span>{{ transformNumer(fridgeCount.customerFridgeCount) }}</span>
								<span class="mx-5px">|</span>
								<span>{{ fridgeCount.customerFridgeCountPercent || '--' }}%</span>
							</div>
						</div>
					</div>
					<div class="flex w-full h-80px justify-between">
						<div class="w-1/2 green px-20px py-15px">
							<div class="flex flex-col justify-between w-full h-full">
								<div class="flex items-center justify-between">
									<div class="flex items-center">
										<img src="@/assets/bigScreen/icon_wd.png" class="w-16px h-16px" alt="" />
										<span class="ml-8px">网点(个)</span>
									</div>
									<span class="text-16px">{{ fridgeCount.fridgeCoverage || '--' }}%</span>
								</div>
								<div class="text-26px">{{ transformNumer(fridgeCount.totalBranchCount) }}</div>
							</div>
						</div>
						<div class="w-1/2 sky px-20px py-15px">
							<div class="flex flex-col justify-between w-full h-full">
								<div class="flex items-center justify-between">
									<div class="flex items-center">
										<img src="@/assets/bigScreen/icon_r.png" class="w-16px h-16px" alt="" />
										<span class="ml-8px">人数(人)</span>
									</div>
									<span class="text-12px">人均：{{ fridgeCount.personFridgeCount || '--' }}</span>
								</div>
								<div class="text-26px">{{ transformNumer(fridgeCount.personCount) }}</div>
							</div>
						</div>
					</div>
				</el-row>
				<el-row class="!block mb-15px h-[calc((100%-190px)/2)]">
					<div class="flex items-center mb-8px">
						<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
						<span class="font-bold text-18px mx-5px">冰箱巡访/纯度</span>
						<img src="@/assets/bigScreen/icon_d.png" alt="" class="w-20px h-20px" />
					</div>
					<div class="wrapper p-10px h-[calc(100%-30px)] w-full" ref="visit" id="visit"></div>
				</el-row>
				<el-row class="!block mb-15px h-[calc((100%-190px)/2)]">
					<div class="flex items-center mb-8px justify-between">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">品牌冰冻地图</span>
							<img src="@/assets/bigScreen/icon_d.png" alt="" class="w-20px h-20px" />
						</div>
						<span style="color: #6b76e3">{{ realMonth }}</span>
						<!-- <el-date-picker
							value-format="YYYY-MM"
							@change="fetchFridgeBrand"
							:disabled-date="disabledDate"
							v-model="realMonth"
							type="month"
							disabled
							class="!w-120px !cursor-default"
							placeholder="月份"
							size="small"
						/> -->
					</div>
					<div class="wrapper h-[calc(100%-30px)] p-10px flex flex-col justify-between">
						<div class="flex-1 w-full" ref="cold" id="cold">单位：%/次</div>
						<div
							class="h-20px leading-20px rounded-3px w-full text-white text-12px"
							style="box-shadow: 0px 2px 4px 0px rgba(154, 163, 183, 0.8); background: linear-gradient(137deg, #56adeb 0%, #270049 100%)"
						>
							其他 冰冻率: {{ others.subValue }}% 台均排面: {{ others.value }}
						</div>
					</div>
				</el-row>
			</el-col>
			<el-col :span="12" class="px-15px h-[calc(100vh-115px)] flex flex-col justify-between">
				<el-row>
					<div class="flex justify-around w-full">
						<div class="text-center">
							<div class="text-16px font-bold">累计销量(箱)</div>
							<div class="money my-10px" v-show="cumulativeSales.totalSalesVolume.length !== 0">
								<span v-for="(item, idx) of cumulativeSales?.totalSalesVolume" :class="item === ',' ? 'px-5px' : 'p-5px ml-5px'" :key="idx">
									{{ item === ',' ? '' : item }}
								</span>
							</div>
							<div class="text-14px" style="color: #235494">
								{{ globalParams.year ? '台均销量' : '台均月销量' }}:{{ cumulativeSales?.avgSalesVolume }}箱
							</div>
						</div>
						<div class="text-center">
							<div class="text-16px font-bold">累计销额(元)</div>
							<div class="amount my-10px" v-show="cumulativeSales.totalSales.length !== 0">
								<span v-for="(item, idx) of cumulativeSales?.totalSales" :class="item === ',' ? 'px-5px' : 'p-5px ml-5px'" :key="idx">
									{{ item === ',' ? '' : item }}
								</span>
							</div>
							<div class="text-14px" style="color: #235494">
								{{ globalParams.year ? '台均销额' : '台均月销额' }}:{{ cumulativeSales?.avgSales }}元
							</div>
						</div>
					</div>
					<div id="map" ref="map" class="h-45vh w-full"></div>
				</el-row>
				<el-row class="!block mb-15px">
					<div class="flex items-center mb-8px justify-between">
						<div class="flex items-center justify-between w-full">
							<div class="flex items-center">
								<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
								<span class="font-bold text-18px mx-5px">冰冻成绩单</span>
								<img src="@/assets/bigScreen/icon_d.png" alt="" class="w-20px h-20px" />
							</div>
							<span style="color: #6b76e3">{{ realMonth }}</span>
						</div>
						<!-- <el-date-picker
							value-format="YYYY-MM"
							@change="fetchFridgeList"
							:disabled-date="disabledDate"
							v-model="listMonth"
							type="month"
							class="!w-120px"
							placeholder="月份"
							size="small"
						/> -->
					</div>
					<div class="wrapper p-10px w-full h-220px">
						<el-table
							:cell-style="{ padding: '0px', border: '1px solid rgba(0,161,234,0.22)', borderRight: '1px', fontSize: '12px' }"
							:row-style="rowStyle"
							:header-cell-style="{
								background: 'transparent',
								color: '#666666',
								padding: '0px !important',
								border: '1px solid rgba(0,161,234,0.22)',
								borderRight: '1px',
							}"
							height="100%"
							:data="tableData"
							style="width: 100%"
						>
							<el-table-column align="center" :min-width="item.width" :prop="item.prop" :label="item.label" v-for="item of column" :key="item.label">
								<template #default="scope">
									<slot v-if="item.prop === 'totalSales' || item.prop === 'salesVolume'" :name="scope.column.property" :row="scope.row">
										{{ addThousand(scope.row[scope.column.property]) }}
									</slot>
									<span v-else>{{ scope.row[scope.column.property] || '暂无' }}</span>
								</template>
							</el-table-column>
						</el-table>
					</div>
				</el-row>
			</el-col>
			<el-col :span="6" class="h-[calc(100vh-115px)] flex flex-col justify-between">
				<el-row class="!block h-3/10">
					<div class="flex items-center mb-8px justify-between">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">冰箱销量销额</span>
							<img src="@/assets/bigScreen/icon_d.png" alt="" class="w-20px h-20px" />
						</div>
					</div>
					<div class="wrapper p-10px pb-0 h-[calc(100%-30px)] w-full" ref="sales" id="sales"></div>
				</el-row>
				<el-row class="my-10px">
					<div class="flex items-center mb-8px justify-between w-full">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">冰箱销量地图</span>
							<img src="@/assets/bigScreen/icon_d.png" alt="" class="w-20px h-20px" />
						</div>
						<span style="color: #6b76e3">{{ realMonth }}</span>
						<!-- <el-date-picker
							value-format="YYYY-MM"
							@change="fetchFridgeSalesMap"
							:disabled-date="disabledDate"
							v-model="realMonth"
							type="month"
							class="!w-120px"
							placeholder="月份"
							disabled
							size="small"
						/> -->
					</div>
					<div v-loading="loadSalesMap" element-loading-text="加载中..." class="wrapper p-10px w-full flex flex-col relative">
						<div class="flex justify-center">
							<span class="w-50px"></span>
							<div v-for="item of 5" :key="item" class="text-12px text-gray-500 w-[calc((100%-130px)/5)] mr-2px text-center">
								<div>{{ addThousand(fetchAxis(item, 'x')?.count) }}</div>
								<div class="text-10px">{{ fetchAxis(item, 'x')?.proportion }}</div>
							</div>
							<span class="w-50px text-10px text-gray-500 flex items-center">单位:台</span>
						</div>
						<img src="/@/assets/yellow.png" class="w-[calc((100%-120px)/5*3)] h-150px right-65px top-30px absolute" alt="" />
						<div v-for="(x, idx) of [5, 4, 3, 2, 1]" :key="x" class="flex justify-center">
							<div class="w-50px h-45px flex flex-col pr-5px items-end" :class="x !== 5 ? 'justify-end' : 'justify-between'">
								<div class="text-12px text-gray-500" v-if="idx === 0" :class="idx === 0 ? 'mb-5px' : ''">纯度(%)</div>
								<div class="text-12px text-gray-500">{{ fetchAxis(x, 'y')?.yAxis }}</div>
							</div>
							<span
								:style="fetchColor(x, y)"
								class="flex flex-col text-14px items-center justify-center h-45px w-[calc((100%-130px)/5)] items mr-2px mb-2px last:mr-0 last:mb-0"
								v-for="y of [1, 2, 3, 4, 5]"
								:key="y"
							>
								{{ addThousand(fetchMapItem(y, x)?.count) }}
								<!-- {{ y }},{{ x }} -->
								<span v-if="(x !== 5 || y !== 5) && (x !== 1 || y !== 1)" class="text-12px mt-2px">{{ fetchMapItem(y, x)?.proportion }}</span>
								<div v-else-if="x === 5 && y === 5" class="text-center">
									<div class="text-12px">{{ fetchMapItem(y, x)?.proportion }}</div>
								</div>
								<div v-else-if="x === 1 && y === 1" class="text-center">
									<div class="text-12px">{{ fetchMapItem(y, x)?.proportion }}</div>
								</div>
							</span>
							<div class="w-50px h-45px flex flex-col justify-center">
								<div class="text-12px text-gray-500">{{ addThousand(fetchAxis(x, 'y')?.count) }}</div>
								<div class="text-gray-500 mt-5px text-10px">{{ addThousand(fetchAxis(x, 'y')?.proportion) }}</div>
							</div>
						</div>
						<div class="flex justify-center">
							<span class="w-50px"></span>
							<span
								v-for="(item, yIdx) of amount"
								:key="item"
								class="justify-start flex text-12px text-gray-500 w-[calc((100%-130px)/5)] text-center"
							>
								{{ yIdx === 0 ? '' : item }}
							</span>
							<span class="w-50px text-12px text-gray-500">月销(箱)</span>
						</div>
					</div>
				</el-row>
				<el-row class="!block h-3/10 mb-15px">
					<div class="flex items-center mb-8px justify-between w-full">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">经营风险预警</span>
							<img src="@/assets/bigScreen/icon_d.png" alt="" class="w-20px h-20px" />
						</div>
						<span class="text-gray-500"> {{ riskHeader.total }}台 占比：{{ riskHeader.percent }}% </span>
					</div>
					<div class="wrapper p-10px pb-0 h-[calc(100%-30px)] w-full">
						<div class="flex text-gray-600 text-12px">
							<span
								class="border-1 border-solid px-5px cursor-pointer mr-10px first:ml-10px"
								v-for="item of riskTags"
								:key="item.name"
								@click="setKey(item.key)"
								:style="{
									'border-color': current.includes(item.key) ? item.color : '#C1D3EE',
								}"
							>
								{{ item.name }}
							</span>
						</div>
						<div ref="risk" id="risk" class="w-full h-[calc(100%-20px)]"></div>
					</div>
				</el-row>
			</el-col>
		</el-row>
	</div>
</template>
<script lang="ts" setup name="经营驾驶舱">
import useResize from '/@/hooks/useChartResize';
import * as echarts from 'echarts';
import {
	fetchFridgeCountApi,
	fetchFridgePatrolApi,
	fetchFridgeSalesMapApi,
	fetchMapDeptApi,
	fetchFridgeBrandApi,
	fetchFridgeListApi,
	fetchFridgeSalesApi,
	fetchFridgeAbnormalApi,
	fetchFridgeCumulativeSalesApi,
	fetchMapJsonApi,
} from '/@/api/screen';
import { configControllerGetSubdivision } from '/@/api/assetList';
import { Local } from '/@/utils/storage';
import dayjs, { Dayjs } from 'dayjs';
import type { CascaderProps } from 'element-plus';

var visitChart: echarts.ECharts | null;
var coldChart: echarts.ECharts | null;
var mapChart: echarts.ECharts | null;
var salesChart: echarts.ECharts | null;
var riskChart: echarts.ECharts | null;

class globalParamsClass {
	deptId: [string?] | [number?] | number = [Local.get('userInfo').deptId];
	month: string | null = dayjs().format('MM');
	year: string | number | null = dayjs().format('YYYY');
	adCode: string | null = '';
}

const tableData = ref<any>([]);
const timer = ref<any>(null);
const disabledDate = (current: Dayjs) => current && current > dayjs().endOf('day');
const years = Array.from({ length: new Date().getFullYear() - 2023 }, (_, i) => String(2024 + i));
const generateMonthsUntilCurrent = (currentMonth: number) => {
	console.log(currentMonth);
	const months = [];
	for (let i = 0; i <= currentMonth; i++) {
		const monthNumber = (i + 1).toString().padStart(2, '0');
		const monthName = `${i + 1}月`;
		months.push({ name: monthName, key: monthNumber });
	}
	return months;
};
const months = ref<any>([]);
months.value = generateMonthsUntilCurrent(new Date().getMonth());
const realMonth = ref<string>('');
const globalParams = ref<globalParamsClass>(new globalParamsClass());
const userInfo = Local.get('userInfo');
const amount = ['0', '10', '20', '30', '≥50'];
const visit = ref(null);
const cold = ref(null);
const sales = ref(null);
const map = ref(null);
const risk = ref(null);
const visitLoading = ref<boolean>(false);
const coldLoading = ref<boolean>(false);
const mapLoading = ref<boolean>(false);
const salesLoading = ref<boolean>(false);
const riskLoading = ref<boolean>(false);
const loadSalesMap = ref<boolean>(false);
const fridgeCount = ref<any>({});
const cascaderRef = ref<any>(null);
// const brandMonth = ref(dayjs().subtract(1, 'month').format('YYYY-MM'));
// const listMonth = ref(dayjs().format('YYYY-MM'));
const salesMap = ref<any>([]);
const others = ref<any>({});
const cumulativeSales = ref<any>({
	totalSales: [],
	totalSalesVolume: [],
});
const deptLevel = ref<number | string>('');
const current = ref<string[]>(['count5', 'count4', 'count1', 'count2', 'count7']);
const riskTags = [
	{ name: '低销量', color: '#0090FF', key: 'count5' },
	// { name: '未巡访', color: '#00BFF5', key: 'count5' },
	{ name: '低纯度', color: '#7C7DE2', key: 'count4' },
	{ name: '呆滞', color: '#00D792', key: 'count1' },
	{ name: '闲置', color: '#FBC93A', key: 'count2' },
	// { name: '缺货', color: '#C1D3EE', key: 'count5' },
	{ name: '缺品', color: '#FF6F6F', key: 'count7' },
	// { name: '缺价签', color: '#C1D3EE', key: 'count5' },
];
const riskData = ref<any>([]);
// const salesMapMonth = ref(dayjs().subtract(1, 'month').format('YYYY-MM'));
const column = [
	{ prop: 'rowName', label: '组织', width: 120, fix: true },
	{ prop: 'totalSales', label: '累计销额', width: 120 },
	{ prop: 'salesVolume', label: '累计销量', width: 120 },
	{ prop: 'avgSales', label: '台均销额', width: 80 },
	{ prop: 'avgSalesVolume', label: '台均销量', width: 80 },
	{ prop: 'devs', label: '冰箱台数', width: 80 },
	{ prop: 'patrolCoverage', label: '开机率', width: 80 },
	// { prop: 'patrolFrequency', label: '开机时长', width: 100 },
	{ prop: 'iceRoadRatio', label: '纯度', width: 80 },
];
const deptSelect = ref<any>([]);
const fetchOrgOptions = async (parentId?: number | null) => {
	return await configControllerGetSubdivision({ id: parentId });
	// cascaderOpt.value = data;
};

const cascaderProps: CascaderProps = {
	value: 'id',
	label: 'deptName',
	checkStrictly: true,
	lazy: true,
	lazyLoad: async (node, resolve) => {
		const { data }: any = await fetchOrgOptions(node.value || userInfo.deptId);
		deptSelect.value = data;
		const nodes = data.map((item: { deptName: any; id: any; level: number }) => ({
			deptName: item.deptName,
			id: item.id,
			leaf: item.level >= 6,
		}));
		resolve(nodes);
	},
};

const riskHeader = computed(() => {
	const percent = (riskData.value[riskData.value.length - 1]?.abnormalTotal / riskData.value[riskData.value.length - 1]?.total) * 100;
	return {
		total: riskData.value[riskData.value.length - 1]?.abnormalTotal || 0,
		percent: percent ? Math.ceil(percent) : 0,
	};
});

const renderData = computed(() => {
	const arr = riskData.value.map((item: { [x: string]: any }) => {
		const newItem: any = {};
		current.value.forEach((prop) => {
			newItem[prop] = item[prop];
		});
		return newItem;
	});
	return arr;
});

const setKey = (key: string) => {
	if (current.value.findIndex((item) => item === key) === -1) {
		current.value.push(key);
	} else {
		current.value.splice(
			current.value.findIndex((item) => item === key),
			1
		);
	}
	setOption();
};

const transformNumer = (number: number | string) => {
	if (number) {
		var str = number.toString();
		var reg = str.indexOf('.') > -1 ? /(\d)(?=(\d{3})+\.)/g : /(\d)(?=(?:\d{3})+$)/g;
		return str.replace(reg, '$1,');
	} else {
		return '--';
	}
};

const fetchFridgeCount = async () => {
	nextTick(() => {
		if (cascaderRef.value && cascaderRef.value.popperVisible) {
			cascaderRef.value.togglePopperVisible();
		}
	});
	const { data } = await fetchFridgeCountApi({
		deptId:
			globalParams.value.deptId && globalParams.value.deptId?.length !== 0 ? globalParams.value.deptId![globalParams.value.deptId!.length - 1] : null,
	});
	fridgeCount.value = data;
};
fetchFridgeCount();

const fetchColor = (x: number, y: number) => {
	// console.log(x, y);
	if (y === 1 && x === 1) {
		return {
			backgroundColor: '#565656',
			border: '2px solid #000000',
			color: '#FFFFFF',
		};
	} else if ((y === 2 && (x === 2 || x === 3 || x === 4 || x === 5)) || (x === 2 && (y === 4 || y === 5 || y === 3))) {
		return {
			backgroundColor: '#FF6F6F',
			border: '1px solid #fff',
			color: '#FFFFFF',
		};
	} else if (x === 1 && (y === 2 || y === 3 || y === 4 || y === 5)) {
		return {
			backgroundColor: '#6e6d6d',
			border: '1px solid #fff',
			color: '#FFFFFF',
		};
	} else if ((y === 3 && (x === 4 || x === 3 || x === 5)) || (x === 3 && (y === 4 || y === 5))) {
		return {
			backgroundColor: '#a0efc1',
			border: '1px solid #fff',
			color: '#188013',
			boxShadow: '0px 2px 4px 0px #E0D5C0',
		};
	} else if ((y === 4 && (x === 4 || x === 5)) || (x === 4 && y === 5)) {
		return {
			backgroundColor: 'rgb(48 222 141)',
			border: '1px solid #fff',
			color: '#fff',
			// boxShadow: '0px 2px 4px 0px #E0D5C0',
		};
	} else if (x === 5 && y === 5) {
		return {
			backgroundColor: 'rgb(23, 183, 109)',
			border: '1px solid #fff',
			color: '#fff',
			// boxShadow: 'inset 0px 1px 11px 0px #FFA219',
		};
	}
};

const fetchFridgeCumulativeSales = async () => {
	const { cloned } = useCloned(globalParams.value);
	if (cloned.value.month) cloned.value.month = cloned.value.month!.slice(cloned.value.month!.length - 2, cloned.value.month!.length);
	if (cloned.value.deptId && cloned.value.deptId.length !== 0) {
		cloned.value.deptId = cloned.value.deptId[cloned.value.deptId.length - 1];
	}
	const { data } = await fetchFridgeCumulativeSalesApi(cloned.value);
	data.totalSales = addThousand(data.totalSales, 4).split('');
	data.totalSalesVolume = addThousand(data.totalSalesVolume, 4).split('');
	cumulativeSales.value = data;
};
fetchFridgeCumulativeSales();

timer.value = setInterval(() => {
	if (Local.get('userInfo').deptLevel <= 3 || (deptLevel.value as number) <= 3) {
		fetchFridgeCumulativeSales();
	}
}, 180000);

onDeactivated(() => {
	clearInterval(timer.value);
});

const addThousand = (value: number, sep: number = 3) => {
	if (sep === 4) {
		const parts = String(value).split('.');
		parts[0] = parts[0].replace(/\B(?=(\d{4})+(?!\d))/g, ',');
		return parts.join('.');
	} else {
		const parts = String(value).split('.');
		parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
		return parts.join('.');
	}
};

const fetchFridgePatrol = async () => {
	const { cloned } = useCloned(globalParams.value);
	if (cloned.value.month) cloned.value.month = cloned.value.month!.slice(cloned.value.month!.length - 2, cloned.value.month!.length);
	if (cloned.value.deptId && cloned.value.deptId.length !== 0) {
		cloned.value.deptId = cloned.value.deptId[cloned.value.deptId.length - 1];
	}
	const { data } = await fetchFridgePatrolApi(cloned.value);
	visitLoading.value = false;
	nextTick(() => {
		if (!visitChart) visitChart = echarts.init(visit.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		option = {
			tooltip: {
				trigger: 'axis',
				backgroundColor: 'rgba(25, 30, 58, .8)',
				textStyle: {
					color: '#fff',
				},
			},
			grid: { top: '10%', left: '5%', right: '1%', bottom: '15%', containLabel: true },
			legend: {
				bottom: '10px',
				data: ['开机率', '台均纯度'],
				// data: ['开机率', '开机时长', '台均陈列'],
			},
			xAxis: [
				{
					type: 'category',
					axisTick: {
						alignWithLabel: true,
					},
					data: data.dateList.map((item: string) => item.slice(5, 10)),
				},
			],
			yAxis: [
				{
					type: 'value',
					name: '',
					position: 'left',
					alignTicks: true,
					axisLine: {
						show: false,
					},
				},
				{
					type: 'value',
					name: '',
					position: 'right',
					alignTicks: true,
					splitLine: {
						show: true,
						lineStyle: {
							type: 'dashed',
							color: 'rgba(83, 83, 83,.2)',
						},
					},
					axisLine: {
						show: false,
					},
				},
			],
			dataZoom: [
				{
					id: 'dataZoomY',
					show: true, //是否显示滑动条，不影响使用
					type: 'slider', // 这个 dataZoom 组件是 slider 型 dataZoom 组件
					startValue: data.dateList.length - 7,
					endValue: data.dateList.length - 1, // 一次性展示7个
					borderColor: 'transparent',
					fillerColor: '#ccc',
					zoomLock: true,
					showDataShadow: false, //是否显示数据阴影 默认auto
					backgroundColor: '#fff',
					showDetail: false, //即拖拽时候是否显示详细数值信息 默认true
					realtime: true,
					handleStyle: {
						color: '#ccc',
						borderColor: 'rgba(205,205,205,0)',
					},
					handleSize: '5px',
					height: 5,
					width: '100%',
					moveHandleSize: 0,
					// maxValueSpan: 4,
					// minValueSpan: 4,
					bottom: 3,
					brushSelect: false,
				},
				{
					type: 'inside',
					zoomOnMouseWheel: false, //滚轮是否触发缩放
					moveOnMouseMove: true, //鼠标滚轮触发滚动
					moveOnMouseWheel: true,
				},
			],
			series: [
				{
					name: '开机率',
					type: 'line',
					itemStyle: {
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{ offset: 0, color: '#00FFF3' },
							{ offset: 1, color: '#01CD4C' },
						]),
					},
					smooth: true,
					data: data.patrolCoverageList,
				},
				// {
				// 	name: '开机时长',
				// 	type: 'bar',
				// 	yAxisIndex: 1,
				// 	itemStyle: {
				// 		color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
				// 			{ offset: 0, color: '#48C2FF' },
				// 			{ offset: 1, color: '#48C2FF' },
				// 		]),
				// 		borderRadius: [10, 10, 0, 0],
				// 	},
				// 	data: data.patrolFrequencyList,
				// },
				{
					name: '台均纯度',
					// type: 'line',
					type: 'bar',
					barWidth: 20,
					itemStyle: {
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{ offset: 0, color: '#FFC965' },
							{ offset: 1, color: '#FF9835' },
						]),
						// borderRadius: [10, 10, 0, 0],
					},
					data: data.displayList,
				},
			],
		};
		option && visitChart.setOption(option);
	});
};

const fetchBrandColor = (name: string) => {
	if (name === '苏打水') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#42C6BF' },
			{ offset: 1, color: '#6CD4D8' },
		]);
	} else if (name === '冷萃') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#967D7B' },
			{ offset: 1, color: '#570F0F' },
		]);
	} else if (name === '其他') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#56ADEB' },
			{ offset: 1, color: '#270049' },
		]);
	} else if (name === 'C1天') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#C6C442' },
			{ offset: 1, color: '#D8D16C' },
		]);
	} else if (name === '凉白开') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#C64242' },
			{ offset: 1, color: '#D86C6C' },
		]);
	} else if (name === '茶系列') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#6CD875' },
			{ offset: 1, color: '#42C68E' },
		]);
	} else if (name === '天豹') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#FF7100' },
			{ offset: 1, color: '#D7AD6A' },
		]);
	} else if (name === '芒顿') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#5342C6' },
			{ offset: 1, color: '#6A96D7' },
		]);
	}
};

const fetchFridgeBrand = async (lastMonth?: string) => {
	const { data } = await fetchFridgeBrandApi(
		Object.assign(
			{
				month: !lastMonth
					? globalParams.value.year + '-' + (globalParams.value.month ? globalParams.value.month : dayjs().format('MM'))
					: dayjs().subtract(1, 'month').format('YYYY-MM'),
			},
			{
				deptId:
					globalParams.value.deptId && globalParams.value.deptId?.length !== 0
						? globalParams.value.deptId![globalParams.value.deptId!.length - 1]
						: null,
			}
		)
	);
	const filter = data.filter((item: { name: string }) => item.name !== '其他');
	others.value = data.filter((item: { name: string }) => item.name === '其他')[0];
	const empty = filter.every((item: { value: number; subValue: number }) => item.value == 0 && item.subValue == 0);
	if (empty) {
		// 如果都是空的 都等于1才能显示出来
		filter.map((item: { value: number; subValue: number; empty: boolean }) => {
			item.value = 1;
			item.subValue = 1;
			item.empty = true;
		});
	}

	filter.map((item: any) => {
		item.count = item.value;
		item.value = item.subValue;
		item.itemStyle = {
			color: fetchBrandColor(item.name),
		};
		if (item.name === '其他') {
			item.real = {
				count: item.count,
				subValue: item.subValue,
			};
			item.count = 5;
			item.special = true;
			item.value = 5;
			item.subValue = 5;
		}
	});
	filter.sort((a: { subValue: number }, b: { subValue: number }) => b.subValue - a.subValue);
	filter[0].value = filter[0].value + 1;
	filter[0].special = true;
	coldLoading.value = false;
	nextTick(() => {
		if (!coldChart) coldChart = echarts.init(cold.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		option = {
			tooltip: {
				formatter: (info: any) => {
					const subValue = info.data?.empty ? 0 : info.data?.name === '其他' ? info.data?.real.subValue : info.data?.subValue;
					const count = info.data?.empty ? 0 : info.data?.name === '其他' ? info.data?.real.count : info.data?.count;
					return ['<div>' + info.name + '</div>', '<div>' + '冰冻率:' + subValue + '%' + '</div> <div>' + '台均排面:' + count + '</div>'].join('');
				},
			},
			series: [
				{
					breadcrumb: {
						show: false,
					},
					roam: false,
					left: '0%',
					right: '0%',
					nodeClick: false,
					top: '2%',
					bottom: '2%',
					type: 'treemap',
					label: {
						// backgroundColor: '#fff',
						// color: '#000',
						// position: ['5%', '5%'],
						formatter: (params: any) => {
							const maxName = filter[0].name;
							const subValue = params.data?.empty ? 0 : params.data?.subValue;
							const count = params.data?.empty ? 0 : params.data?.count;
							let arr = [
								'{name|' + params.name + '}',
								// '{budget|' + subValue + '%' + '}',
								// '{rightBudget|' + params.data?.count + '}',
								params.name === maxName ? '{budget|' + '冰冻率: ' + subValue + '%' + '}' : '{budget|' + subValue + '%' + '}',
								params.name === maxName ? '{rightBudget|' + '台均排面: ' + count + '}' : '{rightBudget|' + count + '}',
							];
							return arr.join('\n');
						},
						rich: {
							budget: {
								fontSize: 14,
								padding: [5, 0],
							},
							rightBudget: {
								fontSize: 14,
								// padding: [0, 10, 0, 0],
							},
							right: {
								padding: [0, 0, 0, 20],
							},
							name: {
								padding: [5, 0, 0],
								fontSize: 16,
								color: '#fff',
							},
						},
					},
					itemStyle: {
						gapWidth: 4,
						borderRadius: 3,
						shadowBlur: 4,
						shadowColor: 'rgba(154, 163, 183, 0.8)',
						shadowOffsetX: 0,
						shadowOffsetY: 2,
					},
					data: filter,
				},
			],
		};
		option && coldChart.setOption(option);
	});
};

const fetchMap = async (needClear = true) => {
	try {
		const { data: map } = await fetchMapJsonApi({
			deptId:
				globalParams.value.deptId && globalParams.value.deptId?.length !== 0
					? globalParams.value.deptId![globalParams.value.deptId!.length - 1]
					: userInfo.deptId,
		});
		const { cloned } = useCloned(globalParams.value);
		if (!needClear) cloned.value.deptId = [];
		const { data } = await fetchMapDeptApi({
			deptId: cloned.value.deptId && cloned.value.deptId?.length !== 0 ? cloned.value.deptId![cloned.value.deptId!.length - 1] : '',
			adCode: cloned.value.adCode,
		});
		console.log(data);
		nextTick(() => {
			if (!mapChart) mapChart = echarts.init(map.value as unknown as HTMLElement);
			echarts.registerMap('map', map);
			const option = {
				tooltip: {
					show: true,
					trigger: 'item',
					position: function (point, params, dom, rect, size) {
						var x = 0; // x坐标位置
						var y = 0; // y坐标位置
						// 当前鼠标位置
						var pointX = point[0];
						var pointY = point[1];
						// 提示框大小
						var boxWidth = size.contentSize[0];
						var boxHeight = size.contentSize[1];

						// boxWidth > pointX 说明鼠标左边放不下提示框
						if (boxWidth > pointX) {
							x = pointX + 10;
						} else {
							// 左边放的下
							x = pointX - boxWidth - 10;
						}

						// boxHeight > pointY 说明鼠标上边放不下提示框
						if (boxHeight > pointY) {
							y = 5;
						} else {
							// 上边放得下
							y = pointY - boxHeight;
						}
						return [x, y];
					},
					enterable: true,
					// confine: true,
					textStyle: {
						fontSize: 13,
						color: '#fff',
					},
					backgroundColor: 'rgba(0,0,0,0.62)',
					triggerOn: 'click',
					formatter: function (params: { data: { deptVos: any[]; adCode: any } }) {
						if (params) {
							let tipHtml = params.data?.deptVos
								.map((item: any) => ({ name: item.deptName, id: item.id, code: params.data?.adCode }))
								.map((item: any) => {
									const data = item.id + ';' + item.code;
									return `<div class='mb-10px last:mb-0 flex justify-between'>
						  		<span class='ui-maptxt'>${item.name || '市'}</span>
   								<span onclick="onButtonClick('${data}')" id="check-detail-btn" class="tip-btn">查看</span>
								</div>`;
								})
								.join('');
							return tipHtml;
						} else {
							return '';
						}
					},
				},
				geo: [
					{
						map: 'map',
						aspectScale: 0.85,
						zoom: 0.55, // 缩放
						layoutCenter: ['50%', '50%'],
						layoutSize: '180%',
						show: true,
						roam: false,
						label: {
							emphasis: {
								show: false,
								areaColor: {
									type: 'linear',
									x: 0,
									y: 0,
									x2: 0,
									y2: 1,
									colorStops: [
										{
											offset: 0,
											color: '#FFC965',
										},
										{
											offset: 1,
											color: '#FF9835',
										},
									],
								},
							},
						},
						itemStyle: {
							normal: {
								borderColor: '#c0f3fb',
								borderWidth: 1,
								// shadowColor: '#8cd3ef',
								// shadowOffsetY: 10,
								// shadowBlur: 120,
								areaColor: '#93A7F0',
							},
						},
					},
					// 重影
					{
						type: 'map',
						map: 'map',
						zlevel: -1,
						aspectScale: 0.85,
						zoom: 0.55, // 缩放
						layoutCenter: ['50.5%', '51%'],
						layoutSize: '180%',
						roam: false,
						silent: true,
						itemStyle: {
							normal: {
								borderWidth: 0,
								// borderColor:"rgba(17, 149, 216,0.6)",
								borderColor: 'rgba(58,149,253,0.8)',
								// shadowColor: 'rgba(172, 122, 255,0.5)',
								// shadowOffsetY: 5,
								// shadowBlur: 15,
								areaColor: '#7287D5',
							},
						},
					},
					{
						type: 'map',
						map: 'map',
						zlevel: -2,
						aspectScale: 0.85,
						zoom: 0.55, // 缩放
						layoutCenter: ['51%', '52%'],
						layoutSize: '180%',
						roam: false,
						silent: true,
						itemStyle: {
							normal: {
								borderWidth: 0,
								// borderColor: "rgba(57, 132, 188,0.4)",
								borderColor: 'rgba(58,149,253,0.6)',
								// shadowColor: 'rgba(65, 214, 255,1)',
								// shadowOffsetY: 5,
								// shadowBlur: 15,
								areaColor: '#677BC5',
							},
						},
					},
				],
				series: [
					{
						name: '',
						type: 'map',
						selectedMode: false,
						map: 'map', // 自定义扩展图表类型
						aspectScale: 0.85,
						zoom: 0.55, // 缩放
						showLegendSymbol: true,
						label: {
							show: false,
							emphasis: {
								areaColor: {
									type: 'linear',
									x: 0,
									y: 0,
									x2: 0,
									y2: 1,
									colorStops: [
										{
											offset: 0,
											color: '#FFC965',
										},
										{
											offset: 1,
											color: '#FF9835',
										},
									],
								},
								// show: false,
							},
						},
						itemStyle: {
							areaColor: {
								type: 'linear',
								x: 0,
								y: 0,
								x2: 0,
								y2: 1,
								colorStops: [
									{
										offset: 0,
										color: '#E0EDFE',
									},
									{
										offset: 1,
										color: '#E9F2FE',
									},
								],
							},
							borderColor: '#a0c2ef',
							borderWidth: 1,
							emphasis: {
								show: false,
								color: '#fff',
								areaColor: {
									type: 'linear',
									x: 0,
									y: 0,
									x2: 0,
									y2: 1,
									colorStops: [
										{
											offset: 0,
											color: '#FFC965',
										},
										{
											offset: 1,
											color: '#FF9835',
										},
									],
								},
							},
						},
						layoutCenter: ['50%', '50%'],
						layoutSize: '180%',
						markPoint: {
							symbol: 'none',
						},
						data,
					},
				],
			};
			mapChart.setOption(option);
		});
	} catch {
		return false;
	}
};

window.onButtonClick = (data: any) => {
	globalParams.value.deptId = [Number(data.split(';')[0])];
	globalParams.value.adCode = data.split(';')[1];
	refreshAll(false);
};

const rowStyle = ({ rowIndex }: any) => {
	if (rowIndex % 2 === 0) {
		return 'background: transparent';
	} else {
		return 'background: rgba(184, 206, 235, .3)';
	}
};

const fetchFridgeSales = async () => {
	coldLoading.value = true;
	const { cloned } = useCloned(globalParams.value);
	if (cloned.value.month) cloned.value.month = cloned.value.month!.slice(cloned.value.month!.length - 2, cloned.value.month!.length);
	if (cloned.value.deptId && cloned.value.deptId.length !== 0) {
		cloned.value.deptId = cloned.value.deptId[cloned.value.deptId.length - 1];
	}
	const { data } = await fetchFridgeSalesApi(cloned.value);
	coldLoading.value = false;
	nextTick(() => {
		if (!salesChart) salesChart = echarts.init(sales.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		option = {
			tooltip: {
				trigger: 'axis',
				axisPointer: {
					crossStyle: {
						color: '#999',
					},
				},
			},
			grid: { top: '20%', left: '5%', right: '10%', bottom: '20%', containLabel: true },
			legend: {
				bottom: '10px',
				data: ['销量', '销额'],
			},
			dataZoom: [
				{
					id: 'dataZoomY',
					// start: 100,
					show: true, //是否显示滑动条，不影响使用
					type: 'slider', // 这个 dataZoom 组件是 slider 型 dataZoom 组件
					startValue: data.dateList.length - 7,
					endValue: data.dateList.length - 1,
					borderColor: 'transparent',
					fillerColor: '#ccc',
					zoomLock: true,
					showDataShadow: false, //是否显示数据阴影 默认auto
					backgroundColor: '#fff',
					showDetail: false, //即拖拽时候是否显示详细数值信息 默认true
					realtime: true, //是否实时更新
					handleStyle: {
						color: '#ccc',
						borderColor: 'rgba(205,205,205,0)',
					},
					handleSize: '5px',
					height: 5,
					width: '100%',
					moveHandleSize: 0,
					// maxValueSpan: 4,
					// minValueSpan: 4,
					bottom: 3,
					brushSelect: false,
				},
				{
					type: 'inside',
					start: 0,
					zoomOnMouseWheel: false, //滚轮是否触发缩放
					moveOnMouseMove: true, //鼠标滚轮触发滚动
					moveOnMouseWheel: true,
				},
			],
			xAxis: [
				{
					type: 'category',
					axisTick: {
						alignWithLabel: true,
					},
					axisLabel: {
						interval: 0,
					},
					data: data.dateList.map((item: string) => item.slice(5, 10)),
				},
			],
			yAxis: [
				{
					type: 'value',
					name: `单位: ${data.unit === 0 ? '箱' : data.unit === 1 ? '千箱' : '万箱'}`,
					position: 'left',
					// interval: 10,
					axisLine: {
						show: false,
					},
				},
				{
					type: 'value',
					name: `单位: ${data.unit === 0 ? '元' : data.unit === 1 ? '千元' : '万元'}`,
					// interval: 5,
					position: 'right',
					splitLine: {
						show: true,
						lineStyle: {
							type: 'dashed',
							color: 'rgba(83, 83, 83,.2)',
						},
					},
					axisLine: {
						show: false,
					},
				},
			],
			series: [
				{
					name: '销量',
					type: 'bar',
					color: '#F2586E',
					barWidth: 20,
					tooltip: {
						valueFormatter: function (value) {
							return addThousand(value as number) + `${data.unit === 0 ? '箱' : data.unit === 1 ? '千箱' : '万箱'}`;
						},
					},
					data: data.salesVolumeList,
				},
				{
					name: '销额',
					type: 'line',
					color: '#FFD15C',
					yAxisIndex: 1,
					tooltip: {
						valueFormatter: function (value) {
							return addThousand(value as number) + `${data.unit === 0 ? '元' : data.unit === 1 ? '千元' : '万元'}`;
						},
					},
					data: data.salesAmountList,
				},
			],
		};
		option && salesChart.setOption(option);
	});
};

const setOption = () => {
	type EChartsOption = echarts.EChartsOption;
	var option: EChartsOption;
	option = {
		tooltip: {
			trigger: 'axis',
			axisPointer: {
				type: 'shadow',
			},
			formatter: (params: any) => {
				let res = '';
				const sum = riskData.value.filter((item: { reportAt: string | any[] }) => item.reportAt.includes(params[0].axisValue))[0];
				for (let i = 0; i < params.length; i++) {
					if (params[i].value != 0) {
						res += `<span style="background: ${
							params[i].color
						}; height:10px; width: 10px; border-radius: 50%;display: inline-block;margin-right:10px;"></span> ${params[i].seriesName} :${addThousand(
							params[i].data
						)}<br/>`;
					}
				}
				return `<div>${params[0].axisValue}</div>` + `总数 :${addThousand(sum.distinctTotal)}<br/>` + res;
			},
		},
		dataZoom: [
			{
				id: 'dataZoomY',
				// start: 0,
				show: true, //是否显示滑动条，不影响使用
				type: 'slider', // 这个 dataZoom 组件是 slider 型 dataZoom 组件
				startValue: riskData.value.length - 7,
				endValue: riskData.value.length - 1,
				borderColor: 'transparent',
				fillerColor: '#ccc',
				zoomLock: true,
				showDataShadow: false, //是否显示数据阴影 默认auto
				backgroundColor: '#fff',
				showDetail: false, //即拖拽时候是否显示详细数值信息 默认true
				realtime: true, //是否实时更新
				handleStyle: {
					color: '#ccc',
					borderColor: 'rgba(205,205,205,0)',
				},
				handleSize: '5px',
				height: 5,
				width: '100%',
				moveHandleSize: 0,
				// maxValueSpan: 4,
				// minValueSpan: 4,
				bottom: 3,
				brushSelect: false,
			},
			{
				type: 'inside',
				start: 0,
				zoomOnMouseWheel: false, //滚轮是否触发缩放
				moveOnMouseMove: true, //鼠标滚轮触发滚动
				moveOnMouseWheel: true,
			},
		],
		grid: { top: '25%', left: '5%', right: '1%', bottom: '10%', containLabel: true },
		xAxis: [
			{
				type: 'category',
				axisTick: {
					alignWithLabel: true,
				},
				axisLabel: {
					interval: 0,
				},
				data: riskData.value.map((item: { reportAt: any }) => item.reportAt.slice(5, 10)),
			},
		],
		yAxis: [
			{
				type: 'value',
				// interval: 150,
				splitLine: {
					show: true,
					lineStyle: {
						type: 'dashed',
						color: 'rgba(83, 83, 83,.2)',
					},
				},
				name: '单位：台',
				position: 'left',
				axisLine: {
					show: false,
				},
			},
		],
		series: [
			{
				name: '低销量',
				barWidth: 20,
				type: 'bar',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				color: '#0090FF',
				data: renderData.value.map((item: { count5: any }) => item.count5),
			},
			{
				name: '低纯度',
				color: '#7C7DE2',
				type: 'bar',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				data: renderData.value.map((item: { count4: any }) => item.count4),
			},
			{
				name: '呆滞',
				type: 'bar',
				color: '#00D792',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				data: renderData.value.map((item: { count1: any }) => item.count1),
			},
			{
				name: '闲置',
				color: '#FBC93A',
				type: 'bar',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				data: renderData.value.map((item: { count2: any }) => item.count2),
			},
			{
				name: '缺品',
				type: 'bar',
				color: '#FF6F6F',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				data: renderData.value.map((item: { count7: any }) => item.count7),
			},
		],
	};
	option && riskChart!.setOption(option);
};

const fetchRisks = async () => {
	riskLoading.value = true;
	let obj = {
		limit: 100,
		deptId:
			globalParams.value.deptId && globalParams.value.deptId?.length !== 0
				? globalParams.value.deptId![globalParams.value.deptId!.length - 1]
				: userInfo.deptId,
		dateType: 0,
		dateValue: '',
	};
	if (globalParams.value.month) {
		obj.dateType = 2;
		obj.dateValue = globalParams.value.year + (globalParams.value.month ? '-' + globalParams.value.month : '');
	} else {
		obj.dateType = 1;
		obj.dateValue = (globalParams.value.year as string) || dayjs().format('YYYY');
	}
	const { data } = await fetchFridgeAbnormalApi(obj);
	riskData.value = data.reverse();
	riskLoading.value = false;
	nextTick(() => {
		if (!riskChart) riskChart = echarts.init(risk.value as unknown as HTMLElement);
		setOption();
	});
};

const fetchFridgeList = async (lastMonth?: string) => {
	const { data } = await fetchFridgeListApi(
		Object.assign(
			{
				month: !lastMonth
					? globalParams.value.year + '-' + (globalParams.value.month ? globalParams.value.month : dayjs().format('MM'))
					: dayjs().subtract(1, 'month').format('YYYY-MM'),
			},
			{
				deptId:
					globalParams.value.deptId && globalParams.value.deptId?.length !== 0
						? globalParams.value.deptId![globalParams.value.deptId!.length - 1]
						: null,
			}
		)
	);
	tableData.value = data;
};
fetchFridgeList('init');

const fetchFridgeSalesMap = async (lastMonth?: string) => {
	realMonth.value = !lastMonth
		? !globalParams.value.month
			? globalParams.value.year + '-' + dayjs().format('MM')
			: globalParams.value.year + '-' + globalParams.value.month
		: dayjs().subtract(1, 'month').format('YYYY-MM');
	loadSalesMap.value = true;
	try {
		const { data } = await fetchFridgeSalesMapApi(
			Object.assign(
				{
					month: !lastMonth
						? globalParams.value.year + '-' + (globalParams.value.month ? globalParams.value.month : dayjs().format('MM'))
						: dayjs().subtract(1, 'month').format('YYYY-MM'),
				},
				{
					deptId:
						globalParams.value.deptId && globalParams.value.deptId?.length !== 0
							? globalParams.value.deptId![globalParams.value.deptId!.length - 1]
							: null,
				}
			)
		);
		salesMap.value = data;
		loadSalesMap.value = false;
	} catch {
		loadSalesMap.value = false;
	}
};
fetchFridgeSalesMap('init');

const fetchMapItem = (x: number, y: number) => {
	return salesMap.value.filter((item: { xaxis: any; yaxis: any }) => item.xaxis === x && item.yaxis === y)[0];
};

const fetchAxis = (x: number, type = 'x') => {
	// yAxis
	const sales = salesMap.value.filter((item: { xaxis: any; yaxis: any }) => item.xaxis === x && item.yaxis === 6)[0];
	const salesY = salesMap.value.filter((item: { xaxis: any; yaxis: any }) => item.xaxis === 6 && item.yaxis === x)[0];
	if (sales && type === 'x') {
		if (x === 5) {
			return {
				yAxis: '>80%',
				count: sales.count,
				proportion: sales.proportion,
			};
		} else if (x === 4) {
			return {
				yAxis: '70~80%',
				count: sales.count,
				proportion: sales.proportion,
			};
		} else if (x === 3) {
			return {
				yAxis: '60~70%',
				count: sales.count,
				proportion: sales.proportion,
			};
		} else if (x === 2) {
			return {
				yAxis: '40~60%',
				count: sales.count,
				proportion: sales.proportion,
			};
		} else if (x === 1) {
			return {
				yAxis: '0~40%',
				count: sales.count,
				proportion: sales.proportion,
			};
		}
	} else if (salesY && type === 'y') {
		if (x === 5) {
			return {
				yAxis: '≥80',
				count: salesY.count,
				proportion: salesY.proportion,
			};
		} else if (x === 4) {
			return {
				yAxis: '70',
				count: salesY.count,
				proportion: salesY.proportion,
			};
		} else if (x === 3) {
			return {
				yAxis: '60',
				count: salesY.count,
				proportion: salesY.proportion,
			};
		} else if (x === 2) {
			return {
				yAxis: '40',
				count: salesY.count,
				proportion: salesY.proportion,
			};
		} else if (x === 1) {
			return {
				yAxis: '0',
				count: salesY.count,
				proportion: salesY.proportion,
			};
		}
	}
};

const refreshAll = (needClear = true) => {
	if (globalParams.value.deptId && globalParams.value.deptId?.length !== 0) {
		const id = globalParams.value.deptId![globalParams.value.deptId!.length - 1];
		const found = deptSelect.value.filter((item: { id: any }) => item.id === id);
		let level = undefined;
		if (found && found.length !== 0) {
			level = deptSelect.value.filter((item: { id: any }) => item.id === id)[0].level;
		}
		if (level && level > 3 && timer.value) clearInterval(timer.value);
	}
	if (needClear) globalParams.value.adCode = '';
	fetchMap(needClear);
	fetchFridgeCount();
	fetchFridgePatrol();
	fetchFridgeBrand();
	fetchFridgeList();
	fetchFridgeSales();
	fetchFridgeSalesMap();
	fetchRisks();
	fetchFridgeCumulativeSales();
};

const changeYear = () => {
	globalParams.value.month = '01';
	if (globalParams.value.year !== dayjs().format('YYYY')) {
		months.value = generateMonthsUntilCurrent(11);
	} else {
		months.value = generateMonthsUntilCurrent(new Date().getMonth());
	}
	refreshAll();
};

const resize = () => {
	if (!visitChart && !visitLoading.value) visitChart = echarts.init(visit.value as unknown as HTMLElement);
	if (visitChart && !visitLoading.value) visitChart.resize();
	if (!coldChart && !coldLoading.value) coldChart = echarts.init(cold.value as unknown as HTMLElement);
	if (coldChart && !coldLoading.value) coldChart.resize();
	if (!mapChart && !mapLoading.value) mapChart = echarts.init(map.value as unknown as HTMLElement);
	if (mapChart && !mapLoading.value) mapChart.resize();
	if (!salesChart && !salesLoading.value) salesChart = echarts.init(sales.value as unknown as HTMLElement);
	if (salesChart && !salesLoading.value) salesChart.resize();
	if (!riskChart && !riskLoading.value) riskChart = echarts.init(risk.value as unknown as HTMLElement);
	if (riskChart && !riskLoading.value) riskChart.resize();
};

onMounted(() => {
	fetchFridgePatrol();
	fetchFridgeBrand('init');
	fetchMap();
	fetchFridgeSales();
	fetchRisks();
});

defineExpose({
	resize,
	detectedDom: [visit, cold, sales, map, risk],
});

useResize();
</script>

<style lang="scss" scoped>
:deep(.el-input.is-disabled i),
:deep(.el-input.is-disabled input) {
	cursor: default;
}
.items {
	background: #8f8d8d;
	color: #ffffff;
	border: 1px solid #ffffff;
}
:deep(.tip-btn) {
	padding: 2px 10px;
	margin-left: 5px;
	background: #6b76e3;
	border-radius: 3px;
	cursor: pointer;
}
.bg {
	background-image: url('@/assets/bigScreen/bg.png');
	:deep(.el-input__wrapper),
	:deep(.el-select__wrapper),
	:deep(.block .el-select__wrapper) {
		border: 1px solid #6094f8;
		background: transparent;
	}
	:deep(.el-table--fit) {
		background: transparent;
	}
	:deep(.el-table__header tr) {
		background: transparent;
		th:last-child {
			border-right-style: solid !important;
			border-right-color: rgba(0, 161, 234, 0.22) !important;
		}
	}
	:deep(.el-table--large .cell) {
		padding: 0;
	}
	:deep(.el-cascader .el-input.is-focus .el-input__wrapper),
	:deep(.el-select__wrapper.is-focused),
	:deep(.block .el-select__wrapper.is-focuse),
	:deep(.el-input__wrapper.is-focus) {
		box-shadow: none;
	}

	.header {
		background-image: url('@/assets/bigScreen/header.png');
		background-repeat: no-repeat;
		background-size: 100% 100%;
		font-weight: bold;
		font-size: 32px;
		color: #283baf;
	}
	.blue {
		// box-shadow: 0 4px 8px 0 #B0C6BB;
		background-repeat: no-repeat;
		background-size: 100% 100%;
		background-image: url('@/assets/bigScreen/blue.png');
	}
	.sky {
		background-size: 100% 100%;
		// box-shadow: 0 4px 8px 0 #B0C6BB;
		background-repeat: no-repeat;
		background-image: url('@/assets/bigScreen/skyBlue.png');
	}
	.green {
		background-size: 100% 100%;
		// box-shadow: 0 4px 8px 0 #B0C6BB;
		background-repeat: no-repeat;
		background-image: url('@/assets/bigScreen/green.png');
	}
}
.wrapper {
	background: linear-gradient(180deg, #deecfe 0%, #f5f8fd 100%);
	box-shadow: 0px 2px 10px 0px rgba(154, 163, 183, 0.5), inset 0px 2px 3px 0px rgba(255, 255, 255, 0.5);
	border-radius: 4px;
	border: 1px solid #ffffff;
}
.money {
	> span {
		text-align: center;
		display: inline-block;
		background: #ffaa6f;
		box-shadow: 0px 2px 4px 0px rgba(154, 163, 183, 0.5);
		border-radius: 2px;
		font-weight: bold;
		font-size: 38px;
		color: #ffffff;
	}
}
.amount {
	> span {
		text-align: center;
		display: inline-block;
		background: linear-gradient(144deg, #9e6cfa 0%, #41a3f9 100%);
		box-shadow: 0px 2px 4px 0px rgba(154, 163, 183, 0.5);
		border-radius: 2px;
		font-weight: bold;
		font-size: 38px;
		color: #ffffff;
	}
}
</style>
