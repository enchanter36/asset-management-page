<template>
	<div>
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
											<div id="gauge" ref="gauge" class="w-full h-full"></div>
										</el-col>
										<el-col class="pt-5" :span="8">
											<div v-for="(item, index) in gaugeData" :key="index" class="my-1">
												<div class="flex items-center">
													<span
														class="w-2 h-2 rounded-full mr-3 inline-block"
														:style="{backgroundColor:gaugeLegend(index as unknown as string).color}"
													></span>
													<div class="font-bold text-16px">
														{{ gaugeLegend(index as unknown as string).name }}: <span class="ml-2">{{ item.completeRate }}%</span>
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
											{{ gaugeLegend(index as unknown as string).name }}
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
									<el-radio :value="2">厂商</el-radio>
								</el-radio-group>
							</div>
							<el-select v-model="curveQuery.cumulative" class="!w-130px" @change="fetchCurve">
								<el-option v-for="item of timeSelect" :key="item" :label="item" :value="item" />
							</el-select>
						</div>
						<div id="line" ref="line" class="w-full h-full"></div>
					</div>
				</el-col>
			</el-row>
		</div>
		<div class="mx-20px border-2 border-solid border-white rounded-10px px-20px py-16px">
			<el-select v-model="tableQuery.month" class="!w-130px" @change="fetchAllTableData">
				<el-option v-for="item of tableTimeSelect" :key="item" :label="item" :value="item" />
			</el-select>
			<el-select v-model="tableQuery.manufacturerName" class="!w-130px ml-5" @change="fetchAllTableData">
				<el-option label="全部厂商" value="全部厂商" />
				<el-option label="海信" value="海信" />
				<el-option label="松洋" value="松洋" />
				<el-option label="海容" value="海容" />
			</el-select>
			<div class="float-right">
				<el-button type="primary" @click="showImport = true">目标批入</el-button>
				<el-button type="info" @click="clickExport">EXCEL导出</el-button>
			</div>
		</div>
		<div class="mx-20px mt-15px border-2 border-solid border-white rounded-10px px-20px py-16px">
			<el-table
				border
				:data="tableData"
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="tableLoading"
				style="width: 100%"
				:cell-class-name="cellClassName"
				:row-class-name="tableRowClassName"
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
						<slot v-else-if="item.prop === 'manufacturerName'" :name="scope.column.property" :row="scope.row">
							<div class="flex items-center justify-center">
								<span class="mr-2">{{ scope.row[scope.column.property] || '暂无' }}</span>
								<img
									@click="switchManufcture(scope.row, scope.$index)"
									:src="getImageUrl(scope.row.buttonType)"
									alt=""
									v-if="scope.row.row === 'secondLine'"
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
			<div id="modalLine" ref="modalLine" class="w-full h-400px"></div>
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
			v-model="showImport"
			width="30%"
			@close="
				() => {
					importYear = '';
					fileList = [];
				}
			"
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
			:exportFuc="exportProduceApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
	</div>
</template>

<script setup lang="ts">
import useResize from '/@/hooks/useChartResize';
import {
	fetchScheduleApi,
	fetchPlanDetailApi,
	fetchProduceCurveApi,
	fetchProgressTableApi,
	fetchDetailsApi,
	exportProduceApi,
	downloadTemplateApi,
} from '/@/api/progress';
import dayjs from 'dayjs';
import * as echarts from 'echarts';
import utils from '/@/utils/index';
import { Local } from '/@/utils/storage';
import { UploadProps, ElMessage, UploadRawFile, genFileId } from 'element-plus';

