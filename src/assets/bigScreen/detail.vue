<template>
	<div class="bg w-full h-full bg-no-repeat">
		<div id="dept-pop" class="flex px-24px justify-between header text-center leading-50px h-65px w-full relative">
			<div>
				<el-popover
					:visible="popVis"
					:popper-style="{ background: '#F8FAFE', borderRadius: '8px', boxShadow: '0px 8px 20px 0px rgba(36, 53, 117, 0.15)' }"
					:show-arrow="false"
					placement="bottom"
					trigger="click"
					width="auto"
				>
					<template #reference>
						<div class="dept-select flex items-center w-180px justify-between target cursor-not-allowed">
							<el-tooltip
								v-if="renderSearchName.fullName"
								effect="dark"
								:content="renderSearchName.fullName"
								placement="bottom"
								:append-to="targetElement"
							>
								<span>{{ renderSearchName.name }}</span>
							</el-tooltip>
							<span v-else>{{ renderSearchName.name }}</span>
							<img
								src="@/assets/bigScreen/arrow-down.png"
								class="w-16px h-16px transition-transform duration-300"
								:class="{ 'rotate-180': popVis }"
								alt=""
							/>
						</div>
					</template>
					<div class="">
						<el-select
							clearable
							class="mr-10px dept-select"
							@visible-change="handleSelectVisibleChange"
							remote-show-suffix
							v-model="globalParams.deptName"
							filterable
							remote
							placeholder="请选择组织"
							:remote-method="deptRemoteMethod"
							:loading="deptLoading"
							style="width: 240px"
							@change="changeDept"
						>
							<el-option v-for="item in deptOptions" :key="item.deptId" :value="item.deptName">
								<el-tooltip effect="dark" :content="item.deptAllName" placement="right">
									{{ item.deptName }}
								</el-tooltip>
							</el-option>
						</el-select>
						<el-select-v2
							clearable
							@visible-change="handleSelectVisibleChange"
							remote-show-suffix
							v-model="globalParams.dealerName"
							filterable
							remote
							reserve-keyword
							placeholder="搜索/选择经销商"
							:remote-method="dealerRemoteMethod"
							:loading="dealerLoading"
							style="width: 240px"
							@change="changeDealer"
							:props="{
								label: 'sfaDealerName',
								value: 'userId',
							}"
							:options="dealerOptions"
							class="dealer-select"
						>
							<template #default="{ item }">
								<el-tooltip effect="dark" :content="item.regionName + item.partitionName + item.departmentName + item.officeName" placement="right">
									{{ item.sfaDealerName }}
								</el-tooltip>
							</template>
						</el-select-v2>
						<el-button
							class="ml-10px"
							color="#4977EF"
							@click="
								() => {
									popVis = !popVis;
									refreshAll(true);
								}
							"
						>
							查询
						</el-button>
					</div>
				</el-popover>
			</div>
			<div class="text-bold text-32px absolute left-1/2" style="transform: translateX(-50%)">冰箱管理驾驶舱</div>
			<div>
				<el-select size="default" @change="changeYear" v-model="globalParams.year" placeholder="年度" class="!w-120px">
					<el-option v-for="item in years" :key="item" :label="item" :value="item" />
				</el-select>
				<el-select size="default" clearable @change="refreshAll" v-model="globalParams.month" placeholder="月度" class="!w-120px ml-10px">
					<el-option v-for="item in months" :key="item.key" :label="item.name" :value="item.key" />
				</el-select>
			</div>
		</div>
		<el-row class="px-24px py-20px h-[calc((100vh-115px)/2)]">
			<el-button color="#4977EF" style="border-radius: 4px" size="small" @click="router.push('/bigScreen/new')">
				<img src="@/assets/bigScreen/icon_fh@2x.png" class="w-16px h-16px mr-5px" alt="" />
				返回
			</el-button>
			<el-row class="!mt-14px w-full h-[calc(100%-24px)]">
				<el-col :span="6">
					<div class="ava p-7px h-full w-full rounded-12px relative">
						<div class="text-white h-3/10 flex pb-20px">
							<div class="w-1/4"></div>
							<div class="flex justify-end flex-col">
								<div class="text-20px mb-5px">{{ globalParams.name }}</div>
								<div>{{ globalParams.fullName }}</div>
							</div>
						</div>
						<img src="@/assets/bigScreen/ava.png" class="w-70px h-90px absolute left-20px" style="top: calc(30% - 85px)" />
						<div class="bg-white flex rounded-12px flex-wrap p-30px h-7/10">
							<div v-for="(item, index) of avaArr" :key="index" class="w-1/2 flex first:mb-30px">
								<img :src="getImageUrl(item.img)" alt="" class="w-40px h-40px mr-10px" />
								<div>
									<div>{{ item.name }}</div>
									<div class="text-20px my-5px">
										{{ infoData[item.key] === '' || infoData[item.key] === null || infoData[item.key] === undefined ? '--' : infoData[item.key] }}
									</div>
									<div>
										<span>{{ item.sub }}</span>
										<span style="color: #f08312" v-if="index !== 0">
											{{
												infoData[item.subKey] === '' || infoData[item.subKey] === null || infoData[item.subKey] === undefined
													? index === 0
														? ''
														: '--'
													: infoData[item.subKey]
											}}
											{{ infoData[item.unit] }} {{ item.unit }}
										</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</el-col>
				<el-col :span="12" class="px-20px h-full !flex flex-col justify-between">
					<div class="wrapper p-10px w-full h-full">
						<el-row class="!block h-1/2">
							<div class="flex items-center mb-8px">
								<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
								<span class="font-bold text-18px mx-5px">质量管理</span>
							</div>
							<!-- <div class="wrapper p-10px h-full w-full" ref="visit" id="visit"></div> -->
							<div class="h-[calc(100%-30px)] h-[calc(100%-30px)] w-full flex flex-wrap justify-between items-center">
								<div
									v-for="(item, index) of qualityArr"
									:key="item.key"
									class="w-3/10 py-6px px-16px border border-solid border-gray-300 rounded-8px"
								>
									<div class="flex justify-between">
										<span class="text-14px">{{ item.name }}</span>
										<span class="text-12px">
											{{ item.sub }}: <span style="color: #f08312">{{ infoData[item.subKey] || '--' }}%</span>
										</span>
									</div>
									<div class="flex justify-between items-center">
										<span class="text-14px">
											<span class="text-18px">{{ infoData[item.key] || '--' }}</span>
											{{ index !== 0 ? '台' : '个' }}
										</span>
										<img :src="getImageUrl(index + 1)" class="w-24px h-24px" alt="" />
									</div>
								</div>
							</div>
						</el-row>
						<el-row class="!block h-1/2">
							<div class="flex items-center mb-8px justify-between w-full pt-10px">
								<div class="flex items-center">
									<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
									<span class="font-bold text-18px mx-5px">经营风险</span>
								</div>
							</div>
							<div class="flex flex-wrap justify-between items-center h-[calc(100%-30px)] w-full">
								<div v-for="item of riskArr" :key="item.key" class="flex h-[calc(50%-10px)] w-3/10 border border-solid border-gray-300 rounded-8px">
									<div
										class="text-12px write-vertical-right text-white px-8px flex items-center justify-center rounded-l-8px"
										:style="{ background: item.color }"
									>
										{{ item.name }}
									</div>
									<div class="px-20px flex-1 justify-center flex flex-col">
										<div class="flex justify-between items-center mb-5px">
											<span>
												<span class="text-16px">{{ operationalRiskData[item.key] || '--' }}</span> 台
											</span>
											<el-tooltip effect="dark" :content="item.tooltip" placement="top">
												<img class="w-16px h-16px cursor-pointer" src="@/assets/wenhao.png" alt="" />
											</el-tooltip>
										</div>
										<div class="text-12px">占比{{ operationalRiskData[item.subKey] || '--' }}%</div>
										<!-- <img src="@/assets/bigScreen/fake2.png" alt="" class="w-40px" /> -->
									</div>
								</div>
							</div>
						</el-row>
					</div>
				</el-col>
				<el-col :span="6">
					<div class="wrapper p-10px w-full h-full">
						<el-row class="!block h-full">
							<div class="flex items-center mb-8px justify-between">
								<div class="flex items-center">
									<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
									<span class="font-bold text-18px mx-5px">产品冰冻</span>
								</div>
								<!-- <el-date-picker type="month" placeholder="请选择月份" size="default" class="!w-150px" /> -->
							</div>
							<div class="h-[calc(100%-30px)] flex flex-col justify-between">
								<div class="flex-1 w-full" ref="cold" id="cold">单位：%/次</div>
								<div
									class="h-20px leading-20px rounded-3px w-full text-white text-12px"
									style="box-shadow: 0px 2px 4px 0px rgba(154, 163, 183, 0.8); background: linear-gradient(137deg, #56adeb 0%, #270049 100%)"
								>
									其他 冰冻率: {{ others.subValue || '--' }}% 台数: {{ others.count || '--' }}
								</div>
							</div>
						</el-row>
					</div>
				</el-col>
			</el-row>
		</el-row>
		<el-row class="px-24px py-20px h-[calc((100vh-115px)/2)]">
			<div class="wrapper p-10px w-full h-full">
				<div class="flex items-center mb-8px justify-between">
					<div class="flex items-center justify-between w-full">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">设备列表</span>
							<span class="mx-5px text-red-600">默认展示前10名</span>
						</div>
					</div>
					<el-button @click="showExport = true" color="#4977EF" style="border: 1px solid #bbb0ff; border-radius: 4px" size="small">
						<img src="@/assets/bigScreen/download-outlined@2x.png" class="w-16px h-16px" alt="" />
						导出
					</el-button>
				</div>
				<el-form class="flex flex-wrap jus" :inline="true" :model="deviceQuery">
					<!-- <el-form-item label="状态:" class="!mr-16px">
						<el-select size="small" class="!w-100px" placeholder="Activity zone" clearable>
							<el-option label="Zone one" value="shanghai" />
							<el-option label="Zone two" value="beijing" />
						</el-select>
					</el-form-item> -->
					<el-form-item :label="globalParams.month ? `当日纯度:` : '日均纯度:'" class="!mr-16px">
						<el-select size="small" class="!w-100px" placeholder="选择条件" clearable v-model="deviceQuery.pureFlag">
							<el-option label=">=" :value="1" />
							<el-option label="<=" :value="2" />
							<el-option label="=" :value="3" />
						</el-select>
						<el-input size="small" placeholder="纯度值" clearable class="!w-80px ml-5px" v-model.number="deviceQuery.pure" />
					</el-form-item>
					<el-form-item :label="globalParams.month ? `月销额:` : '累计销额:'" class="!mr-16px">
						<el-select size="small" class="!w-100px" placeholder="选择条件" clearable v-model="deviceQuery.salesFlag">
							<el-option label=">=" :value="1" />
							<el-option label="<=" :value="2" />
							<el-option label="=" :value="3" />
						</el-select>
						<el-input size="small" placeholder="销额值" clearable class="!w-80px ml-5px" v-model.number="deviceQuery.sales" />
					</el-form-item>
					<el-form-item label="条码:" class="!mr-16px">
						<el-select size="small" class="!w-100px" placeholder="选择条件" clearable v-model="deviceQuery.barCodeFlag">
							<el-option label=">=" :value="1" />
							<el-option label="<=" :value="2" />
							<el-option label="=" :value="3" />
						</el-select>
						<el-input size="small" placeholder="条码值" clearable class="!w-80px ml-5px" v-model.number="deviceQuery.barCode" />
					</el-form-item>
					<el-form-item label="锁机:" class="!mr-16px">
						<el-radio-group size="small" fill="#445ED8" v-model="deviceQuery.lockFlag">
							<el-radio-button label="不限" value="" />
							<el-radio-button label="是" :value="1" />
							<el-radio-button label="否" :value="0" />
						</el-radio-group>
					</el-form-item>
					<el-form-item label="陈列签订:" class="!mr-16px">
						<el-radio-group size="small" fill="#445ED8" v-model="deviceQuery.signFlag">
							<el-radio-button label="不限" value="" />
							<el-radio-button label="是" :value="1" />
							<el-radio-button label="否" :value="0" />
						</el-radio-group>
					</el-form-item>
					<el-form-item label="镜头遮挡:" class="!mr-16px">
						<el-radio-group size="small" fill="#445ED8" v-model="deviceQuery.cameraFlag">
							<el-radio-button label="不限" value="" />
							<el-radio-button label="是" :value="1" />
							<el-radio-button label="否" :value="0" />
						</el-radio-group>
					</el-form-item>
					<el-form-item label="月盘点:" class="!mr-16px">
						<el-radio-group size="small" fill="#445ED8" v-model="deviceQuery.monthCheckFlag">
							<el-radio-button label="不限" value="" />
							<el-radio-button label="是" :value="1" />
							<el-radio-button label="否" :value="0" />
						</el-radio-group>
					</el-form-item>
					<el-form-item label="维修中:" class="!mr-16px">
						<el-radio-group size="small" fill="#445ED8" v-model="deviceQuery.repairFlag">
							<el-radio-button label="不限" value="" />
							<el-radio-button label="是" :value="1" />
							<el-radio-button label="否" :value="0" />
						</el-radio-group>
					</el-form-item>
					<el-form-item>
						<el-button
							size="small"
							color="#4977EF"
							@click="
								() => {
									deviceQuery.pageNum = 1;
									fridgeScoreV2Data = [];
									fetchDeviceList();
								}
							"
						>
							查询
						</el-button>
						<el-button size="small" color="#fff" style="border: 1px solid rgba(0, 0, 0, 0.15)" @click="handleReset">重置</el-button>
					</el-form-item>
				</el-form>
				<el-table
					id="tableRef"
					@scroll="handleScroll"
					:cell-style="{ padding: '0px', border: 'none', borderBottom: '1px solid rgba(0,0,0,0.06)', fontSize: '12px' }"
					:row-style="{ background: 'white' }"
					:header-cell-style="{
						background: 'rgba(0,0,0,0.02)',
						color: '#666666',
						padding: '0px !important',
						border: '1px solid rgba(0,0,0,0.06)',
						borderRight: '1px',
					}"
					:data="fridgeScoreV2Data"
					height="calc(100% - 160px)"
					style="width: 100%"
				>
					<el-table-column align="center" :min-width="item.width" :prop="item.prop" :label="item.label" v-for="item of column" :key="item.label">
						<template #default="scope">
							<slot v-if="item.prop === 'totalSales' || item.prop === 'salesVolume'" :name="scope.column.property" :row="scope.row">
								{{ addThousand(scope.row[scope.column.property]) }}
							</slot>
							<span
								class="underline text-blue-500 cursor-pointer"
								v-else-if="item.prop === 'deviceCode'"
								@click="
									router.push({
										path: '/inventory/EquipmentManagementCenter/Details',
										query: {
											assetCode: scope.row[scope.column.property],
										},
									})
								"
							>
								{{ scope.row[scope.column.property] || '暂无' }}
							</span>
							<span v-else>{{ scope.row[scope.column.property] || '暂无' }}</span>
						</template>
					</el-table-column>
				</el-table>
			</div>
		</el-row>
		<ExportModal
			v-if="showExport"
			:name="globalParams.name + globalParams.year + (globalParams.month ? '-' + globalParams.month : '') + '设备列表.xls'"
			:query="transformQuery()"
			:exportFuc="fetchDeviceListExportApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>

