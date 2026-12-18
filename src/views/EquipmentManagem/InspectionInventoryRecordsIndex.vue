<template>
	<div>
		<div class="flex align-content page-header ">
			<div class="title">巡访盘点记录</div>
           
		</div>
        <PageMain>
            <el-row>
                <el-col :span="20">
                    <el-input v-model="assetCode" :placeholder="'请输入设备编号'" class="input-with-select" clearable>
                        <template #prepend>
                            <el-select v-model="selectType" placeholder="搜索类型" class="prepend-select">
                                <el-option label="设备编号" value="1" />
                            </el-select>
                        </template>
                        <template #append>
                            <el-button class="input-search" :icon="Search" @click="clickSearch()" />
                        </template>
                    </el-input>
                </el-col>
                <el-col :span="4" align="right">
                    <div>
                        <el-badge :value="badges" :offset="[-8, 5]">
                            <el-button class="m-1" @click="drawerShow = true">筛选</el-button>
                        </el-badge>
                        <el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
                    </div>
                </el-col>
            </el-row>
        </PageMain>
			
        <el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
            <div class="drawer-body">
                <el-form class="form-box" label-position="top" label-width="auto">
                    <el-form-item>
                        <el-cascader :options="options" :props="props" :show-all-levels="false"  v-model="orgId" filterable clearable ref="orgIdCascaderRef" @change="cascaderHandleChange" placeholder="请选择组织"/>
                    </el-form-item>
                    <el-form-item>
                        <el-select v-model="listQuery.typeList" clearable placeholder="请选择巡访/盘点方式" filterable multiple collapse-tags>
                            <el-option v-for="item in typeListOptions" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-select v-model="listQuery.positionResult" clearable placeholder="请选择位置结果">
                            <el-option v-for="item in positionResultOptions" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-select v-model="listQuery.positionReasonList" clearable placeholder="请选择巡访/盘点异常原因" filterable multiple collapse-tags>
                            <el-option v-for="item in positionReasonListOptions" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-select v-model="listQuery.devPosStatus" clearable placeholder="请选择设备状态" >
                            <el-option v-for="item in devPosStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-select v-model="listQuery.displayResult" clearable placeholder="请选择陈列结果" >
                            <el-option v-for="item in displayResultOptions" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item >
                        <el-input v-model="listQuery.shopOrVirtuallyCode" :suffix-icon="Search" class="w100" placeholder="请输入门店/E站编码" />
                    </el-form-item>
                   
                    <el-form-item>
                        <el-date-picker
                            v-model="createDate"
                            value-format="YYYY-MM-DD"
                            type="daterange"
                            :disabled-date="disableCurrent"
                            range-separator="至"
                            start-placeholder="开始时间"
                            end-placeholder="结束时间"
                        />
                    </el-form-item>
                </el-form>
                <div class="drawer-footer">
                    <el-button type="primary" @click="clickSearch()">查询</el-button>
                    <el-button type="info" @click="clickResetButton()">重置</el-button>
                </div>
            </div>
        </el-drawer>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				style="width: 100%"
				:header-cell-class-name="tableHeaderClassName"
				max-height="72vh"
			>
				<el-table-column show-overflow-tooltip  fixed type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip fixed  prop="assetCode" label="设备编号" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />
                        {{ scope.row.assetCode }}
						
					</template>
				</el-table-column>
			
				<el-table-column show-overflow-tooltip  prop="brand" label="品牌" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.brand }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip  prop="specification" label="规格型号" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.specification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.specification }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip  prop="manufacturerName" label="厂商" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.manufacturerName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.manufacturerName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip  prop="devType" label="冰箱类型" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devType }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.regionName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				
				<el-table-column show-overflow-tooltip  prop="departmentName" label="营业部" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip  prop="officeName" label="营业所" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />
						<span v-else > {{ scope.row.officeName }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="typeName" label="巡访/盘点方式" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.typeName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.typeName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="positionResultName" label="位置结果" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.positionResultName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.positionResultName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="positionReasonName" label="巡访/盘点异常原因" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.positionReasonName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.positionReasonName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="devPosStatusName" label="设备状态" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devPosStatusName == undefined" style="width: 20%; margin-left: 40%" />
						<span > {{ scope.row.devPosStatusName }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="shopOrVirtuallyCode" label="门店/E站编码" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.shopOrVirtuallyCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.shopOrVirtuallyCode }}
					</template>
				</el-table-column>
				
				<el-table-column show-overflow-tooltip prop="shopOrVirtuallyName" label="门店/E站名称" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.shopOrVirtuallyName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.shopOrVirtuallyName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="shopOrVirtuallyAddress" label="门店/E站位置" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.shopOrVirtuallyAddress == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.shopOrVirtuallyAddress }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="shopOrVirtuallyLonLat" label="门店/E站经纬度" min-width="360" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.shopOrVirtuallyLonLat == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.shopOrVirtuallyLonLat }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="stocktakingAddress" label="巡访/盘点位置" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.stocktakingAddress == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.stocktakingAddress }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="stocktakingLonLat" label="巡访/盘点经纬度" min-width="360" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.stocktakingLonLat == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.stocktakingLonLat }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="displayResultName" label="陈列结果" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.displayResultName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.displayResultName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="displayReason" label="陈列异常说明" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.displayReason == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.displayReason }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="displayPurity" label="纯度标准(%)" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.displayPurity == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.displayPurity }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="picPurity" label="陈列照片纯度(%)" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.picPurity == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.picPurity }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="pic" label="陈列照片" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.pic == undefined" style="width: 20%; margin-left: 40%" />
						<span class="el-link-style" @click="clickPreviewUrl(scope.row.pic)">{{ scope.row.pic }}</span>
						<!-- {{ scope.row.pic }} -->
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="createUserName" label="巡访/盘点人" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createUserName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createUserName }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="createAt" label="巡访/盘点时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.createAt }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip prop="wayName" label="巡访/盘点入口" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.wayName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.wayName }}
					</template>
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
		
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="listQuery"
			:exportFuc="deviceStocktakingExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog
			v-model="dialogVisible"
			title="预览"
			width="400"
			:before-close="handleClose"
		>
			<el-carousel trigger="click" height="580px" :autoplay="false">
				<el-carousel-item v-for="(item,index) in imglist" :key="index">
					<!-- <h3 class="small justify-center" text="2xl">{{ item }}</h3> -->
					<el-image  :src="item" :fit="'scale-down'" />
				</el-carousel-item>
			</el-carousel>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="巡访盘点记录">
