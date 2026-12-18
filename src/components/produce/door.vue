<template>
	<div class="m-16px">
		<el-row class="!h-300px">
			<el-col class="!h-full" :span="16">
				<div class="m-5px h-full border-2 border-solid border-white rounded-10px px-20px py-16px">
					<el-row>
						<el-col :span="12">
							<div class="flex justify-between items-center">
								<el-col :span="16">
									<span class="font-bold text-20px">生产进度</span>
								</el-col>
								<el-col :span="8">
									<el-select v-model="scheduleQuery.type" placeholder="年度" class="!w-130px">
										<el-option label="累计" :value="0" />
										<el-option label="当月" :value="1" />
										<el-option label="年度" :value="2" />
									</el-select>
								</el-col>
							</div>
							<el-skeleton :loading="gaugeLoading" :rows="5" animated>
								<el-row>
									<el-col :span="16">
										<div id="doorGauge" ref="doorGauge" class="w-full h-full"></div>
									</el-col>
									<el-col class="pt-5" :span="8">
										<div v-for="(item, index) in gaugeData" :key="index" class="my-1">
											<div class="flex items-center">
												<span
													class="w-2 h-2 rounded-full mr-3 inline-block"
													:style="{backgroundColor:gaugeLegend(index as unknown as string).color}"
												></span>
												<div class="font-bold text-16px">
													{{ index !== 'whole' ? index : '总体' }}: <span class="ml-2">{{ item.completeRate }}%</span>
												</div>
											</div>
											<div class="font-bold text-16px mt-2 pl-5">
												(
												<span :style="{color:gaugeLegend(index as unknown as string).color}">{{ item.production }}</span> /
												<span>{{ item.plan }}</span>
												)
											</div>
										</div>
									</el-col>
								</el-row>
							</el-skeleton>
						</el-col>
						<el-col :span="12" class="flex overflow-x-auto pb-2">
							<el-skeleton :loading="gaugeLoading" :rows="5" animated>
								<div
									v-for="(item, index) in gaugeData"
									:key="index"
									class="min-w-150px overflow-hidden mr-5 rounded-10px"
									style="box-shadow: 0 0.01563rem 0.03646rem 0 rgb(0 0 0 / 10%) inset !important"
								>
									<div
										class="text-center py-2 font-bold text-20px"
										:style="{
											backgroundColor: '#C81415',
											color: '#fff',
										}"
									>
										{{ index !== 'whole' ? index : '总体' }}
									</div>
									<div class="flex flex-col justify-around h-[calc(100%-42px)]">
										<div class="text-center">
											<div class="font-bold text-16px">{{ item.difference }}</div>
											<div>差异台数</div>
										</div>
										<div class="text-center">
											<div class="font-bold text-16px">{{ item.differenceRate }}%</div>
											<div>差异率</div>
										</div>
										<div class="text-center">
											<div class="font-bold text-16px">{{ item.avgProduction }}</div>
											<div>日均产量</div>
										</div>
									</div>
								</div>
							</el-skeleton>
						</el-col>
					</el-row>
				</div>
			</el-col>
			<el-col class="!h-full" :span="8">
				<div class="m-5px h-full border-2 border-solid border-white px-20px py-16px rounded-10px">
					<div class="flex items-center justify-between">
						<div>
							<span class="font-bold text-20px">生产曲线</span>
							<el-radio-group v-model="curveType" class="ml-4" @change="fetchCurve(false)">
								<el-radio class="!mr-3" :value="1">总体</el-radio>
								<el-radio :value="2">品牌</el-radio>
							</el-radio-group>
						</div>
						<el-select v-model="curveQuery.cumulative" class="!w-130px" @change="fetchCurve">
							<el-option v-for="item of timeSelect" :key="item" :label="item" :value="item" />
						</el-select>
					</div>
					<div id="doorLine" ref="doorLine" class="w-full h-full"></div>
				</div>
			</el-col>
		</el-row>
	</div>
	<div class="mx-20px border-2 border-solid border-white rounded-10px px-20px py-16px">
		<el-select v-model="tableQuery.month" class="!w-130px" @change="fetchAllTableData">
			<el-option v-for="item of tableTimeSelect" :key="item" :label="item" :value="item" />
		</el-select>
		<el-select v-model="tableQuery.brand" class="!w-130px ml-5" @change="fetchAllTableData">
			<el-option label="全部品牌" value="全部品牌" />
			<el-option :label="item" :value="item" v-for="item of brandOption" :key="item" />
		</el-select>
		<div class="float-right">
			<!-- <el-button type="primary" @click="showImport = true">目标批入</el-button> -->
			<el-button type="info" @click="clickExport">EXCEL导出</el-button>
		</div>
	</div>
	<div class="mx-20px mt-15px border-2 border-solid border-white rounded-10px px-20px py-16px">
		<el-table
			border
			:data="tableData"
			v-loading="tableLoading"
			style="width: 100%"
			:cell-class-name="cellClassName"
			:row-class-name="tableRowClassName"
			:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
			:row-style="{ backgroundColor: '#F3F3E5' }"
			:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
		>
			<el-table-column
				show-overflow-tooltip
				v-for="(item, index) in column"
				:min-width="item.minWidth"
				:fixed="item.fix ?? false"
				:key="index"
				align="center"
				:prop="item.prop"
				:label="item.label"
			>
				<template #default="scope">
					<slot v-if="item.prop === 'brand'" :name="scope.column.property" :row="scope.row">
						<div class="flex items-center justify-center">
							<span class="mr-2">{{ scope.row[scope.column.property] || '暂无' }}</span>
							<img
								:src="getImageUrl(scope.row.buttonType)"
								alt=""
								v-if="scope.row.row === 'firstLine'"
								class="cursor-pointer w-4 h-4"
								@click="switchBrand(scope.row, scope.$index)"
							/>
						</div>
					</slot>
					<slot v-else-if="item.prop === 'door'" :name="scope.column.property" :row="scope.row">
						<div class="flex items-center justify-center">
							<span class="mr-2">{{ scope.row[scope.column.property] || '暂无' }}</span>
							<img
								@click="switchDoor(scope.row, scope.$index)"
								:src="getImageUrl(scope.row.buttonType)"
								alt=""
								v-if="scope.row.row === 'secondLine' && scope.row.isDoorFlag === 1"
								class="cursor-pointer w-4 h-4"
							/>
						</div>
					</slot>
					<slot v-else-if="item.prop === 'detail'" :name="scope.column.property" :row="scope.row">
						<img @click="showDetails(scope.row)" :src="getImageUrl('detail')" alt="" class="cursor-pointer w-5 h-5" />
					</slot>
					<slot v-else-if="item.label.includes('率')" :name="scope.column.property" :row="scope.row">
						{{ scope.row[scope.column.property] ? scope.row[scope.column.property] + '%' : '暂无' }}
					</slot>
					<span v-else>{{ scope.row[scope.column.property] || '暂无' }}</span>
				</template>
			</el-table-column>
		</el-table>
	</div>
	<el-dialog v-model="showDetail" width="70%">
		<template #title>
			<el-row>
				<el-col :span="18">
					<span class="font-bold text-20px"> 全部生产明细 </span>
				</el-col>
				<el-col :span="4">
					<el-select v-model="detailQuery.day" placeholder="累计" @change="showDetails">
						<el-option label="累计" :value="0" />
						<el-option label="当月" :value="1" />
						<el-option label="近7日" :value="7" />
						<el-option label="近30日" :value="30" />
					</el-select>
				</el-col>
			</el-row>
		</template>
		<div id="doorModalDoorLine" ref="doorModalDoorLine" class="w-full h-400px"></div>
		<div
			style="
				padding: 10px;
				border: 0 solid red !important;
				border-radius: 15px;
				box-shadow: 0 3px 7px 0 rgb(0 0 0 / 10%) inset !important;
				background: #f8f8f8;
				overflow: auto !important;
			"
		>
			<el-table
				border
				:fit="true"
				:data="modaltableData"
				:cell-class-name="
					() => {
						'modal-cell-class';
					}
				"
				:header-cell-class-name="
					() => {
						'modal-table-common animate__animated animate__fadeIn';
					}
				"
			>
				<el-table-column
					show-overflow-tooltip
					v-for="i in modalColumn"
					:key="i.prop"
					:prop="i.prop"
					:label="i.prop"
					align="center"
					:min-width="i.minWidth"
				></el-table-column>
			</el-table>
		</div>
	</el-dialog>
	<el-dialog
		@close="
			() => {
				importYear = '';
				fileList = [];
			}
		"
		v-model="showImport"
		width="30%"
	>
		<template #footer>
			<div class="text-center">
				<el-button type="primary" class="w-2/5" @click="submit"> 确定 </el-button>
			</div>
		</template>
		<template #title>
			<el-row>
				<el-col :span="18">
					<span class="font-bold text-20px"> 目标批入 </span>
				</el-col>
			</el-row>
		</template>
		<div class="flex justify-between">
			<el-select v-model="importYear" class="!w-130px" placeholder="请选择年份">
				<el-option v-for="item of createYearSelect()" :key="item.value" :label="item.label" :value="item.value" />
			</el-select>
			<el-upload
				ref="uploadRef"
				:action="apiUrl"
				:auto-upload="false"
				:headers="header"
				:data="{ year: importYear }"
				:limit="1"
				v-model:file-list="fileList"
				:multiple="false"
				accept=".xlsx, .xls"
				:on-exceed="handleExceed"
				:on-success="handleSuccess"
				:before-upload="beforeUpload"
			>
				<template #trigger>
					<el-button default="trigger" :disabled="!importYear" class="!w-60" type="primary" plain>浏览文件</el-button>
				</template>
			</el-upload>
			<el-button type="primary" @click="downloadTemplate">下载模板</el-button>
		</div>
	</el-dialog>
	<ExportModal
		v-if="showExport"
		:name="exportName"
		:query="exportQuery"
		:exportFuc="exportDoorProduceApi"
		:modelValue="showExport"
		@deleteVisible="showExport = false"
	>
	</ExportModal>