<script lang="ts" setup name="业代冰箱管理驾驶舱">
import useResize from '/@/hooks/useChartResize';
import * as echarts from 'echarts';
import {
	fetchDepartListApi,
	fetchOperationalRiskApi,
	fetchQuantityManagementApi,
	fetchQualityManagementApi,
	fetchFridgeScoreV2Api,
	fetchFridgeBrandApi,
	fetchDeviceListApi,
	fetchDeviceListExportApi,
	fetchDealerApi,
	fetchFridgeCumulativeSalesV2Api,
	fetchAssetManagementApi,
} from '/@/api/screen';
import { Local } from '/@/utils/storage';
import dayjs, { Dayjs } from 'dayjs';

var coldChart: echarts.ECharts | null;

const getImageUrl = (name: string) => new URL(`../../assets/bigScreen/small-icon/${name}.png`, import.meta.url).href;
const route = useRoute();
const router = useRouter();

class globalParamsClass {
	flag: number = 3;
	id: number | null = Number(route.params.id);
	dealerUserId: number | null = Number(route.params.id);
	deptId: number | null = Local.get('userInfo').deptId;
	businessAgentId: number = Number(route.params.id);
	month: string | null = route.params.month;
	year: string | null = route.params.year as string | null;
	adCode: string | null = '';
	deptName: string | null = '';
	dealerName: string | null = Local.get('userInfo').roleIds.includes(22) ? Local.get('userInfo').name : '';
	pageNum: number = 1;
	orderField: number | null = 1;
	orderType: number | string = 2;
	totalSize: number = 0;
	fullName: string | null = route.params.fullName as string | null;
	name: string | null = route.params.name as string | null;
}

