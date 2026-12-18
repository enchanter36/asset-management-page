<template>
	<div>
		<div class="echars-box">
			<el-row :gutter="15">
				<el-col :md="6">
					<div class="icon-box icon-box-4">
						<div class="title">
							<PageHeadChart
								v-if="powerChartShow"
								v-loading="loadingChart"
								:key="powerChart.key"
								:title="'开机率'"
								:showExchange="false"
								:dataX="powerChart.data"
								:dateY="powerChart.date"
								:count="powerChart.count"
								:unit="'%'"
								colorstart="#70d19d"
								colorend="#93e9eb"
								:desc="powerChart.desc"
							></PageHeadChart>
						</div>
					</div>
				</el-col>
				<el-col :md="6">
					<div class="icon-box icon-box-4">
						<div class="title">
							<PageHeadChart
								v-if="sumDoorCountIceRoadRatioChartShow"
								v-loading="loadingChart"
								:key="sumDoorCountChart.key"
								:title="'日台均销量'"
								:showExchange="true"
								:dataX="sumDoorCountChart.data"
								:dateY="sumDoorCountChart.date"
								:count="sumDoorCountChart.count"
								:unit="'瓶'"
								colorstart="#56c5ca"
								colorend="#89b7e7"
								:desc="sumDoorCountChart.desc"
								@exchangeFunc="exchange"
							></PageHeadChart>
							<PageHeadChart
								v-if="!sumDoorCountIceRoadRatioChartShow"
								v-loading="loadingChart"
								:key="sumDoorCountIceRoadRatioChart.key"
								:title="'本品日台均销量'"
								:showExchange="true"
								:dataX="sumDoorCountIceRoadRatioChart.data"
								:dateY="sumDoorCountIceRoadRatioChart.date"
								:count="sumDoorCountIceRoadRatioChart.count"
								:unit="'瓶'"
								colorstart="#56c5ca"
								colorend="#89b7e7"
								:desc="sumDoorCountIceRoadRatioChart.desc"
								@exchangeFunc="exchange"
							></PageHeadChart>
						</div>
					</div>
				</el-col>
				<el-col :md="6">
					<div class="icon-box icon-box-4">
						<div class="title">
							<PageHeadChart
								v-if="iceRoadRatioChartShow"
								v-loading="loadingChart"
								:key="iceRoadRatioChart.key"
								:title="'纯度'"
								:showExchange="true"
								:dataX="iceRoadRatioChart.data"
								:dateY="iceRoadRatioChart.date"
								:count="iceRoadRatioChart.count"
								:unit="'%'"
								colorstart="#cb615e"
								colorend="#e7b695"
								:desc="iceRoadRatioChart.desc"
								@exchangeFunc="exchange"
							></PageHeadChart>
							<PageHeadChart
								v-if="!iceRoadRatioChartShow"
								v-loading="loadingChart"
								:key="iceRoadRatioCenterChart.key"
								:title="'C位纯度'"
								:showExchange="true"
								:dataX="iceRoadRatioCenterChart.data"
								:dateY="iceRoadRatioCenterChart.date"
								:count="iceRoadRatioCenterChart.count"
								:unit="'%'"
								colorstart="#cb615e"
								colorend="#e7b695"
								:desc="iceRoadRatioCenterChart.desc"
								@exchangeFunc="exchange"
							></PageHeadChart>
						</div>
					</div>
				</el-col>
				<el-col :md="6">
					<div class="icon-box icon-box-4">
						<div class="title">
							<PageHeadChart
								v-if="skuChartShow"
								v-loading="loadingChart"
								:key="skuChart.key"
								:title="'条码数'"
								:showExchange="false"
								:dataX="skuChart.data"
								:dateY="skuChart.date"
								:count="skuChart.count"
								:unit="''"
								colorstart="#7850c6"
								colorend="#e6a9ef"
								:desc="skuChart.desc"
							></PageHeadChart>
						</div>
					</div>
				</el-col>
			</el-row>
		</div>
		<PageMain class="page-centent border-2 p-3 border-solid border-white">
			<div class="shaixuan-card-box">
				<el-select class="m-1 select-width" v-model="hierarchy" placeholder="汇总方式" size="large" style="width: 240px" @change="changeHierarchy">
					<el-option v-for="item in hierarchyOptions" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
				<!-- <el-select  v-model="daquModel" class="m-1 select-width" clearable placeholder="选择战区">
                    <el-option
                        v-for="item in daquOptions"
                        :key="item.value" 
                        :label="item.label"
                        :value="item.value"
                    />
                </el-select> -->
			</div>
		</PageMain>
		<PageMain class="page-centent border-2 p-3 border-solid border-white">
			<el-table
				border
				:cell-style="{ backgroundColor: '#F3F3E6' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', color: '#333333' }"
				:data="tableData"
				v-loading="loading"
				style="width: 100%"
				:header-cell-class-name="tableHeaderClassName"
				:max-height="'44vh'"
			>
				<!-- <el-table-column
				show-overflow-tooltip prop="date" label="基础信息" min-width="140" align="center"> -->
				<el-table-column
				show-overflow-tooltip prop="regionName" fixed label="战区" min-width="140" align="center" >
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.regionName }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip v-if="fenquTableShow" fixed prop="partitionName" label="大区" min-width="140" align="center" >
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip v-if="yingyebuTableShow" fixed prop="departmentName" label="营业部" min-width="140" align="center" >
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip v-if="yingyesuoTableShow" fixed prop="officeName" label="营业所" min-width="140" align="center" >
					<template #default="scope">
						<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.officeName }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip v-if="yedaiTableShow" fixed prop="businessAgentName" label="业代" min-width="140" align="center" >
					<template #default="scope">
						<el-divider v-if="scope.row.businessAgentName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.businessAgentName }}
					</template>
				</el-table-column>
				<!-- </el-table-column> -->

				<el-table-column
				show-overflow-tooltip prop="date" label="开机管理" min-width="140" align="center">
					<!-- <el-table-column
				show-overflow-tooltip prop="name" label="投放数量" min-width="140" align="center">
                        <template #default="scope">
                        <el-divider
                            v-if="
                                scope.row.data ==
                                    undefined
                            " style="
                                width: 20%;
                                margin-left: 40%;