</template>

<script setup lang="ts">
import useResize from '/@/hooks/useChartResize';
import {
	fetchDoorScheduleApi,
	fetchDoorPlanDetailApi,
	fetchDoorProduceCurveApi,
	fetchDoorProgressTableApi,
	fetchDoorDetailsApi,
	exportDoorProduceApi,
	downloadDoorTemplateApi,
	fetchAllBrandApi,
} from '/@/api/progress';
import dayjs from 'dayjs';
import * as echarts from 'echarts';
import utils from '/@/utils/index';
import { Local } from '/@/utils/storage';
import { UploadProps, ElMessage, UploadRawFile, genFileId } from 'element-plus';

const doorGauge = ref(null);
const doorLine = ref();
const doorModalDoorLine = ref();
var doorGaugeChart: echarts.ECharts | null;
var doorLineChart: echarts.ECharts | null;
var doorModalLineChart: echarts.ECharts | null;

const plans = ref<any>([]);
const fileList = ref([]);
const header = { 'Access-Token': `${Local.get('token')}` };
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/produce/importProductionPlan'
		: import.meta.env.VITE_API_URL + 'produce/importProductionPlan';
const showExport = ref<boolean>(false);
const showImport = ref<boolean>(false);
const gaugeLoading = ref<boolean>(true);
const planId = ref<number | null>(null);
const gaugeData = ref<any>({});
const importYear = ref<any>(null);
const lineData = ref<any>([]);
const brand = ref<any>([]);
const brandOption = ref<any>([]);
const time = ref<any>([]);
const showDetail = ref<boolean>(false);
const tableLoading = ref<boolean>(false);
const timeSelect = ref<any>([]);
const tableTimeSelect = ref<any>([]);
const exportName = ref<string>('');
const curveType = ref<number>(1);
const uploadRef = ref();
const modalColumn = ref<any>([]);
const column = [
	{ prop: 'devSpecification', label: '规格型号', minWidth: '120', fix: 'left' },
	{ prop: 'brand', label: '品牌', minWidth: '120', fix: 'left' },
	{ prop: 'door', label: '门', minWidth: '120', fix: 'left' },
	// { prop: 'manufacturerName', label: '品牌', minWidth: '120', fix: 'left' },
	{ prop: 'number', label: '生产目标', minWidth: '120' },
	// { prop: '', label: '下单（台）', minWidth: '120' },
	// { prop: '', label: '收单（台）', minWidth: '120' },
	// { prop: '', label: '产量（台）', minWidth: '120' },
	// { prop: '', label: '到货（台）', minWidth: '120' },
	{ prop: 'sumYield', label: '验收（台）', minWidth: '150' },
	// { prop: '', label: '已组装（台）', minWidth: '150' },
	{ prop: 'numberRate', label: '完成率（%）', minWidth: '150' },
	{ prop: 'difference', label: '差异台数', minWidth: '120' },
	{ prop: 'differenceRate', label: '差异率(%)', minWidth: '120' },
	// { prop: '', label: '库存台数（台）', minWidth: '180' },
	// { prop: '', label: '库存可投天数', minWidth: '180' },
	{ prop: 'avgYield', label: '日均产量（台）', minWidth: '180' },
	{ prop: 'productionDays', label: '生产天数', minWidth: '120' },
	{ prop: 'maxYield', label: '最高日产量（台）', minWidth: '180' },
	{ prop: 'detail', label: '生产明细', fix: 'right', minWidth: '120' },
];
const tableData = ref<any>([]);
const modaltableData = ref<any>([]);
const curveQuery = ref<any>({
	cumulative: '',
	planId: null,
	month: '',
});
const scheduleQuery = ref({
	type: 0,
	month: '',
	planId: null,
});
const tableQuery = ref<any>({
	isTop: 0,
	planId: null,
	brand: null,
	devSpecification: null,
	level: null,
	month: '年度',
	manufacturerName: '全部品牌',
});
const detailQuery = ref<any>({
	brand: null,
	day: 0,
	model: null,
	month: null,
	producer: null,
});