class DeviceQuery {
	barCode: number | null = null;
	barCodeFlag: number | null = null;
	businessAgentId: number | null = null;
	cameraFlag: number | null | string = '';
	lockFlag: number | null | string = '';
	month: number | null = null;
	monthCheckFlag: number | null | string = '';
	pageNum: number = 1;
	pageSize: number = 10;
	pure: number | null = null;
	pureFlag: number | null = null;
	repairFlag: number | null | string = '';
	reportAt: string = '';
	sales: number | null = null;
	salesFlag: number | null = null;
	signFlag: number | null | string = '';
	year: number | null = null;
}

const showExport = ref<boolean>(false);
const riskArr = [
	{ name: '在库闲置', key: 'count1', subKey: 'dullPercent', color: '#5C9DFF', tooltip: '淡季库龄超过90天,旺季库龄超过20天(旺季:4——9月)' },
	{ name: '低纯度', key: 'count4', subKey: 'lowPurityPercent', color: '#5C9DFF', tooltip: '昨日纯度≤60%' },
	{ name: '镜头遮挡', key: 'cameraBlock', subKey: 'cameraBlockPercent', color: '#6CCAAD', tooltip: '近3日一直上传主观遮挡照片' },
	{ name: '在店闲置', key: 'count2', subKey: 'idlePercent', color: '#57C7ED', tooltip: '淡季超过30天未开机,旺季超过7天未开机' },
	{ name: '低销量', key: 'count5', subKey: 'lowSalesPercent', color: '#57C7ED', tooltip: '近30天月销≤10箱' },
	{ name: '定位偏移', key: 'positionOffset', subKey: 'positionOffsetPercent', color: '#A691EA', tooltip: '定位稳定&门店与冰箱距离超过1000米' },
];
const qualityArr = [
	{ name: '网点', key: 'branchCount', subKey: 'fridgeCoverage', sub: '渗透率', color: '#5C9DFF' },
	{ name: '在线冰箱', key: 'onlineCount', subKey: 'onlinePercent', sub: '开机率' },
	{ name: '纯度 > 70%', key: 'pureCount', subKey: 'purePercent', sub: '占比', color: '#57C7ED' },
	{ name: '月销 > 300元', key: 'saleCount', subKey: 'salePercent', sub: '占比', color: '#5C9DFF' },
	{ name: '付费陈列', key: 'displayCount', subKey: 'displayPercent', color: '#A691EA', sub: '占比' },
	{ name: '旬访', key: 'visitCount', subKey: 'visitPercent', color: '#6CCAAD', sub: '占比' },
];
const years = Array.from({ length: new Date().getFullYear() - 2023 }, (_, i) => String(2024 + i));
const generateMonthsUntilCurrent = (currentMonth: number) => {
	const months = [];
	const today = new Date();
	const isFirstDayOfMonth = today.getDate() === 1;
	console.log(today);
	// 如果是每月1号，则生成到上个月
	const endMonth = isFirstDayOfMonth ? currentMonth - 1 : currentMonth;
	for (let i = 0; i <= endMonth; i++) {
		const monthNumber = (i + 1).toString().padStart(2, '0');
		const monthName = `${i + 1}月`;
		months.push({ name: monthName, key: monthNumber });
	}
	return months;
};
const months = ref<any>([]);
months.value = generateMonthsUntilCurrent(new Date().getMonth());
const globalParams = ref<globalParamsClass>(new globalParamsClass());
const deviceQuery = ref<DeviceQuery>(new DeviceQuery());
const userInfo = Local.get('userInfo');
const cold = ref(null);
const coldLoading = ref<boolean>(false);
const others = ref<any>({});
const operationalRiskData = ref<any>({});
const quantityManagementData = ref<any>({});
const qualityManagementData = ref<any>({});
const fridgeScoreV2Data = ref<any>([]);
// const salesMapMonth = ref(dayjs().subtract(1, 'month').format('YYYY-MM'));
const baseColumn = [
	{ prop: 'serialNum', label: '排名', width: 60 },
	{ prop: 'shopName', label: '店名', width: 150 },
	{ prop: 'shopCode', label: '店编码', width: 120 },
	{ prop: 'deviceCode', label: '设备编码', width: 150 },
	{ prop: 'model', label: '型号', width: 120 },
];