import {
	configControllerGetDeptTree
} from '../../api/common'
import { deviceStocktakingFetchPageList, deviceStocktakingExport } from '../../api/EquipmentManagem'
import { depositManagementCostCenterList } from '/@/api/cgsq';
import { dayjs, ElMessage, ElMessageBox, CascaderProps } from 'element-plus';
import { ref, onMounted, computed } from 'vue';
import { Session, Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
import utils from '/@/utils/index';
const orgIdCascaderRef = ref()
const selectType = ref('1')
interface options {
	value: number | string | null;
	label: number | string | null;
	level?: number | string | null;
}
const badges = computed(() => {
	let count = 0;
	if(orgId.value.length > 0) count++;
    if(listQuery.value.typeList.length > 0) count++;
    if(listQuery.value.positionResult) count++;
    if(listQuery.value.positionReasonList.length > 0) count++;
	if(listQuery.value.shopOrVirtuallyCode) count++;
	if(listQuery.value.devPosStatus) count++;
	if(listQuery.value.displayResult) count++;
	if(createDate.value)  count++;
	return count ? count : '';
});
const drawerShow = ref(false);
const dialogVisible = ref(false)
const imglist = ref([])
const userInfo = Local.get('userInfo');
const loading = ref(false);
const createDate = ref([dayjs(new Date()).format('YYYY-MM-DD'), dayjs(new Date()).format('YYYY-MM-DD')])
const options = ref([]);
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos'
};
const orgId = ref<Array<number>>([]);


const assetCode = ref('');
const costCenterIdOptions =  ref<options[]>([]);
let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const dealerLevel = ref(null)

const typeListOptions = ref<options[]>([
    {
		label: '扫码',
		value: '1'
	},
    {
		label: '蓝牙',
		value: '2'
	},
	{
		label: '插电',
		value: '3'
	},
])
const positionResultOptions = ref<options[]>([
    {
		label: '正常',
		value: '0'
	},
    {
		label: '异常',
		value: '1'
	},
])
const positionReasonListOptions = ref<options[]>([
    {
		label: '网点通门店位置异常',
		value: '1'
	},
    {
		label: '门店换户未及时处理',
		value: '2'
	},
    {
		label: '定位飘移',
		value: '3'
	},
    {
		label: '位置偏移-非E站定位范围内盘点',
		value: '4'
	},
    {
		label: '设备在店-门店退机没走系统流程',
		value: '5'
	},
    {
		label: '设备在途-当前设备在途未入库',
		value: '6'
	},
    {
		label: '非当前E站冰箱-调拨没走系统流程',
		value: '7'
	},
])
const devPosStatusOptions = ref<options[]>([
    {
        label: '在库',
		value: '1'
    },
    {
        label: '在店',
		value: '2'
    }
])
const displayResultOptions = ref<options[]>([
	{
		label: '达标',
		value: '0'
	},
	{
		label: '未达标',
		value: '1'
	},
	{
		label: '空值',
		value: '2'
	},
]);


const showExport = ref<boolean>(false);
const tableData = ref([
	
]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	deptId: deptId,
	level: deptLevel,
    assetCode: assetCode.value,
    typeList: ['1', '2'],
    positionResult: '',
    positionReasonList: [],
    devPosStatus: '',
    displayResult: '',
	shopOrVirtuallyCode: '',


	createDateEnd: createDate.value[1],
	createDateStart: createDate.value[0],
	
	
});