"
                        />
                        
                        {{ scope.row.data }}
                    </template>
                    </el-table-column> -->
					<el-table-column
				show-overflow-tooltip prop="devs" label="在店数量(台)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.devs == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.devs.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="powerOn" label="日活(台)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.powerOn == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.powerOn.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="powerOnRote" label="日活率(%)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.powerOnRote == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.powerOnRote }}</span>
						</template>
					</el-table-column>
					
					<el-table-column
				show-overflow-tooltip prop="effectivePowerOn" label="有效日活(台)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.effectivePowerOn == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.effectivePowerOn.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="effectivePowerOnRote" label="有效日活率(%)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.effectivePowerOnRote == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.effectivePowerOnRote }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="monthlyActivity" label="开机数量(台)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.monthlyActivity == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.monthlyActivity.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="monthlyActivityProp" label="开机率(%)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.monthlyActivityProp == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.monthlyActivityProp }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="avgMonthlyWorksum" label="日台均开机时长(小时)" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.avgMonthlyWorksum == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.avgMonthlyWorksum.toLocaleString() }}</span>
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="date" label="销量管理" min-width="140" align="center">
					<el-table-column
				show-overflow-tooltip prop="sumDoorCount" label="总销量(箱)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.sumDoorCount == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.sumDoorCount.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="sumDoorCountIceRoadRatio" label="本品销量(箱)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.sumDoorCountIceRoadRatio == undefined" style="width: 20%; margin-left: 40%" />
							<span v-else>{{ scope.row.sumDoorCountIceRoadRatio.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="avgExistingMonthlyDoorCount" label="月台均销量(箱)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.avgExistingMonthlyDoorCount == undefined" style="width: 20%; margin-left: 40%" />
							<span v-else>{{ scope.row.avgExistingMonthlyDoorCount.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="avgExistingMonthlyDoorCountIceRoadRatio" label="本品月台均销量(箱)" min-width="160" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.avgExistingMonthlyDoorCountIceRoadRatio == undefined" style="width: 20%; margin-left: 40%" />
							<span v-else>{{ scope.row.avgExistingMonthlyDoorCountIceRoadRatio.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="avgMonthlyDoorCount" label="日台均销量(瓶)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.avgMonthlyDoorCount == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.avgMonthlyDoorCount.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="avgMonthlyDoorCountIceRoadRatio" label="本品日台均销量(瓶)" min-width="160" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.avgMonthlyDoorCountIceRoadRatio == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.avgMonthlyDoorCountIceRoadRatio.toLocaleString() }}</span>
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip label="条码管理" min-width="140" align="center">
					<el-table-column
				show-overflow-tooltip prop="sku" label="条码数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.sku == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.sku }}
						</template>
					</el-table-column>
					<!-- <el-table-column
				show-overflow-tooltip prop="vaildSku" label="本品条码数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.vaildSku == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.vaildSku }}
						</template>
					</el-table-column> -->
					<!-- <el-table-column
				show-overflow-tooltip prop="vaildSkuProp" label="本品条码数占比(%)" min-width="140" align="center">
                        <template #default="scope">
                            <el-divider
                                v-if="
                                    scope.row.vaildSkuProp ==
                                        undefined
                                " style="
                                    width: 20%;
                                    margin-left: 40%;
    "
                            />
                            
                            {{ scope.row.vaildSkuProp }}
                        </template>
                    </el-table-column> -->
				</el-table-column>
				<el-table-column
				show-overflow-tooltip label="纯度管理" min-width="140" align="center">
					<el-table-column
				show-overflow-tooltip prop="iceChannelNumber" label="冰道数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.iceChannelNumber == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.iceChannelNumber.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="invaildObject" label="本品冰道数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.invaildObject == undefined" style="width: 20%; margin-left: 40%" />

							<span v-else>{{ scope.row.invaildObject.toLocaleString() }}</span>
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="iceRoadRatio" label="纯度(%)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.iceRoadRatio == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.iceRoadRatio }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="iceRoadRatioCenter" label="C位纯度(%)" min-width="170" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.iceRoadRatioCenter == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.iceRoadRatioCenter }}
						</template>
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
		<div v-if="isShowDialogVisible" class="dialog-box">
			<el-dialog
				v-model="isShowDialogVisible"
				title="查询"
				width="70%"
				top="15vh"
				:modal="false"
				:append-to-body="false"
				:close-on-click-modal="false"
				:before-close="handleClose"
			>
				<el-row>
					<el-col :span="22">
						<!-- <el-select v-if="organization1Show" v-model="organization1" class="m-1 select-width" clearable placeholder="选择营销中心" @change="organization1Change">
                            <el-option
                                v-for="item in organization1Options"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                        <el-select v-if="organization2Show" v-model="organization2" class="m-1 select-width" clearable placeholder="选择战区" @change="organization2Change">
                            <el-option
                                v-for="item in organization2Options"
                                :key="item.value" 
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                        <el-select v-if="organization3Show" v-model="organization3" class="m-1 select-width" clearable placeholder="选择大区" @change="organization3Change">
                            <el-option
                                v-for="item in organization3Options"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                        <el-select v-if="organization4Show" v-model="organization4" class="m-1 select-width" clearable placeholder="选择营业部" @change="organization4Change">
                            <el-option
                                v-for="item in organization4Options"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                        <el-select v-if="organization5Show" v-model="organization5" class="m-1 select-width" clearable placeholder="选择营业所" @change="organization5Change">
                            <el-option
                                v-for="item in organization5Options"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select> -->
						<el-date-picker
							v-model="dateValue"
							type="month"
							size="large"
							placeholder="请选择月份"
							:disabled-date="disableCurrent"
							value-format="YYYY-MM"
							format="YYYY年MM月"
							class="page-main-search-summary"
							:clearable="false"
							:editable="false"
						/>
						<el-button type="primary" class="m-1" @click="clickSearch()">查询</el-button>
						<el-button type="info" class="m-1" @click="clickResetButton()">重置</el-button>
					</el-col>
					<el-col :span="2" align="right">
						<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
					</el-col>
				</el-row>
			</el-dialog>
		</div>
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="query"
			:exportFuc="movingPinExportMovingPinSummaryV2"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts">
import { configControllerGetSubdivision } from '../../../api/assetList';
import { Search } from '@element-plus/icons-vue';
import { ref, toRefs, toRef, onMounted, defineAsyncComponent, reactive } from 'vue';
//   '/@/components/PageHeadChart/TemperatureChart.vue'
import {
	movingPinSummary,
	movingPinSummaryV2,
	movingPinTrend,
	movingPinExportMovingPinSummary,
	movingPinExportMovingPinSummaryV2,
} from '../../../api/OutputManagementTable';
import utils from '/@/utils/key';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { Session, Local } from '../../../utils/storage';
const userInfo = Local.get('userInfo');
interface options {
	value: number | string | null;
	label: number | string | null;
}
let deptId = userInfo.deptId;
let deptLevel = ref(userInfo.deptLevel);
const deptName = userInfo.deptName;
const organization1Show = ref(false);
const organization2Show = ref(false);
const organization3Show = ref(false);
const organization4Show = ref(false);
const organization5Show = ref(false);
const organization1 = ref();
const organization2 = ref();
const organization3 = ref();
const organization4 = ref();
const organization5 = ref();
const organization1Name = ref<number | string | null>('');
const organization2Name = ref<number | string | null>('');
const organization3Name = ref<number | string | null>('');
const organization4Name = ref<number | string | null>('');
const organization5Name = ref<number | string | null>('');
const organization1Options = ref<options[]>([]);
const organization2Options = ref<options[]>([]);
const organization3Options = ref<options[]>([]);
const organization4Options = ref<options[]>([]);
const organization5Options = ref<options[]>([]);
const fenquTableShow = ref(false);
const yingyebuTableShow = ref(false);
const yingyesuoTableShow = ref(false);
const yedaiTableShow = ref(false);
const hierarchy = ref();
const hierarchyName = ref();
const hierarchyOptions = ref<options[]>([
	{
		value: 1,
		label: '战区',
	},
	{
		value: 2,
		label: '大区',
	},
	{
		value: 3,
		label: '营业部',
	},
	{
		value: 4,
		label: '营业所',
	},
	{
		value: 5,
		label: '业代',
	},
]);
const daquModel = ref();
const daquOptions = ref<options[]>([]);
const props = defineProps({
	dialogVisible: {
		type: Boolean,
		default: false,
	},
	deptId: {
		type: [String, Number],
	},
	date: {
		type: String,
	},
});
const { date } = toRefs(props);
const emit = defineEmits(['deleteVisible']);
const isShowDialogVisible = ref(false);
watch(
	() => props.dialogVisible,
	(newValue, oldValue) => {
		isShowDialogVisible.value = newValue;
		// console.log('workOrder变化了',newValue,oldValue)
	},
	{ immediate: true, deep: true }
);
const PageHeadChart = defineAsyncComponent(() => import('../../../components/PageHeadChart/index.vue'));

const powerChartShow = ref(false);
const sumDoorCountIceRoadRatioChartShow = ref(false);
const iceRoadRatioChartShow = ref(false);
const skuChartShow = ref(false);
const loadingChart = ref(false);
let powerChart = reactive({
	key: utils.uuidv4(),
	date: [],
	desc: '',
	count: '',
	data: [],
});
let sumDoorCountChart = reactive({
	key: utils.uuidv4(),
	date: [],
	desc: '',
	count: '',
	data: [],
});
let sumDoorCountIceRoadRatioChart = reactive({
	key: utils.uuidv4(),
	date: [],
	desc: '',
	count: '',
	data: [],
});
let iceRoadRatioChart = reactive({
	key: utils.uuidv4(),
	date: [],
	desc: '',
	count: '',
	data: [],
});
let iceRoadRatioCenterChart = reactive({
	key: utils.uuidv4(),
	date: [],
	desc: '',
	count: '',
	data: [],
});
let skuChart = reactive({
	key: utils.uuidv4(),
	date: [],
	desc: '',
	count: '',
	data: [],
});
const svg = `<path class="path" d="
          M 30 15
          L 28 17
          M 25.61 25.61
          A 15 15, 0, 0, 1, 15 30
          A 15 15, 0, 1, 1, 27.99 7.5
        " style="stroke-width: 4px;stroke:#c8c9cc; fill: rgba(0, 0, 0, 0)"/>`;

const loading = ref(false);
const editRowIndex = ref();
const editStatus = ref(false);
interface options {
	value: number | string | null;
	label: number | string | null;
}
const dateValue = ref(dayjs().date() === 1 ? dayjs().add(-1, 'month').format('YYYY-MM') : dayjs().format('YYYY-MM'));
const disableCurrent = (time: any) => {
	return time.getTime() > dayjs().subtract(1, 'day');
};

const query = ref({
	// deptId: deptId,
	date: dateValue.value,
	hierarchy: hierarchy.value,
});
const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	date: dateValue.value,
	deptId: deptId,
	hierarchy: hierarchy.value,
});
const getinfo = () => {
	console.log('deptLevel', deptLevel.value);
	if (deptLevel.value === 1) {
		organization1Show.value = true;
		getSubdivision('营销中心');
	} else if (deptLevel.value === 2) {
		organization2Show.value = true;
		organization1.value = userInfo.deptId;
		getSubdivision('战区');
	} else if (deptLevel.value === 3) {
		organization3Show.value = true;
		organization2.value = userInfo.deptId;
		getSubdivision('大区');
	} else if (deptLevel.value === 4) {
		organization4Show.value = true;
		organization3.value = userInfo.deptId;
		getSubdivision('营业部');
	} else if (deptLevel.value === 5) {
		organization5Show.value = true;
		organization4.value = userInfo.deptId;
		getSubdivision('营业所');
	}
};
const getSubdivision = async (name: any) => {
	const params = {
		id: listQuery.value.deptId,
	};
	const data = await configControllerGetSubdivision(params);
	if (name === '营销中心') {
		organization1Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '战区') {
		organization2Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '大区') {
		organization3Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业部') {
		organization4Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业所') {
		organization5Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	}
};
const organization1Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization2Show.value = true;
		getSubdivision('战区');

		organization1Name.value = organization1Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		organization2Show.value = false;
		organization1Name.value = '';
	}
	organization2.value = '';
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization2Name.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization3Show.value = false;
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization2Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		deptLevel.value = 3;
		organization3Show.value = true;
		getSubdivision('大区');
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		deptLevel.value = 2;
		listQuery.value.deptId = organization1.value;
		organization3Show.value = false;
		organization2Name.value = '';
	}
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization3Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		deptLevel.value = 4;
		organization4Show.value = true;
		getSubdivision('营业部');
		organization3Name.value = organization3Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		deptLevel.value = 3;
		listQuery.value.deptId = organization2.value;
		organization4Show.value = false;
		organization3Name.value = '';
	}
	organization4.value = '';
	organization5.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization5Show.value = false;
};
const organization4Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		deptLevel.value = 5;
		organization5Show.value = true;
		getSubdivision('营业所');
		organization4Name.value = organization4Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		deptLevel.value = 4;
		listQuery.value.deptId = organization3.value;
		organization5Show.value = false;
		organization4Name.value = '';
	}
	organization5.value = '';
	organization5Name.value = '';
};
const organization5Change = async (e: any) => {
	if (e) {
		deptLevel.value = 6;
		listQuery.value.deptId = e;
		organization5Name.value = organization5Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		deptLevel.value = 5;
		listQuery.value.deptId = organization4.value;
		organization5Name.value = '';
	}
};
const clickResetButton = () => {
	deptId = userInfo.deptId;
	listQuery.value.deptId = userInfo.deptId;
	listQuery.value.date = dayjs().date() === 1 ? dayjs().add(-1, 'month').format('YYYY-MM') : dayjs().format('YYYY-MM');
	dateValue.value = dayjs().date() === 1 ? dayjs().add(-1, 'month').format('YYYY-MM') : dayjs().format('YYYY-MM');
	deptLevel.value = userInfo.deptLevel;
	getinfo();
	getMovingPinTrend();
	getMovingPinSummary();

	if (deptLevel.value === 1) {
		organization1.value = '';
		organization2.value = '';
		organization3.value = '';
		organization4.value = '';
		organization5.value = '';
		organization1Name.value = '';
		organization2Name.value = '';
		organization3Name.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization1Show.value = true;
		organization2Show.value = false;
		organization3Show.value = false;
		organization4Show.value = false;
		organization5Show.value = false;
	} else if (deptLevel.value === 2) {
		organization1.value = userInfo.deptId;
		organization2.value = '';
		organization3.value = '';
		organization4.value = '';
		organization5.value = '';
		organization2Name.value = '';
		organization3Name.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization1Show.value = false;
		organization2Show.value = true;
		organization3Show.value = false;
		organization4Show.value = false;
		organization5Show.value = false;
	} else if (deptLevel.value === 3) {
		organization2.value = userInfo.deptId;
		organization3.value = '';
		organization4.value = '';
		organization5.value = '';
		organization3Name.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization1Show.value = false;
		organization2Show.value = false;
		organization3Show.value = true;
		organization4Show.value = false;
		organization5Show.value = false;
	} else if (deptLevel.value === 4) {
		organization3.value = userInfo.deptId;
		organization4.value = '';
		organization5.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization1Show.value = false;
		organization2Show.value = false;
		organization3Show.value = false;
		organization4Show.value = true;
		organization5Show.value = false;
	} else if (deptLevel.value === 5) {
		organization4.value = userInfo.deptId;
		organization5.value = '';
		organization5Name.value = '';
		organization1Show.value = false;
		organization2Show.value = false;
		organization3Show.value = false;
		organization4Show.value = false;
		organization5Show.value = true;
	}
};
const getMovingPinTrend = async () => {
	loadingChart.value = true;
	const params = {
		deptId: listQuery.value.deptId,
		date: listQuery.value.date,
	};
	powerChart = {
		key: utils.uuidv4(),
		date: [],
		desc: '',
		count: '',
		data: [],
	};
	let powerData = [];
	let sumDoorCountData = [];
	let avgDoorCountData = [];
	let avgDoorCountIceRoadRatioData = [];
	let iceRoadRatioData = [];
	let iceRoadRatioCenterChartData = [];
	let skuData = [];
	let date = [];

	const data = await movingPinTrend(params);
	const trendList = data.data.data.trend.reverse();
	const countryObg = !data.data.data.country ? {} : data.data.data.country;
	const nationwide = !data.data.data.nationwide ? {} : data.data.data.nationwide;
	for (var i = 0; i < trendList.length; i++) {
		powerData.push(trendList[i].powerOn);
		avgDoorCountData.push(trendList[i].avgDoorCount);
		avgDoorCountIceRoadRatioData.push(trendList[i].avgDoorCountIceRoadRatio);
		iceRoadRatioData.push(trendList[i].iceRoadRatio);
		iceRoadRatioCenterChartData.push(trendList[i].iceRoadRatioCenter);
		skuData.push(trendList[i].sku);
		date.push(trendList[i].date);
	}
	powerChart = {
		key: 'purity-chart-' + utils.uuidv4(),
		count: countryObg.monthlyActivityProp == undefined ? '' : countryObg.monthlyActivityProp + '%',
		data: powerData,
		date: date,
		desc: nationwide.monthlyActivityProp == undefined ? '' : '全国开机率：' + nationwide.monthlyActivityProp + '%',
	};
	sumDoorCountChart = {
		key: 'sumDoorCountChart-' + utils.uuidv4(),
		count: countryObg.avgMonthlyDoorCount == undefined ? '' : countryObg.avgMonthlyDoorCount.toLocaleString() + '瓶',
		data: avgDoorCountData,
		date: date,
		desc: nationwide.avgMonthlyDoorCount == undefined ? '' : '全国日台均销量：' + nationwide.avgMonthlyDoorCount.toLocaleString() + '瓶',
	};
	sumDoorCountIceRoadRatioChart = {
		key: 'sumDoorCountIceRoadRatioChart-' + utils.uuidv4(),
		count: countryObg.avgMonthlyDoorCountIceRoadRatio == undefined ? '' : countryObg.avgMonthlyDoorCountIceRoadRatio.toLocaleString() + '瓶',
		data: avgDoorCountIceRoadRatioData,
		date: date,
		desc:
			nationwide.avgMonthlyDoorCountIceRoadRatio == undefined
				? ''
				: '全国本品日台均销量：' + nationwide.avgMonthlyDoorCountIceRoadRatio.toLocaleString() + '瓶',
	};
	iceRoadRatioChart = {
		key: 'iceRoadRatioChart-' + utils.uuidv4(),
		count: countryObg.iceRoadRatio == undefined ? '' : countryObg.iceRoadRatio.toLocaleString() + '%',
		data: iceRoadRatioData,
		date: date,
		desc: nationwide.iceRoadRatio == undefined ? '' : '全国纯度：' + nationwide.iceRoadRatio.toLocaleString() + '%',
	};
	iceRoadRatioCenterChart = {
		key: 'iceRoadRatioCenter-' + utils.uuidv4(),
		count: countryObg.iceRoadRatioCenter == undefined ? '' : countryObg.iceRoadRatioCenter.toLocaleString() + '%',
		data: iceRoadRatioCenterChartData,
		date: date,
		desc: nationwide.iceRoadRatioCenter == undefined ? '' : '全国C位纯度：' + nationwide.iceRoadRatioCenter.toLocaleString() + '%',
	};
	skuChart = {
		key: 'skuChart-' + utils.uuidv4(),
		count: countryObg.sku == undefined ? '' : countryObg.sku.toLocaleString(),
		data: skuData,
		date: date,
		desc: nationwide.sku == undefined ? '' : '全国条码数：' + nationwide.sku.toLocaleString(),
	};

	powerChartShow.value = true;
	sumDoorCountIceRoadRatioChartShow.value = true;
	iceRoadRatioChartShow.value = true;
	skuChartShow.value = true;
	loadingChart.value = false;
};
const getMovingPinSummary = async () => {
	console.log('ddddd', listQuery.value);
	loading.value = true;
	const params = {
		// deptId:  listQuery.value.deptId,
		date: listQuery.value.date,
		pageNum: listQuery.value.pageNum,
		pageSize: listQuery.value.pageSize,
		hierarchy: listQuery.value.hierarchy,
	};
	const data = await movingPinSummaryV2(params);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};