const monthColumn = [
	{ prop: 'openDays', label: '开机天数', width: 90 },
	{ prop: 'monthlySales', label: '月销额', width: 100 },
	{ prop: 'totalSales', label: '累计销额', width: 100 },
	{ prop: 'todayPurity', label: '当日纯度', width: 90 },
	{ prop: 'avgDayPurity', label: '日均纯度', width: 90 },
	{ prop: 'avgDayBarcode', label: '日均条码', width: 90 },
	{ prop: 'lockStatus', label: '锁机', width: 80 },
	{ prop: 'lensShield', label: '镜头遮挡', width: 90 },
	{ prop: 'monthlyCheck', label: '月盘点', width: 90 },
	{ prop: 'repairing', label: '维修中', width: 90 },
];

const yearColumn = [
	{ prop: 'openDays', label: '累计开机天数', width: 110 },
	{ prop: 'avgMonthlySales', label: '月均销额', width: 100 },
	{ prop: 'totalSales', label: '累计销额', width: 100 },
	{ prop: 'avgDayPurity', label: '日均纯度', width: 90 },
	{ prop: 'avgDayBarcode', label: '日均条码', width: 90 },
	{ prop: 'lockStatus', label: '锁机', width: 80 },
	{ prop: 'lensShield', label: '镜头遮挡', width: 90 },
	{ prop: 'monthlyCheck', label: '月盘点', width: 90 },
	{ prop: 'repairing', label: '维修中', width: 90 },
];