const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() ||  time.getTime() < new Date('2024-12-31').getTime();
};




const getDealerImprestExtractFetchPageList = async () => {
	loading.value = true;
	const data = await deviceStocktakingFetchPageList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
    listQuery.value.assetCode = assetCode.value
	listQuery.value.createDateEnd = createDate.value ? createDate.value[1] : ''
	listQuery.value.createDateStart = createDate.value ? createDate.value[0] : ''

    getDealerImprestExtractFetchPageList();
	drawerShow.value = false;
};
const clickResetButton = () => {
    createDate.value = [dayjs(new Date()).format('YYYY-MM-DD'), dayjs(new Date()).format('YYYY-MM-DD')]
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
        assetCode: '',
		deptId:  userInfo.deptId,
		level: deptLevel,
        typeList: ['1', '2'],
        positionResult: '',
        positionReasonList: [],
        devPosStatus: '',
        displayResult: '',
		shopOrVirtuallyCode: '',


		createDateEnd: createDate.value[1],
		createDateStart: createDate.value[0],
	
	}
	orgId.value = []
	
	dealerLevel.value = null
    clickSearch();
};
const tableHeaderClassName = ({  }) => {};
const getDepositManagementCostCenterList = async ()=> {
	const data = await depositManagementCostCenterList()
	costCenterIdOptions.value = data.data.map((item:any) => {
		return {
			label: item.costCenterName,
			value: item.id
		}
	})
}
const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: ''
	}
	configControllerGetDeptTree(params).then((res) => {
		options.value = res.data;
	})
}
const cascaderHandleChange = (val:any) => {
	if(!val) {
		orgId.value = []
	}
	let obj = orgIdCascaderRef.value.getCheckedNodes()[0]
	if(obj) {
		listQuery.value.deptId = obj.data.id;
		listQuery.value.level = obj.data.level;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.level = deptLevel;
	}
}

onMounted(() => {
	getDealerImprestExtractFetchPageList();
	getDepositManagementCostCenterList()
	getConfigControllerGetDeptTree()
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getDealerImprestExtractFetchPageList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getDealerImprestExtractFetchPageList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getDealerImprestExtractFetchPageList();
};

const clickExport = () => {
	if(total.value > 10000) {
		ElMessageBox.confirm('最大导出数据量为10000条，请筛选后重试', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
		})
		.catch(() => {});
	} else  {
		showExport.value = true;
	}
};


const exportModalName = () => {
	let name = '';
	name += 'AMS冰箱巡访盘点记录.xls';
	return name;
};
const router = useRouter();
const handleClose =   () => {
	dialogVisible.value = false
	console.log('ss')
}
const clickPreviewUrl = (url:any) => {
	const list = url.split(',')
	imglist.value = list
	// if(list.length == 1) {
	// 	window.open(list[0])
	// } else if(list.length == 2) {
	// 	window.open(list[0])
	// 	window.open(list[1])
	// }  
	dialogVisible.value = true
	console.log('2411120008872', list[0])
	// window.open(url)
}




</script>
<style lang="scss" scoped>
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 180px) !important;
	top: 180px !important;
	right: 0;
}
:deep(.el-dialog__header.show-close) {
	border-bottom: 1px solid #dcdfe6;
}
:deep .el-tabs__item {
	font-size: 22px !important;
	font-weight: bold;
}
:deep(.el-timeline-item__dot) {
    position: absolute;
    left: -15px;
    height: 40px;
    width: 40px;
}
:deep(.el-timeline-item__dot .icon) {
    position: absolute;
	height: 15px;
    width: 15px;
    left: 26px;
    top: 28px;
}
.el-link-style {
	color: #0091ff !important;
	text-align: left !important;
	font-size: 18px;
}
:deep .el-timeline-item__wrapper {
	padding-left: 40px !important;
}

.timeline-item-succeed {
    :deep(.el-timeline-item__tail) {
        // background: #438e94;
        border-left: 2px solid rgba(190, 10, 10, 1) !important;
    }
    .img {
        width: 100%;
        border-radius: 50%;
        border: 2px solid rgba(190, 10, 10, 1);
    }
}
.timeline-item {
    :deep(.el-timeline-item__tail) {
        // background: #438e94;
        border-left: 2px solid #e8e8e8 !important;
    }
    .img {
        width: 100%;
        border-radius: 50%;
        border: none;
    }
}
.remark {
	margin-top: 10px;
	padding: 10px;
	height: 40px;
	background: rgba(255, 255, 255, 0.4);
	border-radius: 2px;
	border: 1px solid rgba(210, 210, 210, 0.4);
}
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
<style>
.table-header-dongxiao-class-rowIndex1 {
	background: #f9f9f9 !important;
}
.table-header-dongxiao-class-name0 {
	background: #eaf6ff !important;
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
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
