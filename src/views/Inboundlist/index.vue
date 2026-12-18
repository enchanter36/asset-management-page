<template>
	<div>
		<div class="flex justify-between page-header">
			<div class="title">入库单</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="showExport = true">导出</el-button>
			</div>
		</div>
		<el-drawer z-index="10" v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
			<div class="drawer-body">
				<el-form class="form-box" label-position="top" label-width="auto">
					<el-form-item label="战区">
						<el-select
							@change="
								() => {
									if (listQuery.regionIds?.length !== 0) {
										fetchArea();
									} else {
										area = [];
										dept = [];
									}
								}
							"
							collapse-tags
							:max-collapse-tags="1"
							clearable
							multiple
							filterable
							v-model="listQuery.regionIds"
							class="w100"
							placeholder="战区"
						>
							<el-option v-for="item in region" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item label="大区">
						<el-select
							collapse-tags
							@change="
								() => {
									if (listQuery.partitionIds?.length !== 0) {
										fetchDept();
									} else {
										dept = [];
									}
								}
							"
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.partitionIds"
							clearable
							class="w100"
							placeholder="大区"
						>
							<el-option v-for="item in area" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item label="营业部">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.departmentIds"
							clearable
							class="w100"
							placeholder="营业部"
						>
							<el-option v-for="item in dept" :key="item.id" :label="item.deptName" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item label="设备属性">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.deviceTypes"
							clearable
							class="w100"
							placeholder="设备属性"
						>
							<el-option label="次新机" :value="1" />
							<el-option label="全新机" :value="0" />
						</el-select>
					</el-form-item>
					<el-form-item label="外观检查">
						<el-select filterable v-model="listQuery.appearanceInspectId" clearable class="w100" placeholder="外观检查">
							<el-option v-for="item of appearanceInspects" :key="item.id" :label="item.name" :value="item.id" />
						</el-select>
					</el-form-item>
					<el-form-item label="品牌">
						<el-select collapse-tags :max-collapse-tags="1" multiple filterable v-model="listQuery.brands" clearable class="w100" placeholder="品牌">
							<el-option v-for="item in brandAndSpec" :key="item.brand" :label="item.brand" :value="item.brand" />
						</el-select>
					</el-form-item>
					<el-form-item label="设备规格">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.devSpecifications"
							clearable
							class="w100"
							placeholder="设备规格"
						>
							<el-option v-for="item in spec" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="厂商">
						<el-select
							collapse-tags
							:max-collapse-tags="2"
							multiple
							filterable
							v-model="listQuery.manufacturers"
							clearable
							class="w100"
							placeholder="厂商"
						>
							<el-option v-for="item in factories" :key="item" :label="item" :value="item" />
						</el-select>
					</el-form-item>
					<el-form-item label="营业部E站编号">
						<el-select-v2
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.virtuallyCodes"
							clearable
							class="w100"
							:options="shopInfo?.virtuallyCodes"
							placeholder="营业部E站编号"
						>
						</el-select-v2>
					</el-form-item>
					<el-form-item label="营业部E站名称">
						<el-select-v2
							collapse-tags
							:max-collapse-tags="1"
							multiple
							:options="shopInfo?.virtuallyNames"
							filterable
							v-model="listQuery.virtuallyNames"
							clearable
							class="w100"
							placeholder="营业部E站名称"
						>
						</el-select-v2>
					</el-form-item>
					<el-form-item label="E站类型">
						<el-select
							collapse-tags
							:max-collapse-tags="2"
							multiple
							filterable
							v-model="listQuery.warehouseTypes"
							clearable
							class="w100"
							placeholder="E站类型"
						>
							<el-option v-for="item in shopInfo?.types" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="E站归属">
						<el-select
							collapse-tags
							:max-collapse-tags="2"
							multiple
							filterable
							v-model="listQuery.belongTos"
							clearable
							class="w100"
							placeholder="E站归属"
						>
							<el-option v-for="item in shopInfo?.belongTos" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="服务商名称">
						<el-select-v2
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.facilitators"
							clearable
							:options="shopInfo?.facilitators"
							class="w100"
							placeholder="服务商名称"
						>
						</el-select-v2>
					</el-form-item>
					<el-form-item label="工单类型">
						<el-select
							collapse-tags
							:max-collapse-tags="1"
							multiple
							filterable
							v-model="listQuery.orderTypes"
							clearable
							class="w100"
							placeholder="工单类型"
						>
							<el-option label="采购订单" :value="0" />
							<el-option label="调拨" :value="1" />
							<el-option label="退机" :value="2" />
							<el-option label="装机" :value="3" />
							<el-option label="重新入库" :value="5" />
						</el-select>
					</el-form-item>
					<el-form-item label="入库时间">
						<el-date-picker
							v-model="listQuery.timeRange"
							value-format="YYYY-MM-DD"
							type="daterange"
							:disabled-date="disableCurrent"
							range-separator="至"
							start-placeholder="开始时间"
							end-placeholder="结束时间"
						/>
					</el-form-item>
					<el-form-item label="入库单号">
						<el-input :suffix-icon="Search" v-model="listQuery.orderNo" class="w100" placeholder="入库单号" />
					</el-form-item>
					<el-form-item label="设备条码">
						<el-input :suffix-icon="Search" v-model="listQuery.assetCode" class="w100" placeholder="设备条码" />
					</el-form-item>
					<el-form-item label="关联工单号">
						<el-input :suffix-icon="Search" v-model="listQuery.relevanceOrderNo" class="w100" placeholder="关联工单号" />
					</el-form-item>
					<el-form-item label="仓管">
						<el-input :suffix-icon="Search" v-model="listQuery.warehouseManagerName" class="w100" placeholder="仓管" />
					</el-form-item>
					<el-form-item label="仓管电话">
						<el-input :suffix-icon="Search" v-model="listQuery.warehouseManagerPhone" class="w100" placeholder="仓管电话" />
					</el-form-item>
          <el-form-item label="E站主账号">
            <el-select-v2
                filterable
                v-model="listQuery.wmId"
                clearable
                class="w100"
                :options="options"
                :remote-method="getOptions"
                :loading="v2loading"
                placeholder="请输入电话或姓名"
                remote
            >
            </el-select-v2>
          </el-form-item>
				</el-form>
				<div class="drawer-footer">
					<el-button type="primary" @click="search">查询</el-button>
					<el-button type="info" @click="reset">重置</el-button>
				</div>
			</div>
		</el-drawer>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="tableData"
				v-loading="loading"
				style="width: 100%"
				max-height="73vh"
			>
				<el-table-column show-overflow-tooltip fixed prop="orderNo" label="入库单号" width="210" align="center">
					<template #default="scope">
						<span style="color: blue" class="underline">
							{{ scope.row.orderNo }}
						</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="assetCode" label="设备条码" min-width="170" align="center" />
				<el-table-column show-overflow-tooltip prop="areaDeptName" label="战区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="partitionDeptName" label="大区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="deviceAttribute" label="设备属性" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center" />
				<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" min-width="80" align="center" />
				<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" min-width="170" align="center" />
				<el-table-column show-overflow-tooltip prop="virtuallyName" label="营业部E站名称" min-width="170" align="center" />
				<el-table-column show-overflow-tooltip prop="warehouseType" label="E站类型" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="belongTo" label="E站归属" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="serviceProviderName" label="服务商名称" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="warehouseAddress" label="仓库地址" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="warehouseManager" label="仓管" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseManager == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.warehouseManager }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseManagerPhone" label="仓管电话" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseManagerPhone == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.warehouseManagerPhone }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="stockInTime" label="入库时间" min-width="210" align="center" />
				<el-table-column show-overflow-tooltip prop="type" label="工单类型" min-width="150" align="center" />
				<el-table-column show-overflow-tooltip prop="compressorDefect" label="压缩机缺损" min-width="150" align="center">
					<template #default="scope">
						<div class="text-blue-500 cursor-pointer" @click="showVideoModal(scope.row.compressorDefect)">{{ scope.row.compressorDefect }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="glassDoorDefect" label="玻璃门缺损" min-width="150" align="center">
					<template #default="scope">
						<div class="text-blue-500 cursor-pointer" @click="showVideoModal(scope.row.glassDoorDefect)">{{ scope.row.glassDoorDefect }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="powerLineDefect" label="电源线缺损" min-width="150" align="center">
					<template #default="scope">
						<div class="text-blue-500 cursor-pointer" @click="showVideoModal(scope.row.powerLineDefect)">{{ scope.row.powerLineDefect }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="frontPanelDefect" label="前挡板缺损" min-width="150" align="center">
					<template #default="scope">
						<div class="text-blue-500 cursor-pointer" @click="showVideoModal(scope.row.frontPanelDefect)">{{ scope.row.frontPanelDefect }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="layerFrameDefect" label="层架缺损" min-width="150" align="center">
					<template #default="scope">
						<div class="text-blue-500 cursor-pointer" @click="showVideoModal(scope.row.layerFrameDefect)">{{ scope.row.layerFrameDefect }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="stickerScratch" label="贴纸大面积刮花" min-width="160" align="center">
					<template #default="scope">
						<div class="text-blue-500 cursor-pointer" @click="showVideoModal(scope.row.stickerScratch)">{{ scope.row.stickerScratch }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="cameraDefect" label="摄像头缺损" min-width="150" align="center">
					<template #default="scope">
						<div class="text-blue-500 cursor-pointer" @click="showVideoModal(scope.row.cameraDefect)">{{ scope.row.cameraDefect }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="footBoltDefect" label="地脚螺栓缺损" min-width="150" align="center">
					<template #default="scope">
						<div class="text-blue-500 cursor-pointer" @click="showVideoModal(scope.row.footBoltDefect)">{{ scope.row.footBoltDefect }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="relatedWorkOrderNo" label="关联工单号" min-width="210" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.relatedWorkOrderNo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.relatedWorkOrderNo }}
					</template>
				</el-table-column>
				<!-- <el-table-column
				show-overflow-tooltip prop="type" label="工单类型" min-width="100" align="center" />
				<el-table-column
				show-overflow-tooltip prop="status" label="工单状态" min-width="100" align="center" />
				<el-table-column
				show-overflow-tooltip prop="inType" label="入库类型" min-width="100" align="center" /> -->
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
					<button type="button" class="btn-prev" @click="handleCurrentChange(1)">
						<span>首页</span>
					</button>
				</el-pagination>
			</div>
		</PageMain>
		<el-dialog v-model="showVideo" title="视频预览" width="500">
			<video :src="videoUrl" v-if="showVideo" controls class="w-full h-400px" ></video>
		</el-dialog>
		<!-- 导出 -->
		<ExportModal
			v-if="showExport"
			name="AMS入库单.xls"
			:query="listQuery"
			:exportFuc="InboundlistExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts" name="入库单">
import { Inboundlist, InboundlistExport, changshang, pinpai, fetchCascader, fetchEshopInfoApi, fetchInspectListApi } from '/@/api/cgsq';
import { Search } from '@element-plus/icons-vue';
import {getWarehouseAdminList} from "/@/api/WareHouse";

const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 7 * 24 * 60 * 60 * 1000;
};

class Initialization {
	pageNum?: string | number = 1;
	pageSize?: string | number = 20;
	regionIds?: string[] | number[] = [];
	partitionIds?: string[] | number[] = [];
	departmentIds?: string[] | number[] = [];
	deviceTypes?: string[] | number[] = [];
	brands?: string[] | number[] = [];
	devSpecifications?: string[] | number[] = [];
	manufacturers?: string[] | number[] = [];
	virtuallyCodes?: string[] | number[] = [];
	virtuallyNames?: string[] | number[] = [];
	warehouseTypes?: string[] | number[] = [];
	belongTos?: string[] | number[] = [];
	facilitators?: string[] | number[] = [];
	orderTypes?: string[] | number[] = [];
	beginDate?: string | number = '';
	endDate?: string | number = '';
	timeRange?: string[] = [];
	orderNo?: string | number = '';
	assetCode?: string | number = '';
	relevanceOrderNo?: string | number = '';
	warehouseManagerName?: string | number = '';
	warehouseManagerPhone?: string | number = '';
	appearanceInspectId?: string | number = '';
  wmId: string | null = '';
}

const listQuery = ref(new Initialization());
const drawerShow = ref(false);
const loading = ref(false);
const route = useRoute();
const tableData = ref([]);
const region = ref<any>([]);
const total = ref<number>(0);
const area = ref<any>([]);
const dept = ref<any>([]);
const brandAndSpec = ref<any>([]);
const factories = ref<any>([]);
const appearanceInspects = ref<any>([]);
const shopInfo = ref<any>({});
const showVideo = ref<boolean>(false);
const videoUrl = ref<string>('');

const fetchBrandAndSpec = async () => {
	const { data } = await pinpai();
	brandAndSpec.value = data;
};
fetchBrandAndSpec();

const fetchInspectList = async () => {
	const { data } = await fetchInspectListApi();
	appearanceInspects.value = data;
};
fetchInspectList();

const showVideoModal = (url) => {
	showVideo.value = true;
	videoUrl.value = url;
};

const fetchEshopInfo = async () => {
	const { data } = await fetchEshopInfoApi();
	const outputObject = {};
	for (const key in data) {
		if (data.hasOwnProperty(key)) {
			outputObject[key] = data[key].map((item: any) => ({ label: item, value: item }));
		}
	}
	shopInfo.value = outputObject;
	console.log(shopInfo.value);
};
fetchEshopInfo();

const fetchRegion = async () => {
	const { data } = await fetchCascader([2]);
	region.value = data;
};
fetchRegion();

const fetchFactories = async () => {
	const { data } = await changshang();
	factories.value = data;
};
fetchFactories();

const fetchArea = async () => {
	const { data } = await fetchCascader(listQuery.value.regionIds);
	area.value = data;
};

const fetchDept = async () => {
	const { data } = await fetchCascader(listQuery.value.partitionIds);
	dept.value = data;
};

const spec = computed(() => {
	return [
		...new Set(
			brandAndSpec.value
				.filter((item: { brand: any }) => listQuery.value.brands!.includes(item.brand))
				.flatMap((item: { specifications: any }) => item.specifications)
		),
	];
});

const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	fetchList();
};

const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	fetchList();
};

// 查询
const search = () => {
	listQuery.value.pageNum = 1;
	fetchList();
};

// 重置
const reset = () => {
	Object.assign(listQuery.value, new Initialization());
	fetchList();
};

const showExport = ref<boolean>(false);

//   查询入库单列表
const fetchList = async () => {
	loading.value = true;
	if (listQuery.value.timeRange?.length !== 0) {
		listQuery.value.beginDate = listQuery.value.timeRange![0];
		listQuery.value.endDate = listQuery.value.timeRange![1];
	}
	const data = await Inboundlist(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
	drawerShow.value = false;
};

watch(
	() => route,
	() => {
		if (route.query.orderNo) {
			listQuery.value.orderNo = route.query.orderNo as string;
		}
	},
	{
		immediate: true,
	}
);

const badges = computed(() => {
	let nonEmptyCount = 0;
	for (const key in listQuery.value) {
		if (listQuery.value.hasOwnProperty(key)) {
			const value = listQuery.value[key];
			if (
				value !== null &&
				value !== undefined &&
				(Array.isArray(value) ? value.length > 0 : value !== '') &&
				key !== 'pageNum' &&
				key !== 'pageSize'
			) {
				nonEmptyCount++;
			}
		}
	}
	return nonEmptyCount;
});

fetchList();
const options=ref([])
const localOptions=ref([])
const v2loading=ref(false)
onMounted(()=>{
  getOptions(listQuery.value.wmId)
})
const getOptions=(searchKey:string|null)=>{
  console.log(23)
  v2loading.value = true
  getWarehouseAdminList(searchKey).then(res=>{
    if(res.success){
      options.value=res.data.map(i=>{
        return {label:i.name,value:i.id}
      })
      localOptions.value=[...options.value]
    }
    v2loading.value = false
  })
}
</script>

<style lang="scss" scoped>
:deep(.el-drawer.rtl) {
	height: calc(100% - 120px) !important;
	top: 120px !important;
}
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
.page-centent {
	text-align: center;
	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
}

.pagination-container {
	display: inline-block;
	margin-top: 20px;
}
:deep(.daochu) {
	background-color: #c81415;
	border: 1px solid #c81415;
}
</style>