const column = computed(() => {
	if (globalParams.value.month) {
		return [...baseColumn, ...monthColumn];
	} else {
		return [...baseColumn, ...yearColumn];
	}
});
const targetElement = ref('');
const infoData = ref<any>({});
const avaArr = [
	{
		name: '在店冰箱',
		sub: '',
		key: 'inStoreDevCount',
		subKey: 'inStorePercent',
		img: 'icon_yzd@2x',
		unit: '%',
	},
	{
		name: '累计销额(元)',
		sub: '台均销额: ',
		key: 'totalSales',
		subKey: 'avgSales',
		img: 'icon_yxe@2x',
		unit: '元',
	},
	{
		name: '资产盘点',
		sub: '盘点进度: ',
		subKey: 'checkRate',
		key: 'assetCheck',
		unit: '%',
		img: 'icon_a',
	},
	{
		name: '设备故障',
		sub: '占比: ',
		img: 'icon_yzd',
		key: 'fault',
		unit: '%',
		subKey: 'faultRate',
	},
];

// 挂到popover上
const popVis = ref(false);

const handleSelectVisibleChange = (visible: boolean) => {
	if (visible) {
		if (!popVis.value) {
			popVis.value = true;
		}
	}
};

// 远程搜索
interface ListItem {
	deptId: number;
	deptName: string;
	deptAllName: string;
}

