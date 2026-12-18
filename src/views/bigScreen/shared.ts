import dayjs, { Dayjs } from 'dayjs';
import * as echarts from 'echarts';
import { computed, ref, type Ref } from 'vue';
import { fetchDealerApi, fetchDepartListApi } from '/@/api/screen';
import { configControllerGetDeptTree } from '../../api/common';
import { Local } from '/@/utils/storage';
import { countdownEmits } from 'element-plus';

export interface DeptOption {
	deptId: number;
	deptName: string;
	deptAllName: string;
}

export interface DealerOption {
	userId: number;
	sfaDealerName: string;
	officeName: string;
	departmentName: string;
	partitionName: string;
	regionName: string;
	sfaDealerCode: string;
}

interface BigScreenSearchParams {
	flag: number | null;
	id: number | null;
	dealerUserId: number | null;
	deptId: any;
	deptName: any | null;
	dealerName: string | null;
	fullName: string | null;
	deptLevel: string | null | number;
	label: string | null | number;
	[key: string]: any;
}

interface UseBigScreenSearchOptions {
	clearDeptNameOnDealer?: boolean;
	dealerNameSeparator?: string;
	logDealerSelection?: boolean;
	logSelectedDealer?: boolean;
	logVisibleChange?: boolean;
}

interface BrandTreemapItem {
	name: string;
	count: number;
	subValue: number;
	value?: number;
	empty?: boolean;
	real?: {
		count: number;
		subValue: number;
	};
	special?: boolean;
	itemStyle?: {
		color: echarts.graphic.LinearGradient | undefined;
	};
}

export const riskArr = [
	{ name: '在库闲置', key: 'count1', subKey: 'dullPercent', color: '#5C9DFF', tooltip: '淡季库龄超过90天,旺季库龄超过20天(旺季:4——9月)' },
	{ name: '低纯度', key: 'count4', subKey: 'lowPurityPercent', color: '#5C9DFF', tooltip: '昨日纯度≤60%' },
	{ name: '镜头遮挡', key: 'cameraBlock', subKey: 'cameraBlockPercent', color: '#6CCAAD', tooltip: '近3日一直上传主观遮挡照片' },
	{ name: '在店闲置', key: 'count2', subKey: 'idlePercent', color: '#57C7ED', tooltip: '淡季超过30天未开机,旺季超过7天未开机' },
	{ name: '低销量', key: 'count5', subKey: 'lowSalesPercent', color: '#57C7ED', tooltip: '近30天月销≤10箱' },
	{ name: '定位偏移', key: 'positionOffset', subKey: 'positionOffsetPercent', color: '#A691EA', tooltip: '定位稳定&门店与冰箱距离超过1000米' },
];

export const overviewQualityArr = [
	{ name: '在店冰箱', key: 'inStoreDevCount', subKey: 'inStorePercent', sub: '使用率', color: '#5C9DFF' },
	{ name: '在线冰箱', key: 'onlineCount', subKey: 'onlinePercent', sub: '开机率' },
	{ name: '旬访', key: 'visitCount', subKey: 'visitPercent', color: '#6CCAAD', sub: '占比' },
	{ name: '纯度>70%', key: 'pureCount', subKey: 'purePercent', sub: '占比', color: '#57C7ED' },
	{ name: '月销>300元', key: 'saleCount', subKey: 'salePercent', sub: '占比', color: '#5C9DFF' },
	{ name: '付费陈列', key: 'displayCount', subKey: 'displayPercent', color: '#A691EA', sub: '占比' },
];

export const detailQualityArr = [
	{ name: '网点', key: 'branchCount', subKey: 'fridgeCoverage', sub: '渗透率', color: '#5C9DFF' },
	{ name: '在线冰箱', key: 'onlineCount', subKey: 'onlinePercent', sub: '开机率' },
	{ name: '纯度 > 70%', key: 'pureCount', subKey: 'purePercent', sub: '占比', color: '#57C7ED' },
	{ name: '月销 > 300元', key: 'saleCount', subKey: 'salePercent', sub: '占比', color: '#5C9DFF' },
	{ name: '付费陈列', key: 'displayCount', subKey: 'displayPercent', color: '#A691EA', sub: '占比' },
	{ name: '旬访', key: 'visitCount', subKey: 'visitPercent', color: '#6CCAAD', sub: '占比' },
];

export const disabledDate = (current: Dayjs) => current && current > dayjs().endOf('day');

export const buildYearOptions = () => Array.from({ length: new Date().getFullYear() - 2023 }, (_, i) => String(2024 + i));