const gauge = ref(null);
const line = ref();
const modalLine = ref();
var gaugeChart: echarts.ECharts | null;
var LineChart: echarts.ECharts | null;
var ModalLineChart: echarts.ECharts | null;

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
const key = ref<string>('生产进度');
const showDetail = ref<boolean>(false);
const tableLoading = ref<boolean>(false);
const timeSelect = ref<any>([]);
const tableTimeSelect = ref<any>([]);
const exportName = ref<string>('');
const curveType = ref<number>(1);
const uploadRef = ref();
const modalColumn = ref<any>([]);
const column = [
	{ prop: 'devSpecification', label: '规格型号', minWidth: '140', fix: 'left' },
	{ prop: 'brand', label: '品牌', minWidth: '120', fix: 'left' },
	{ prop: 'manufacturerName', label: '厂商', minWidth: '120', fix: 'left' },
	{ prop: 'number', label: '生产目标', minWidth: '120' },
	{ prop: 'sumYield', label: '产量（台）', minWidth: '150' },
	{ prop: 'numberRate', label: '完成率（%）', minWidth: '150' },
	{ prop: 'difference', label: '差异台数', minWidth: '120' },
	{ prop: 'differenceRate', label: '差异率(%)', minWidth: '120' },
	// { prop: '', label: '库存台数（台）', minWidth: '180' },
	// { prop: '', label: '库存可投天数', minWidth: '180' },
	{ prop: 'productionDays', label: '生产天数', minWidth: '120' },
	{ prop: 'avgYield', label: '日均产量（台）', minWidth: '180' },
	{ prop: 'maxYield', label: '最高日产量（台）', minWidth: '180' },
	{ prop: 'detail', label: '生产明细', fix: 'right', minWidth: '120' },
];
const tableData = ref<any>([]);
const modaltableData = ref<any>([]);
const curveQuery = ref<any>({
	cumulative: '累计',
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
	manufacturerName: '全部厂商',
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
	if (index === 'hisense') {
		return {
			name: '海信',
			color: '#00C5D2',
			bg: '#EAF6FF',
		};
	} else if (index === 'hirom') {
		return {
			name: '海容',
			bg: '#ffdcc4',
			color: '#FF812C',
		};
	} else if (index === 'panasonic') {
		return {
			name: '松洋',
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
	const data = await downloadTemplateApi();
	utils.exportDocument(data, '目标批入导入模板.xlsx');
};

const clickExport = () => {
	const planName = plans.value.filter((item: { id: number | null }) => item.id === planId.value)[0].name;
	exportName.value = `${tableQuery.value.manufacturerName}${planName}年度${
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
	if (detailQuery.value.day === 1 && detailQuery.value.day !== 0) {
		detailQuery.value.month = dayjs().format('YYYY-MM');
	} else {
		detailQuery.value.month = '';
	}
	const { cloned } = useCloned(detailQuery.value);
	if (cloned.value.day === 1) cloned.value.day = '';
	nextTick(async () => {
		const { data } = await fetchDetailsApi(Object.assign(cloned.value, { planId: planId.value }));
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
		if (!ModalLineChart) ModalLineChart = echarts.init(modalLine.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		option = {
			tooltip: {
				trigger: 'item', // 触发类型  'item'图形触发：散点图，饼图等无类目轴的图表中使用； 'axis'坐标轴触发；'none'：什么都不触发。
				axisPointer: {
					// 坐标轴指示器配置项。
					type: 'line', // 'line' 直线指示器  'shadow' 阴影指示器  'none' 无指示器  'cross' 十字准星指示器。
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
		option && ModalLineChart.setOption(option);
	});
};

const switchBrand = async (row: any, index: number) => {
	tableLoading.value = true;
	tableQuery.value.level = 1;
	tableQuery.value.brand = '';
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

const switchManufcture = async (row: any, index: number) => {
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
	const { data } = await fetchProgressTableApi(Object.assign(tranformTableQuery(0), { planId: planId.value }));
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
	const { data } = await fetchProgressTableApi(Object.assign(tranformTableQuery(1), { planId: planId.value }));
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
	const { data } = await fetchProgressTableApi(Object.assign(tranformTableQuery(0), { planId: planId.value }));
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
	const { data } = await fetchProgressTableApi(Object.assign(tranformTableQuery(1), { planId: planId.value }));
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
	const { data } = await fetchPlanDetailApi({ planId: planId.value });
	timeSelect.value = data.filter((item: string) => item !== '年度');
	tableTimeSelect.value = data;
	curveQuery.value.cumulative = data[data.length - 1];
};

const fetchAllPlans = async (pId?: string | number, data?: any) => {
	if (pId) planId.value = pId as number;
	if (data) plans.value = data;
	fetchGauge();
	await fetchPlanDetail();
	await fetchCurve();
	fetchAllTableData();
};

const generateUniqueId = () => {
	return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const fetchAllTableData = async () => {
	tableLoading.value = true;
	tableData.value = [];
	tableQuery.value.devSpecification = null;
	tableQuery.value.level = '';
	tableQuery.value.brand = null;
	await fetchProgressTableFirstLine();
	await fetchProgressTable();
	tableLoading.value = false;
};

const fetchProgressTableFirstLine = async () => {
	const { data } = await fetchProgressTableApi(Object.assign(tranformTableQuery(1), { planId: planId.value }));
	tableData.value = tableData.value.concat(data);
	tableData.value.forEach((item: { row: string; buttonType: string; id: string }) => {
		item.row = 'firstLine';
		item.buttonType = 'expand';
		item.id = generateUniqueId();
	});
};

const fetchProgressTable = async () => {
	const { data } = await fetchProgressTableApi(Object.assign(tranformTableQuery(0), { planId: planId.value }));
	tableData.value = tableData.value.concat(data);
	tableData.value.forEach((item: { row: string; buttonType: string; id: string }) => {
		item.row = 'firstLine';
		item.id = generateUniqueId();
		item.buttonType = 'expand';
	});
};

const resize = () => {
	if (!gaugeChart && !gaugeLoading.value) gaugeChart = echarts.init(gauge.value as unknown as HTMLElement);
	if (gaugeChart && !gaugeLoading.value) gaugeChart.resize();
	if (!LineChart) LineChart = echarts.init(line.value as unknown as HTMLElement);
	if (LineChart) LineChart.resize();
	if (!ModalLineChart && showDetail.value) ModalLineChart = echarts.init(modalLine.value as unknown as HTMLElement);
	if (ModalLineChart && showDetail.value) ModalLineChart.resize();
};

const fetchGauge = async () => {
	const { data } = await fetchScheduleApi(Object.assign(scheduleQuery.value, { planId: planId.value }));
	gaugeData.value = data;
	gaugeLoading.value = false;
	nextTick(() => {
		gaugeChart = echarts.init(gauge.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		const gaugeDv = [
			{
				value: gaugeData.value?.whole.completeRate,
				detail: { valueAnimation: true },
			},
			{
				value: gaugeData.value?.hisense.completeRate,
				detail: { valueAnimation: true },
			},
			{
				value: gaugeData.value?.panasonic.completeRate,
				detail: { valueAnimation: true },
			},
			{
				value: gaugeData.value?.hirom.completeRate,
				name: '生产进度',
				title: {
					offsetCenter: ['0%', '0%'],
				},
				detail: { valueAnimation: true },
			},
		];
		option = {
			color: ['#4E70F0', '#00C5D2', '#FFCE2B', '#FF812C'], // 环的颜色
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
			],
		};
		option &&
			gaugeChart.setOption({
				series: [
					{
						data: gaugeDv,
						pointer: {
							show: false,
						},
					},
				],
			});
		option && gaugeChart.setOption(option);
	});
};

const generateMonthArray = (startDate: any, endDate: any) => {
	const monthArray = [];
	let currentDate = dayjs(startDate).startOf('day');
	while (currentDate.isSameOrBefore(endDate, 'day')) {
		const formattedDate = currentDate.format('YYYY-MM-DD');
		monthArray.push({ productionDate: formattedDate, hirom: 0, hisense: 0, panasonic: 0, whole: 0 });
		currentDate = currentDate.add(1, 'day');
	}
	return monthArray;
};

const pathDate = (dateArr: any[]) => {
	let startDate = dayjs(curveQuery.value.cumulative).startOf('month');
	let endDate = dayjs(curveQuery.value.cumulative).endOf('month');
	const monthArray = generateMonthArray(startDate, endDate);
	monthArray.forEach((item: any) => {
		dateArr.forEach((it: any) => {
			if (item.productionDate === it.productionDate) {
				item.hirom = it.hirom;
				item.hisense = it.hisense;
				item.panasonic = it.panasonic;
				item.whole = it.whole;
			}
		});
	});
	return monthArray;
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
		const { data } = await fetchProduceCurveApi(Object.assign(cloned.value, { planId: planId.value }));
		lineData.value = data;
		// const isDate = !isNaN(Date.parse(cloned.value.month)) || cloned.value.month instanceof Date;
		// if (isDate) {
		// 	// 补全数据
		// 	lineData.value = pathDate(data);
		// } else {
		// 	lineData.value = data;
		// }
	}
	nextTick(() => {
		if (!LineChart) LineChart = echarts.init(line.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		option = {
			legend: {
				data: curveType.value === 1 ? ['总体'] : ['海信', '松洋', '海容'],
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
					type: 'line', // 'line' 直线指示器  'shadow' 阴影指示器  'none' 无指示器  'cross' 十字准星指示器。
					axis: 'auto', // 指示器的坐标轴。
					snap: true, // 坐标轴指示器是否自动吸附到点上
				},
				confine: false, // 是否将 tooltip 框限制在图表的区域内。
			},
			xAxis: {
				type: 'category',
				data: lineData.value.map((item: { productionDate: any }) => item.productionDate),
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
			series: getLineSeries(),
		};
		option && LineChart.setOption(option, true);
	});
};

const isWeekEndZt = (date: string | number | Date) => {
	if (new Date(date).getDay() == 6 || new Date(date).getDay() == 0) {
		return '#4E70F0';
	}
	return '#4E70F0';
};

const isWeekEndHx = (date: string | number | Date) => {
	if (new Date(date).getDay() == 6 || new Date(date).getDay() == 0) {
		return '#00C5D2';
	}
	return '#00C5D2';
};

const isWeekEndSx = (date: string | number | Date) => {
	if (new Date(date).getDay() == 6 || new Date(date).getDay() == 0) {
		return '#FFCE2B';
	}
	return '#FFCE2B';
};

const isWeekEndDl = (date: string | number | Date) => {
	if (new Date(date).getDay() == 6 || new Date(date).getDay() == 0) {
		return '#FF812C';
	}
	return '#FF812C';
};

const getLineSeries = () => {
	let list: any = [];
	if (curveType.value === 1) {
		list = [];
		list = [
			{
				name: '总体',
				type: 'bar',
				smooth: true,
				symbol: 'circle',
				color: '#4E70F0',
				symbolSize: 6,
				label: {
					show: true, //开启显示
					position: 'top', //柱形上方
					formatter: (params: { name: string; data: any }) => {
						if (curveQuery.value.cumulative === '累计' && dayjs().format('YYYY-MM') === params.name) {
							return params.data;
						} else if (curveQuery.value.cumulative !== '累计' && dayjs().format('YYYY-MM-DD') === params.name) {
							return params.data;
						} else {
							return '';
						}
					},
					textStyle: {
						//数值样式
						color: '#000',
					},
				},
				itemStyle: {
					normal: {
						color: function (value: { name: any }) {
							return isWeekEndZt(value.name);
						},
					},
				},
				data: lineData.value.map((item: { whole: any }) => item.whole),
			},
		];
	} else if (curveType.value === 2) {
		list = [];
		list = [
			{
				name: '海信',
				type: 'bar',
				smooth: true,
				symbol: 'circle',
				symbolSize: 6,
				color: '#00C5D2',
				itemStyle: {
					normal: {
						color: function (value: { name: string | number | Date }) {
							return isWeekEndHx(value.name);
						},
					},
				},
				data: lineData.value.map((item: { hisense: any }) => item.hisense),
			},
			{
				name: '松洋',
				type: 'bar',
				smooth: true,
				symbol: 'circle',
				color: '#FFCE2B',
				symbolSize: 6,
				itemStyle: {
					normal: {
						color: function (value: { name: string | number | Date }) {
							return isWeekEndSx(value.name);
						},
					},
				},
				data: lineData.value.map((item: { panasonic: any }) => item.panasonic),
			},
			{
				name: '海容',
				type: 'bar',
				smooth: true,
				symbol: 'circle',
				color: '#FF812C',
				symbolSize: 6,
				itemStyle: {
					normal: {
						color: function (value: { name: any }) {
							return isWeekEndDl(value.name);
						},
					},
				},
				data: lineData.value.map((item: { hirom: any }) => item.hirom),
			},
		];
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

defineExpose({
	resize,
	fetchAllPlans,
	detectedDom: [gauge, line, modalLine],
});

useResize();
</script>