interface ListDealerItem {
	userId: number;
	sfaDealerName: string;
	officeName: string;
	departmentName: string;
	partitionName: string;
	regionName: string;
	sfaDealerCode: string;
}

const deptOptions = ref<ListItem[]>([]);
const deptLoading = ref<boolean>(false);
const dealerOptions = ref<ListDealerItem[]>([]);
const dealerLoading = ref<boolean>(false);

const initFlag = () => {
	if (route.path.includes('/bigScreen/detail')) {
		globalParams.value.flag = 3;
	} else if (userInfo.roleIds?.includes(22)) {
		globalParams.value.flag = 2;
	} else {
		globalParams.value.flag = 1;
	}
};
initFlag();

const deptRemoteMethod = async (query: string) => {
	if (query) {
		deptLoading.value = true;
		try {
			const { data } = await fetchDepartListApi({ deptName: query });
			deptOptions.value = data;
		} finally {
			deptLoading.value = false;
		}
	} else {
		deptOptions.value = [];
	}
};

const fetchOperationalRisk = async () => {
	const { data } = await fetchOperationalRiskApi(globalParams.value);
	operationalRiskData.value = data;
};

const dealerRemoteMethod = async (dealerName: string) => {
	if (dealerName) {
		dealerLoading.value = true;
		try {
			const { data } = await fetchDealerApi({ dealerName });
			dealerOptions.value = data;
		} finally {
			dealerLoading.value = false;
		}
	} else {
		dealerOptions.value = [];
	}
};

// 无限滚动
const handleScroll = ({ _, scrollTop }: { _: number; scrollTop: number }) => {
	const scrollDom = document.getElementById('tableRef');
	const contentDom = document.getElementById('tableRef')?.querySelector('.el-table__body-wrapper table') as HTMLElement;
	if (!scrollDom || !contentDom) return;
	console.log(scrollDom.scrollHeight, scrollTop, contentDom.clientHeight);
	if (scrollDom.scrollHeight + scrollTop >= contentDom.clientHeight) {
		if (fridgeScoreV2Data.value.length < globalParams.value.totalSize) {
			deviceQuery.value.pageNum++;
			fetchDeviceList();
		}
	}
};

const renderSearchName = computed(() => {
	if (globalParams.value.deptName) {
		return { name: globalParams.value.deptName, fullName: globalParams.value.fullName };
	} else if (globalParams.value.dealerName) {
		return { name: globalParams.value.dealerName, fullName: globalParams.value.fullName };
	} else {
		return { name: userInfo.deptName, fullName: userInfo.deptAllName };
	}
});