const clickSearch = () => {
	listQuery.value.date = dateValue.value;
	listQuery.value.pageNum = 1;

	getMovingPinTrend();
	getMovingPinSummary();
};

const tableHeaderClassName = ({ row, rowIndex, column }) => {
	if ([].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name0';
	} else if (['基础信息'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name1';
	} else if (['开机管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name2';
	} else if (['销量管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name3';
	} else if (['sku管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name4';
	} else if (['纯度管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name5';
	} else if ([''].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-dongxiao-class-name6';
	} else if (rowIndex === 1) {
		return 'table-header-dongxiao-class-rowIndex1';
	}
};
const handleClose = () => {
	emit('deleteVisible');
};
// 汇总统计
const changeHierarchy = (val: any) => {
	// console.log('ddddddd', val)
	hierarchy.value = val;
	listQuery.value.hierarchy = val;
	query.value.hierarchy = val;
	hierarchyName.value = hierarchyOptions.value.filter((item: any) => item.value === val)[0].label;
	if (val == 1) {
		fenquTableShow.value = false;
		yingyebuTableShow.value = false;
		yingyesuoTableShow.value = false;
		yedaiTableShow.value = false;
	} else if (val == 2) {
		fenquTableShow.value = true;
		yingyebuTableShow.value = false;
		yingyesuoTableShow.value = false;
		yedaiTableShow.value = false;
	} else if (val == 3) {
		fenquTableShow.value = true;
		yingyebuTableShow.value = true;
		yingyesuoTableShow.value = false;
		yedaiTableShow.value = false;
	} else if (val == 4) {
		fenquTableShow.value = true;
		yingyebuTableShow.value = true;
		yingyesuoTableShow.value = true;
		yedaiTableShow.value = false;
	} else if (val == 5) {
		fenquTableShow.value = true;
		yingyebuTableShow.value = true;
		yingyesuoTableShow.value = true;
		yedaiTableShow.value = true;
	}
	getMovingPinSummary();
};
onMounted(() => {
	let deptLevel = userInfo.deptLevel;
	let level =
		deptLevel == 1 || deptLevel == 2 || deptLevel == 3 ? 1 : deptLevel == 4 ? 2 : deptLevel == 5 ? 3 : deptLevel == 6 ? 4 : deptLevel == 7 ? 5 : '';
	console.log('level', level);
	hierarchyName.value = hierarchyOptions.value.filter((item: any) => item.value === level)[0].label;
	getinfo();
	getMovingPinTrend();

	changeHierarchy(level);
	// getMovingPinSummary()
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getMovingPinSummary();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getMovingPinSummary();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getMovingPinSummary();
};

const clickExport = () => {
	// query.value.deptId = listQuery.value.deptId
	query.value.date = listQuery.value.date;
	query.value.hierarchy = listQuery.value.hierarchy;
	showExport.value = true;
};

const exportModalName = () => {
	let name = '';
	name += dayjs(dateValue.value).format('YYYY年MM月') + hierarchyName.value + '产出数据列表.xls';
	return name;
};
const exchange = (val: string) => {
	if (val === '日台均销量') {
		sumDoorCountIceRoadRatioChartShow.value = false;
	} else if (val === '本品日台均销量') {
		sumDoorCountIceRoadRatioChartShow.value = true;
	} else if (val === '纯度') {
		iceRoadRatioChartShow.value = false;
	} else if (val === 'C位纯度') {
		iceRoadRatioChartShow.value = true;
	}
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
.input-width {
	width: 200px;
}
.echars-box {
	padding: 15px;
	.icon-box {
		padding: 10px;
		text-align: center;
		border: 2px solid #fff;
		border-radius: 10px;
		// box-shadow: 0 8px 8px rgb(0 0 0 / 4%);
		cursor: pointer;
		transition: 0.2s;
		i {
			font-size: 24px;
		}
		.title {
			margin-top: 5px;
			font-size: 14px;
		}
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
	.shaixuan-card-box {
		width: 100%;
		text-align: left;
	}
}
</style>
<style>
.table-header-dongxiao-class-rowIndex1 {
	background: #F2E7DB !important;
}
.table-header-dongxiao-class-name0 {
	background: #ECF6FE !important;
}
.table-header-dongxiao-class-name1 {
	background: #eaf6ff !important;
}
.table-header-dongxiao-class-name2 {
	background: #f7dddd !important;
}
.table-header-dongxiao-class-name3 {
	background: #fcecd6 !important;
}
.table-header-dongxiao-class-name4 {
	background: #e9f2f5 !important;
}
.table-header-dongxiao-class-name5 {
	background: #e2efda !important;
}
.table-header-dongxiao-class-name6 {
	background: #eaeaea !important;
}
.table-header-dongxiao-class-name7 {
	background: #f7fffe !important;
}
.success-row {
	background: #fff7f7 !important;
}
</style>