export const generateMonthsUntilCurrent = (currentMonth: number) => {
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

export const transformNumer = (number: number | string) => {
	if (number) {
		var str = number.toString();
		var reg = str.indexOf('.') > -1 ? /(\d)(?=(\d{3})+\.)/g : /(\d)(?=(?:\d{3})+$)/g;
		return str.replace(reg, '$1,');
	} else {
		return '--';
	}
};

export const addThousand = (value: number, sep: number = 3) => {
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

export const fetchBrandColor = (name: string) => {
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

export const buildBrandTreemapData = (data: BrandTreemapItem[]) => {
	const filter = data.filter((item: { name: string }) => item.name !== '其他');
	const others = data.filter((item: { name: string }) => item.name === '其他')[0];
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
	return { filter, others };
};

export const createBrandTreemapOption = (filter: BrandTreemapItem[], options: { hideUnnamedTooltip?: boolean } = {}): echarts.EChartsOption => ({
	tooltip: {
		formatter: (info: any) => {
			const subValue = info.data?.empty ? 0 : info.data?.name === '其他' ? info.data?.real.subValue : info.data?.subValue;
			const count = info.data?.empty ? 0 : info.data?.name === '其他' ? info.data?.real.count : info.data?.count;
			if (options.hideUnnamedTooltip && !info.data.name) {
				return '';
			} else {
				return ['<div>' + info.name + '</div>', '<div>' + '冰冻率:' + subValue + '%' + '</div> <div>' + '台数:' + count + '</div>'].join('');
			}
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
});

export const useBigScreenSearch = <T extends BigScreenSearchParams>(
	globalParams: Ref<T>,
	userInfo: any,
	getRoutePath: () => string,
	options: UseBigScreenSearchOptions = {}
) => {
	const popVis = ref(false);
	const deptOptions = ref<DeptOption[]>([]);
	const deptLoading = ref<boolean>(false);
	const dealerOptions = ref<DealerOption[]>([]);
	const deptTreeOptions = ref<any>([]);
	const dealerLoading = ref<boolean>(false);
	const deptCascaderRef = ref<any>()

	const initFlag = () => {
		if (getRoutePath().includes('/bigScreen/detail')) {
			globalParams.value.flag = 3;
		} else if (userInfo.roleIds?.includes(22)) {
			globalParams.value.flag = 2;
		} else {
			globalParams.value.flag = 1;
		}
	};

	const handleSelectVisibleChange = (visible: boolean) => {
		if (options.logVisibleChange) {
			console.log(visible);
		}
		if (visible) {
			if (!popVis.value) {
				popVis.value = true;
			}
		}
	};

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
	// 级联组织
	const deptTreeRemoteMethod = async (query: string) => {
		const { data } = await configControllerGetDeptTree({ deptName: query });
		deptTreeOptions.value = data;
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

	const renderSearchName = computed(() => {
		if (globalParams.value.deptName?.length > 0) {
			return { name: globalParams.value.label, fullName: globalParams.value.fullName };
		} else if (globalParams.value.dealerName) {
			return { name: globalParams.value.dealerName, fullName: globalParams.value.fullName };
		} else {
			return { name: userInfo.deptName, fullName: userInfo.deptAllName };
		}
	});

	const resetParmas = () => {
		globalParams.value.dealerUserId = null;
		globalParams.value.dealerName = '';
		globalParams.value.id = Local.get('userInfo').deptId;
		globalParams.value.deptId = Local.get('userInfo').deptId;
		globalParams.value.fullName = userInfo.deptAllName;
	};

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
	const changeDeptTree = (val:any) => {
		if (val) {
			globalParams.value.dealerName = '';
			let id = val.at(-1)
			let selectedDept = deptCascaderRef.value?.getCheckedNodes()[0]
			console.log('selectedDept', selectedDept)
			if (selectedDept) {
				globalParams.value.fullName = selectedDept.pathLabels.join('/');
				globalParams.value.deptLevel = selectedDept.data.level
				globalParams.value.label = selectedDept.data.deptName
				globalParams.value.deptId = id;
				globalParams.value.id = id;
				//清空经销商
				globalParams.value.dealerName = '';
				globalParams.value.flag = 1;
				globalParams.value.dealerUserId = null;
			}
		} else {
			resetParmas();
			initFlag();
		}
	}
	const changeDealer = (val: any) => {
		if (options.logDealerSelection) {
			console.log(val);
		}
		if (val) {
			globalParams.value.dealerName = '';
			const selectedDealer = dealerOptions.value.find((item) => item.userId === val || item.sfaDealerName === val);
			if (options.logSelectedDealer) {
				console.log(selectedDealer);
			}
			if (selectedDealer) {
				const separator = options.dealerNameSeparator ?? '-';
				globalParams.value.dealerName = selectedDealer.sfaDealerName;
				globalParams.value.dealerUserId = selectedDealer.userId;
				globalParams.value.fullName =
					selectedDealer.regionName +
					separator +
					selectedDealer.partitionName +
					separator +
					selectedDealer.departmentName +
					separator +
					selectedDealer.officeName +
					separator +
					selectedDealer.sfaDealerName;
				//清空组织
				globalParams.value.deptId = null;
				if (options.clearDeptNameOnDealer ?? true) {
					globalParams.value.deptName = null;
				}
				globalParams.value.id = selectedDealer.userId;
				globalParams.value.flag = 2;
			}
		} else {
			resetParmas();
			initFlag();
		}
	};
	const changeDealerRow = () => {
		if (options.clearDeptNameOnDealer ?? true) {
			globalParams.value.deptName = [];
		}
	}

	return {
		popVis,
		deptOptions,
		deptTreeOptions,
		deptLoading,
		dealerOptions,
		dealerLoading,
		initFlag,
		handleSelectVisibleChange,
		deptRemoteMethod,
		dealerRemoteMethod,
		renderSearchName,
		changeDept,
		changeDeptTree,
		changeDealer,
		resetParmas,
		deptTreeRemoteMethod,
		deptCascaderRef,
		changeDealerRow
	};
};