const changeDept = (val: any) => {
	if (val) {
		globalParams.value.dealerName = '';
		const selectedDept = deptOptions.value.find((item) => item.deptName === val);
		if (selectedDept) {
			globalParams.value.fullName = selectedDept.deptAllName;
			globalParams.value.deptId = selectedDept.deptId;
			globalParams.value.id = selectedDept.deptId;
			//清空经销商
			globalParams.value.dealerName = '';
			globalParams.value.flag = 1;
			globalParams.value.dealerUserId = null;
		}
	} else {
		resetParmas();
		initFlag();
	}
};

const changeDealer = (val: any) => {
	console.log(val);
	if (val) {
		globalParams.value.dealerName = '';
		const selectedDealer = dealerOptions.value.find((item) => item.userId === val || item.sfaDealerName === val);
		if (selectedDealer) {
			globalParams.value.dealerName = selectedDealer.sfaDealerName;
			globalParams.value.dealerUserId = selectedDealer.userId;
			globalParams.value.fullName =
				selectedDealer.regionName +
				selectedDealer.partitionName +
				selectedDealer.departmentName +
				selectedDealer.officeName +
				selectedDealer.sfaDealerName;
			//清空组织
			globalParams.value.deptId = null;
			globalParams.value.id = selectedDealer.userId;
			globalParams.value.flag = 2;
		}
	} else {
		resetParmas();
		initFlag();
	}
};