watch(
	() => scheduleQuery.value.type,
	(newVal) => {
		if (newVal === 1) {
			scheduleQuery.value.month = dayjs().format('YYYY-MM');
		} else {
			scheduleQuery.value.month = '';
		}
		fetchGauge();
	}
);

const gaugeLegend = computed(() => (index: string) => {
	if (index === '茶粹') {
		return {
			name: '茶粹',
			color: '#00C5D2',
			bg: '#EAF6FF',
		};
	} else if (index === '今矿') {
		return {
			name: '今矿',
			bg: '#ffdcc4',
			color: '#FF812C',
		};
	} else if (index === '凉白开') {
		return {
			name: '凉白开',
			bg: '#fff2c8',
			color: '#FFCE2B',
		};
	} else {
		return {
			name: '总体',
			color: '#4E70F0',
		};
	}
});

const submit = () => {
	if (fileList.value.length === 0) {
		ElMessage.error('请选择上传文件');
		return;
	}
	uploadRef.value!.submit();
};

const handleExceed: UploadProps['onExceed'] = (files) => {
	uploadRef.value!.clearFiles();
	const file = files[0] as UploadRawFile;
	file.uid = genFileId();
	uploadRef.value!.handleStart(file);
};

const handleSuccess = (response: any, file: any, fileList: any) => {
	if (!response.success) {
		fileList.value = [];
		ElMessage.error(response.message);
	} else {
		ElMessage.success(response.message);
	}
};

const beforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
	if (!importYear.value) ElMessage.error('请先选择年份!');
	if (rawFile.size / 1024 / 1024 > 5) {
		ElMessage.error('文件大小超过5MB!');
		return false;
	} else {
		return true;
	}
};

const createYearSelect = () => {
	const currentYear = new Date().getFullYear();
	const years = [];
	for (let i = currentYear - 2; i <= currentYear + 10; i++) {
		years.push({ value: i, label: i + '年度' });
	}
	return years;
};

const exportQuery = computed(() => {
	return Object.assign(tranformTableQuery(), { planId: planId.value });
});

const getImageUrl = (name: string) => new URL(`../../assets/progress/${name}.png`, import.meta.url).href;

const downloadTemplate = async () => {
	const data = await downloadDoorTemplateApi();
	utils.exportDocument(data, '目标批入导入模板.xlsx');
};

const clickExport = () => {
	const planName = plans.value.filter((item: { id: number | null }) => item.id === planId.value)[0].name;
	exportName.value = `${tableQuery.value.brand ?? '全部品牌'}${planName}年度${
		tableQuery.value.month !== '年度' || tableQuery.value.month !== '累计' ? tableQuery.value.month : ''
	}智能冰箱生产进度.xls`;
	showExport.value = true;
};

const showDetails = async (row?: any) => {
	showDetail.value = true;
	if (row) row.manufacturerName === '全部' ? (detailQuery.value.producer = '') : (detailQuery.value.producer = row.manufacturerName);
	if (row) row.devSpecification === '全部' ? (detailQuery.value.model = '') : (detailQuery.value.model = row.devSpecification);
	if (row) row.brand === '全部' ? (detailQuery.value.brand = '') : (detailQuery.value.brand = row.brand);
	if (row) row.brand === '全部' ? (detailQuery.value.brand = '') : (detailQuery.value.brand = row.brand);
	if (row && row.door) detailQuery.value.door = row.door;
	if (detailQuery.value.day === 1 && detailQuery.value.day !== 0) {
		detailQuery.value.month = dayjs().format('YYYY-MM');
	} else {
		detailQuery.value.month = '';
	}
	const { cloned } = useCloned(detailQuery.value);
	if (cloned.value.day === 1) cloned.value.day = '';
	nextTick(async () => {
		const { data } = await fetchDoorDetailsApi(Object.assign(cloned.value, { planId: planId.value }));
		modalColumn.value = [];
		modaltableData.value = useCloned(data).cloned.value;
		modaltableData.value = [
			modaltableData.value.reduce((result: { [x: string]: any }, obj: { number: any; productionAt: any }) => {
				const { number, productionAt } = obj;
				result[productionAt] = number;
				return result;
			}, {}),
		];
		data.forEach((element: { number: any; productionAt: any }) => {
			let obj = {
				prop: element.productionAt,
				label: element.productionAt,
				minWidth: '120',
			};
			modalColumn.value.push(obj);
		});
		if (!doorModalLineChart) doorModalLineChart = echarts.init(doorModalDoorLine.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		option = {
			tooltip: {
				trigger: 'item', // 触发类型  'item'图形触发：散点图，饼图等无类目轴的图表中使用； 'axis'坐标轴触发；'none'：什么都不触发。
				axisPointer: {
					// 坐标轴指示器配置项。
					type: 'line', // 'doorLine' 直线指示器  'shadow' 阴影指示器  'none' 无指示器  'cross' 十字准星指示器。
					axis: 'auto', // 指示器的坐标轴。
					snap: true, // 坐标轴指示器是否自动吸附到点上
				},
			},
			calculable: true,
			legend: {
				data: ['生产数量'],
				orient: 'horizontal',
				left: 'center',
				bottom: 'bottom',
				top: '85%',
				icon: 'roundRect',
				selectedMode: false, // 取消图例上的点击事件
			},
			grid: {
				left: '10%',
				right: '10%',
				containLabel: true,
			},
			xAxis: [
				{
					type: 'category',
					data: data.map((item: { productionAt: any }) => item.productionAt),
				},
			],
			yAxis: [
				{
					type: 'value',
				},
			],
			series: [
				{
					name: '生产数量',
					type: 'bar',
					data: data.map((item: { number: any }) => item.number),
				},
			],
		};
		option && doorModalLineChart.setOption(option);
	});
};

const switchBrand = async (row: any, index: number) => {
	tableLoading.value = true;
	tableQuery.value.level = 1;
	// tableQuery.value.brand = '';
	if (row.buttonType === 'expand') {
		if (row.devSpecification === '全部') {
			await fetchBrandInFirstLine(row, index);
		} else {
			tableQuery.value.devSpecification = row.devSpecification;
			await fetchBrandInOtherLine(row, index);
		}
	} else {
		const hasExpandItem = tableData.value.some((item: { fid: any; buttonType: string }) => item.fid === row.id && item.buttonType === 'collapse');
		if (hasExpandItem) {
			const len =
				tableData.value
					.filter((item: { fid: any }) => item.fid === row.id)
					.reduce((accumulator: any, currentValue: { manufactureLength: any }) => {
						if (currentValue.manufactureLength) {
							return accumulator + currentValue.manufactureLength;
						} else {
							return accumulator + 0;
						}
					}, 0) + row.brandLength;
			tableData.value.splice(index + 1, len);
		} else {
			tableData.value.splice(index + 1, row.brandLength);
		}
	}
	tableLoading.value = false;
	row.buttonType === 'expand' ? (row.buttonType = 'collapse') : (row.buttonType = 'expand');
};

const switchDoor = async (row: any, index: number) => {
	tableLoading.value = true;
	tableQuery.value.level = 2;
	tableQuery.value.brand = row.brand;
	if (row.buttonType === 'expand') {
		if (row.devSpecification === '全部') {
			tableQuery.value.devSpecification = '';
			await fetchManufactureInFirstLine(row, index);
		} else {
			tableQuery.value.devSpecification = row.devSpecification;
			await fetchManufactureInOtherLine(row, index);
		}
	} else {
		tableData.value.splice(index + 1, row.manufactureLength);
	}
	tableLoading.value = false;
	row.buttonType === 'expand' ? (row.buttonType = 'collapse') : (row.buttonType = 'expand');
};

const tranformTableQuery = (isTop?: number) => {
	const { cloned } = useCloned(tableQuery.value);
	if (cloned.value.manufacturerName === '全部厂商') {
		cloned.value.manufacturerName = '';
	}
	if (cloned.value.brand === '全部品牌') {
		cloned.value.brand = '';
	}
	if (cloned.value.month === '年度') {
		cloned.value.month = dayjs().format('YYYY');
	} else if (cloned.value.month === '累计') {
		cloned.value.month = '';
	}
	if (isTop) cloned.value.isTop = isTop;
	cloned.value.producer = cloned.value.manufacturerName;
	return cloned.value;
};

const fetchManufactureInOtherLine = async (row: any, index: number) => {
	const { data } = await fetchDoorProgressTableApi(Object.assign(tranformTableQuery(0), { planId: planId.value }));
	row.manufactureLength = data.length;
	data.forEach((item: { row: string; buttonType: string; id: string; fid: string; gid: string }) => {
		item.row = 'thirdLine';
		item.id = generateUniqueId();
		item.buttonType = 'expand';
		item.fid = row.id;
		item.gid = row.fid;
	});
	tableData.value.splice(index + 1, 0, ...data);
};

const fetchManufactureInFirstLine = async (row: any, index: number) => {
	const { data } = await fetchDoorProgressTableApi(Object.assign(tranformTableQuery(1), { planId: planId.value }));
	row.manufactureLength = data.length;
	data.forEach((item: { row: string; buttonType: string; id: string; fid: string; gid: string }) => {
		item.row = 'thirdLine';
		item.id = generateUniqueId();
		item.buttonType = 'expand';
		item.fid = row.id;
		item.gid = row.fid;
	});
	tableData.value.splice(index + 1, 0, ...data);
};

const fetchBrandInOtherLine = async (row: any, index: number) => {
	const { data } = await fetchDoorProgressTableApi(Object.assign(tranformTableQuery(0), { planId: planId.value }));
	row.brandLength = data.length;
	data.forEach((item: { row: string; buttonType: string; id: string; fid: string }) => {
		item.row = 'secondLine';
		item.id = generateUniqueId();
		item.buttonType = 'expand';
		item.fid = row.id;
	});
	tableData.value.splice(index + 1, 0, ...data);
};

const fetchBrandInFirstLine = async (row: any, index: number) => {
	const { data } = await fetchDoorProgressTableApi(Object.assign(tranformTableQuery(1), { planId: planId.value }));
	row.brandLength = data.length;
	data.forEach((item: { row: string; buttonType: string; id: string; fid: string }) => {
		item.row = 'secondLine';
		item.buttonType = 'expand';
		item.id = generateUniqueId();
		item.fid = row.id;
	});
	tableData.value.splice(index + 1, 0, ...data);
};

const fetchPlanDetail = async () => {
	const { data } = await fetchDoorPlanDetailApi({ planId: planId.value });
	timeSelect.value = data.filter((item: string) => item !== '年度');
	tableTimeSelect.value = data;
	curveQuery.value.cumulative = data[data.length - 1];
};

const generateUniqueId = () => {
	return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const fetchAllTableData = async () => {
	tableLoading.value = true;
	tableData.value = [];
	tableQuery.value.devSpecification = null;
	tableQuery.value.level = '';
	// tableQuery.value.brand = null;
	await fetchProgressTableFirstLine();
	await fetchProgressTable();
	tableLoading.value = false;
};

const fetchProgressTableFirstLine = async () => {
	const { data } = await fetchDoorProgressTableApi(Object.assign(tranformTableQuery(1), { planId: planId.value }));
	tableData.value = tableData.value.concat(data);
	tableData.value.forEach((item: { row: string; buttonType: string; id: string }) => {
		item.row = 'firstLine';
		item.buttonType = 'expand';
		item.id = generateUniqueId();
	});
};

const fetchProgressTable = async () => {
	const { data } = await fetchDoorProgressTableApi(Object.assign(tranformTableQuery(0), { planId: planId.value }));
	tableData.value = tableData.value.concat(data);
	tableData.value.forEach((item: { row: string; buttonType: string; id: string }) => {
		item.row = 'firstLine';
		item.id = generateUniqueId();
		item.buttonType = 'expand';
	});
};

const resize = () => {
	if (!doorGaugeChart && !gaugeLoading) doorGaugeChart = echarts.init(doorGauge.value as unknown as HTMLElement);
	if (doorGaugeChart && !gaugeLoading) doorGaugeChart.resize();
	if (!doorLineChart) doorLineChart = echarts.init(doorLine.value as unknown as HTMLElement);
	if (doorLineChart) doorLineChart.resize();
	if (!doorModalLineChart && showDetail.value) doorModalLineChart = echarts.init(doorModalDoorLine.value as unknown as HTMLElement);
	if (doorModalLineChart && showDetail.value) doorModalLineChart.resize();
};

const fetchGauge = async () => {
	const { data } = await fetchDoorScheduleApi(Object.assign(scheduleQuery.value, { planId: planId.value }));
	gaugeData.value = data;
	gaugeLoading.value = false;
	nextTick(() => {
		if (!doorGaugeChart) doorGaugeChart = echarts.init(doorGauge.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		// let gaugeDv: {
		// 	value: any;
		// 	text: string;
		// 	title: { show: boolean } | { offsetCenter: string[] };
		// 	detail: { valueAnimation: boolean } | { valueAnimation: boolean };
		// 	name?: string;
		// }[] = [];
		// Object.values(gaugeData.value).forEach((item, index) => {
		// 	if (index + 1 !== Object.keys(gaugeData.value).length) {
		// 		gaugeDv.push({
		// 			value: item.completeRate + 10 * index + 1,
		// 			text: Object.keys(gaugeData.value)[index] === 'whole' ? '总体' : Object.keys(gaugeData.value)[index],
		// 			title: {
		// 				show: false,
		// 			},
		// 			detail: { valueAnimation: true },
		// 		});
		// 	} else {
		// 		gaugeDv.push({
		// 			value: item.completeRate + 10 * index + 1,
		// 			text: Object.keys(gaugeData.value)[index] === 'whole' ? '总体' : Object.keys(gaugeData.value)[index],
		// 			name: '生产进度',
		// 			title: {
		// 				offsetCenter: ['0%', '0%'],
		// 			},
		// 			detail: { valueAnimation: true },
		// 		});
		// 	}
		// });
		const gaugeDv = [
			{
				value: gaugeData.value?.whole.completeRate,
				detail: { valueAnimation: true },
			},
			{
				value: gaugeData.value['茶粹'].completeRate,
				detail: { valueAnimation: true },
			},
			{
				value: gaugeData.value['凉白开'].completeRate,
				detail: { valueAnimation: true },
			},
			{
				value: gaugeData.value['今矿'].completeRate,
				name: '生产进度',
				title: {
					offsetCenter: ['0%', '0%'],
				},
				detail: { valueAnimation: true },
			},
		];
		option = {
			color: ['#4E70F0', '#00C5D2', '#FFCE2B', '#FF812C'], // 环的颜色
			// tooltip: {
			// 	formatter: (params) => {
			// 		return `${params.data.text}:${params.data.value}%`;
			// 	},
			// 	trigger: 'item',
			// },
			series: [
				{
					type: 'gauge',
					startAngle: 90,
					endAngle: -270,
					pointer: {
						show: false,
					},
					progress: {
						show: true,
						overlap: false,
						roundCap: false,
						clip: false,
						itemStyle: {
							borderWidth: 0,
							borderColor: '#464646',
						},
					},
					axisLine: {
						lineStyle: {
							width: document.body.clientWidth / 40,
						},
					},
					splitLine: {
						show: false,
						distance: 0,
						length: 10,
					},
					axisTick: {
						show: false,
						lineStyle: {
							shadowColor: '#000',
						},
					},
					axisLabel: {
						show: false,
						distance: 50,
					},
					data: gaugeDv,
					title: {
						fontSize: 16,
					},
					detail: {
						show: false,
					},
				},
				{
					data: gaugeDv,
					pointer: {
						show: false,
					},
				},
			],
		};
		option && doorGaugeChart.setOption(option);
	});
};

const fetchCurve = async (needFetch = true) => {
	if (needFetch) {
		const { cloned } = useCloned(curveQuery.value);
		if (cloned.value.cumulative === '累计') {
			cloned.value.cumulative = 0;
		} else {
			cloned.value.month = cloned.value.cumulative;
			cloned.value.cumulative = 1;
		}
		const { data } = await fetchDoorProduceCurveApi(Object.assign(cloned.value, { planId: planId.value }));
		lineData.value = data;
		brand.value = Object.keys(lineData.value).map((item) => {
			if (item === 'curveWhole') {
				return '总体';
			} else {
				return item;
			}
		});
		lineData.value = Object.values(lineData.value)
			.flat()
			.map((item: any) => {
				if (!item.brand) item.brand = '总体';
				return item;
			});
		time.value = lineData.value
			.filter((obj: { productionDate: any }, index: any, self: any[]) => {
				return index === self.findIndex((o: { productionDate: any }) => o.productionDate === obj.productionDate);
			})
			.map((item: { productionDate: any }) => item.productionDate);
	}
	nextTick(() => {
		if (!doorLineChart) doorLineChart = echarts.init(doorLine.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		option = {
			legend: {
				data: curveType.value === 1 ? ['总体'] : brand.value.filter((item: string) => item !== '总体'),
				orient: 'horizontal',
				left: 'center',
				bottom: 'bottom',
				selectedMode: false, // 取消图例上的点击事件
				top: '80%',
				icon: 'circle',
			},
			tooltip: {
				show: true, // 是否显示
				trigger: 'item', // 触发类型  'item'图形触发：散点图，饼图等无类目轴的图表中使用； 'axis'坐标轴触发；'none'：什么都不触发。
				axisPointer: {
					// 坐标轴指示器配置项。
					type: 'line', // 'doorLine' 直线指示器  'shadow' 阴影指示器  'none' 无指示器  'cross' 十字准星指示器。
					axis: 'auto', // 指示器的坐标轴。
					snap: true, // 坐标轴指示器是否自动吸附到点上
				},
				confine: false, // 是否将 tooltip 框限制在图表的区域内。
			},
			xAxis: {
				type: 'category',
				data: time.value,
			},
			grid: {
				top: '15%',
				left: '1%',
				right: '1%',
				bottom: '20%',
				containLabel: true,
			},
			yAxis: {
				type: 'value',
			},
			series: getLineSeries(brand.value),
		};
		option && doorLineChart.setOption(option, true);
	});
};

const getLineSeries = (brand: any) => {
	console.log(brand);
	let list: any = [];
	if (curveType.value === 1) {
		list = [];
		list = [
			{
				name: '总体',
				type: 'bar',
				smooth: true,
				symbol: 'circle',
				symbolSize: 6,
				data: lineData.value.filter((item: { brand: string }) => item.brand === '总体').map((item: { whole: any }) => item.whole),
			},
		];
	} else if (curveType.value === 2) {
		list = [];
		brand.forEach((item: any) => {
			list.push({
				name: item,
				type: 'bar',
				smooth: true,
				symbol: 'circle',
				symbolSize: 6,
				data: lineData.value.filter((d: { brand: string }) => d.brand === item && item !== '总体').map((item: { whole: any }) => item.whole),
			});
		});
	}
	return list;
};

const cellClassName = (row: { row: { level: number }; columnIndex: number }) => {
	if (row.row.level === 0 || row.row.level === 1) {
		return 'cell-class';
	} else if (row.row.level === 2 && row.columnIndex === 0) {
		return 'cell-class-2';
	} else if (row.row.level === 3 && row.columnIndex === 0) {
		return 'cell-class-3';
	} else {
		return 'cell-class';
	}
};
// 控制表格样式
const tableRowClassName = ({ row, rowIndex }) => {
	if (rowIndex === 0) {
		return 'self-row';
	} else {
		if (row.level === 1) {
			return 'self-row-1';
		} else if (row.level === 2) {
			return 'self-row-2 ';
		} else if (row.level === 3) {
			return 'self-row-3 ';
		}
	}
};
// 控制表头样式
const tableHeaderClassName = ({ rowIndex }) => {
	if (rowIndex === 0) {
		return 'table-top animate__animated animate__fadeIn';
	} else {
		return 'table-common animate__animated animate__fadeIn';
	}
};

const fetchAllBrand = async () => {
	const { data } = await fetchAllBrandApi();
	console.log(data);
	brandOption.value = data;
};

const refreshDoor = async (pId?: string | number, data?: any) => {
	if (pId) planId.value = pId as number;
	if (data) plans.value = data;
	fetchAllBrand();
	fetchGauge();
	await fetchPlanDetail();
	await fetchCurve();
	fetchAllTableData();
};

defineExpose({
	resize,
	refreshDoor,
	detectedDom: [doorGauge, doorLine, doorModalDoorLine],
});

useResize();
</script>