const resetParmas = () => {
	globalParams.value.dealerUserId = null;
	globalParams.value.dealerName = '';
	globalParams.value.id = Local.get('userInfo').deptId;
	globalParams.value.deptId = Local.get('userInfo').deptId;
	globalParams.value.fullName = userInfo.deptAllName;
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

const fetchInfo = async () => {
	const { data: cum } = await fetchFridgeCumulativeSalesV2Api(globalParams.value);
	const { data: quality } = await fetchQualityManagementApi(globalParams.value);
	const { data: assetManagement } = await fetchAssetManagementApi(globalParams.value);
	const { data: quantityManagement } = await fetchQuantityManagementApi(globalParams.value);
	infoData.value.branchCount = quantityManagement.branchCount;
	infoData.value.fridgeCoverage = quantityManagement.fridgeCoverage;
	infoData.value.onlineCount = quality.onlineCount;
	infoData.value.onlinePercent = quality.onlinePercent;
	infoData.value.pureCount = quality.pureCount;
	infoData.value.purePercent = quality.purePercent;
	infoData.value.saleCount = quality.saleCount;
	infoData.value.salePercent = quality.salePercent;
	infoData.value.displayCount = quality.displayCount;
	infoData.value.displayPercent = quality.displayPercent;
	infoData.value.visitCount = quality.visitCount;
	infoData.value.visitPercent = quality.visitPercent;

	infoData.value.totalSales = cum.totalSales;
	infoData.value.avgSales = cum.avgSales;
	infoData.value.inStoreDevCount = quality.inStoreDevCount;
	infoData.value.inStorePercent = quality.inStorePercent;
	infoData.value.checkRate = assetManagement.checkRate;
	infoData.value.assetCheck = assetManagement.assetCheck;
	infoData.value.fault = assetManagement.fault;
	infoData.value.faultRate = assetManagement.faultRate;
};

const transformQuery = () => {
	const { cloned: payload } = useCloned(deviceQuery.value);
	payload.value.year = globalParams.value.year ? Number(globalParams.value.year) : null;
	payload.value.month = globalParams.value.month ? Number(globalParams.value.month) : null;
	payload.value.businessAgentId = globalParams.value.businessAgentId;
	return payload.value;
};

const fetchDeviceList = async () => {
	const payload = transformQuery();
	[('cameraFlag', 'lockFlag', 'monthCheckFlag', 'signFlag', 'repairFlag')].forEach((key) => {
		if (payload[key] === '') payload[key] = null;
	});
	const { data } = await fetchDeviceListApi(payload);
	console.log(fridgeScoreV2Data.value);
	const startIndex = fridgeScoreV2Data.value.length;
	fridgeScoreV2Data.value.push(...data.rows.map((item: any, index: number) => ({ ...item, serialNum: startIndex + index + 1 })));
	globalParams.value.totalSize = data.total;
};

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
				month: globalParams.value.year + '-' + (globalParams.value.month ? globalParams.value.month : dayjs().format('MM')),
			},
			{
				deptId: globalParams.value.id,
				dealerUserId: globalParams.value.dealerUserId,
				businessAgentId: globalParams.value.id,
			}
		)
	);
	const filter = data.filter((item: { name: string }) => item.name !== '其他');
	others.value = data.filter((item: { name: string }) => item.name === '其他')[0];
	const empty = filter.every((item: { count: number; subValue: number }) => (!item.count || item.count == 0) && item.subValue == 0);
	// count 台数int subValue 冰冻率 int value 排面
	if (empty) {
		// 如果都是空的 都等于1才能显示出来
		filter.map((item: { count: number; subValue: number; empty: boolean }) => {
			item.count = 1;
			item.subValue = 1;
			item.empty = true;
		});
	}
	filter.map((item: any) => {
		// item.count = item.value;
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
					return ['<div>' + info.name + '</div>', '<div>' + '冰冻率:' + subValue + '%' + '</div> <div>' + '台数:' + count + '</div>'].join('');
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
								params.name === maxName ? '{rightBudget|' + '台数: ' + count + '}' : '{rightBudget|' + count + '}',
							];
							return arr.join('\n');
						},
						rich: {
							budget: {
								fontSize: 12,
								padding: [5, 0],
							},
							rightBudget: {
								fontSize: 12,
								// padding: [0, 10, 0, 0],
							},
							right: {
								padding: [0, 0, 0, 20],
							},
							name: {
								padding: [5, 0, 0],
								fontSize: 12,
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

window.onButtonClick = (data: any) => {
	globalParams.value.deptId = [Number(data.split(';')[0])];
	globalParams.value.adCode = data.split(';')[1];
	refreshAll(false);
};

const refreshAll = (needClear = true) => {
	fridgeScoreV2Data.value = [];
	globalParams.value.pageNum = 1;
	deviceQuery.value.pageNum = 1;
	if (needClear) globalParams.value.adCode = '';
	fetchFridgeBrand();
	fetchInfo();
	fetchDeviceList();
	fetchOperationalRisk();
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

const handleReset = () => {
	deviceQuery.value = new DeviceQuery();
};

const resize = () => {
	if (!coldChart && !coldLoading.value) coldChart = echarts.init(cold.value as unknown as HTMLElement);
	if (coldChart && !coldLoading.value) coldChart.resize();
};

onMounted(() => {
	targetElement.value = '.target';
	fetchFridgeBrand('init');
	fetchInfo();
	fetchOperationalRisk();
	fetchDeviceList();
});

defineExpose({
	resize,
	detectedDom: [cold],
});

useResize();
</script>

<style lang="scss" scoped>
:deep(.el-input.is-disabled i),
:deep(.el-input.is-disabled input) {
	cursor: default;
}
.ava {
	background-size: 100% 100%;
	background-repeat: no-repeat;
	background-image: url('@/assets/bigScreen/ava-bg.png');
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
	background-size: 100%;
	:deep(.el-input__wrapper),
	:deep(.el-select__wrapper),
	:deep(.block .el-select__wrapper) {
		border: 1px solid rgba(23, 22, 66, 0.15);
		background: rgba(255, 255, 255, 0.4);
		border-radius: 6px;
	}
	.dept-select {
		background: rgba(255, 255, 255, 0.4);
		border-radius: 6px;
		border: 1px solid rgba(23, 22, 66, 0.15);
		height: 32px;
		padding: 6px 12px;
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

	:deep(.el-radio-button__inner) {
		border: 1px solid rgba(0, 0, 0, 0.15);
		background-color: white;
	}

	.header {
		background-image: url('@/assets/bigScreen/header.png');
		background-repeat: no-repeat;
		background-size: 100% 100%;
		> div:first-child,
		> div:last-child {
			display: flex;
			align-items: center;
			padding-bottom: 20px;
		}
	}
	.absolute {
		color: #283baf;
	}
	.blue {
		// box-shadow: 0 4px 8px 0 #B0C6BB;
		background-repeat: no-repeat;
		background-size: 100% 100%;
		background-image: url('@/assets/bigScreen/blue.png');
	}
	.purple {
		background-repeat: no-repeat;
		background-size: 100% 100%;
		background-image: url('@/assets/bigScreen/purple.png');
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
	background: rgba(255, 255, 255, 0.7);
	box-shadow: 0px 2px 8px 0px rgba(142, 135, 196, 0.31);
	border-radius: 12px;
	border: 1px solid #ffffff;
	backdrop-filter: blur(2px);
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
