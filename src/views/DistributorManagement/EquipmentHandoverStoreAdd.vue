<template>
	<div>
		<PageMain class="page-centent header-box">
			<div class="title">新建设备交接</div>
			<div class="centent-box mb-20px">
				<div class="title-1 mb-20px">一、交接前经销商</div>
				<div class="card-box mb-20px">
					<el-row class="mb-10px">
						<el-col :span="8"
							><span class="h-color">经销商账号：</span><span>{{ FetchWarehouseData.dealerAccount || '--' }}</span></el-col
						>
						<el-col :span="8"
							><span class="h-color">经销商名称：</span><span>{{ FetchWarehouseData.ncDealerName || '--' }}</span></el-col
						>
						<el-col :span="8"
							><span class="h-color">组织：</span>
							<span>{{ FetchWarehouseData.dealerOfficeName || '--' }}</span>
							<span v-if="FetchWarehouseData.dealerDepartmentName">{{ '-' + FetchWarehouseData.dealerDepartmentName || '--' }}</span>
							<span v-if="FetchWarehouseData.dealerPartitionName">{{ '-' + FetchWarehouseData.dealerPartitionName || '--' }}</span>
							<span v-if="FetchWarehouseData.dealerRegionName">{{ '-' + FetchWarehouseData.dealerRegionName || '--' }}</span>
						</el-col
						>
					</el-row>
					<el-row class="mb-10px">
						<el-col :span="8"
							><span class="h-color">E站编号：</span>
							<el-select v-model="FetchWarehouseSelectBe" clearable placeholder="请选择E站仓库"  class="select-class"  :loading="loadingSelect" filterable  remote-show-suffix  remote  :remote-method="remoteMethodFetchWarehouseSelectBe" @change="changeFetchWarehouseSelectBe"  @visible-change="VisibleChangeFetchWarehouseSelectBe">
								<el-option v-for="item in FetchWarehouseListBeOption" :key="item.warehouseCode" :label="item.warehouseNameNew" :value="item.warehouseCode" />
							</el-select>
						</el-col>
						<el-col :span="8"
							><span class="h-color">E站名称：</span><span>{{ FetchWarehouseData.warehouseName || '--' }}</span></el-col
						>
						<el-col :span="8"
							><span class="h-color">E站类型：</span><span>{{ FetchWarehouseData.type || '--' }}</span></el-col
						>
					</el-row>
					<el-row class="mb-10px">
						<el-col :span="24"
							><span class="h-color">E站地址：</span><span>{{ FetchWarehouseData.address || '--' }}</span></el-col
						>
					</el-row>
					<el-row>
						<el-col :span="8"
							><span class="h-color">服务商：</span><span>{{ FetchWarehouseData.wmName || '--' }}</span></el-col
						>
						<el-col :span="8"
							><span class="h-color">服务商电话：</span><span>{{ FetchWarehouseData.wmMobile || '--' }}</span></el-col
						>
					</el-row>
				</div>
			</div>
			<div class="centent-box mb-20px">
				<div class="title-1 mb-20px">二、交接后经销商</div>
				<div class="card-box mb-20px">
					<el-row class="mb-10px">
						<el-col :span="8"
							><span class="h-color">经销商账号：</span><span>{{ FetchWarehouseDataAf.dealerAccount || '--' }}</span></el-col
						>
						<el-col :span="8"
							><span class="h-color">经销商名称：</span><span>{{ FetchWarehouseDataAf.ncDealerName || '--' }}</span></el-col
						>
						<el-col :span="8"
							><span class="h-color">组织：</span>
							<span v-if="FetchWarehouseDataAf.dealerOfficeName">{{ FetchWarehouseDataAf.dealerOfficeName +  '-' || '--' }}</span>
							<span v-if="FetchWarehouseDataAf.dealerDepartmentName">{{ FetchWarehouseDataAf.dealerDepartmentName +  '-'  || '--' }}</span>
							<span v-if="FetchWarehouseDataAf.dealerPartitionName">{{  FetchWarehouseDataAf.dealerPartitionName +  '-' || '--' }}</span>
							<span v-if="FetchWarehouseDataAf.dealerRegionName">{{  FetchWarehouseDataAf.dealerRegionName || '--' }}</span>
						</el-col
						>
					</el-row>
					<el-row class="mb-10px">
						<el-col :span="8"
							><span class="h-color">E站编号：</span>
							<el-select v-model="FetchWarehouseSelectAf" clearable placeholder="请选择E站仓库"  class="select-class" :loading="loadingSelect" filterable  remote-show-suffix  remote  :remote-method="remoteMethodFetchWarehouseSelectAf" @change="changeFetchWarehouseSelectAf"  @visible-change="VisibleChangeFetchWarehouseSelectAf">
								<el-option v-for="item in FetchWarehouseListAfOption" :key="item.warehouseCode" :label="item.warehouseNameNew" :value="item.warehouseCode" />
							</el-select>
						</el-col>
						<el-col :span="8"
							><span class="h-color">E站名称：</span><span>{{ FetchWarehouseDataAf.warehouseName || '--' }}</span></el-col
						>
						<el-col :span="8"
							><span class="h-color">E站类型：</span><span>{{ FetchWarehouseDataAf.type || '--' }}</span></el-col
						>
					</el-row>
					<el-row class="mb-10px">
						<el-col :span="24"
							><span class="h-color">E站地址：</span><span>{{ FetchWarehouseDataAf.address || '--' }}</span></el-col
						>
					</el-row>
					<el-row>
						<el-col :span="8"
							><span class="h-color">服务商：</span><span>{{ FetchWarehouseDataAf.wmName || '--' }}</span></el-col
						>
						<el-col :span="8"
							><span class="h-color">服务商电话：</span><span>{{ FetchWarehouseDataAf.wmMobile || '--' }}</span></el-col
						>
						<el-col :span="8"
							><span class="h-color" v-if="!FetchWarehouseDataAf.dealerUserId">营业部：</span>
							<el-select v-if="!FetchWarehouseDataAf.dealerUserId" v-model="newData.newDepartmentId" clearable placeholder="请选择交接后设备归属的营业部" filterable class="select-class" @change="changeCode">
								<el-option v-for="item in codeListOption" :key="item.id" :label="item.deptName" :value="item.id" />
							</el-select>
						</el-col>
					</el-row>
				</div>
			</div>
			<div class="centent-box centent-box-h">
				<div class="flex justify-content-space-between mb-20px">
					<div class="title-1">
						三、交接设备清单
						<el-button type="primary" size="default" @click="clickAddManFacturer()">
							<el-icon :size="20" color="#FFFFFF">
								<Plus />
							</el-icon>
							新增
						</el-button>
					</div>
					<div class="flex-align-content-center">总数：<span>{{addTableData.length}}台</span></div>
				</div>
				<el-table
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
					:data="addTableData"
					max-height="60vh"
					style="width: 100%"
				>
					<el-table-column type="index" label="序号" width="120" />
					<el-table-column prop="assetCode" label="设备条码" min-width="180" align="center">
						<template #danger="scope">
							{{ scope.row.assetCode }}
						</template>
					</el-table-column>
					<el-table-column prop="brand" label="品牌" min-width="180" align="center">
						<template #danger="scope">
							{{ scope.row.brand }}
						</template>
					</el-table-column>
					<el-table-column prop="specification" label="规格型号" min-width="180" align="center">
						<template #danger="scope">
							{{ scope.row.specification }}
						</template>
					</el-table-column>
					<el-table-column prop="newOldLevelName" label="设备属性" min-width="180" align="center">
						<template #danger="scope">
							{{ scope.row.newOldLevelName }}
						</template>
					</el-table-column>
					<el-table-column prop="devPosStatusName" label="状态" min-width="180" align="center">
						<template #danger="scope">
							{{ scope.row.devPosStatusName }}
						</template>
					</el-table-column>
					<el-table-column prop="shopCode" label="门店/仓库编号" min-width="180" align="center">
						<template #danger="scope">
							{{ scope.row.shopCode }}
						</template>
					</el-table-column>
					<el-table-column prop="shopName" label="门店/仓库名称" min-width="180" align="center" show-overflow-tooltip>
						<template #danger="scope">
							{{ scope.row.shopName }}
						</template>
					</el-table-column>
					<el-table-column   show-overflow-tooltip fixed="right" label="操作" min-width="120" align="center">
						<template #default="scope">
							<el-button type="primary" size="default" @click="clickDelete(scope.$index)">删除</el-button>
						</template>
					</el-table-column>
					
				</el-table>
			</div>
			<div class="footer-box">
				<el-button type="info" @click="clickCancelButton()">取消</el-button>
				<el-button type="primary" @click="clickCommitButton()">提交</el-button>
			</div>
		</PageMain>
		<el-dialog v-model="dialogVisible" title="添加设备" width="70%">
			<div class="flex mb-4">
				<el-select v-model="addListQuery.devPosStatus" clearable placeholder="设备状态" class="select-class1 mr-4">
					<el-option v-for="item in devPosStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
				<el-input v-model="addListQuery.keyword" :suffix-icon="Search" class="select-class mr-4" clearable placeholder="门店仓库编号/名称" />
				<el-input
					v-model="addListQuery.assetCodes"
					:suffix-icon="Search"
					class="input-width mr-4"
					clearable
					placeholder="设备编号（若检索多个可以使用英文逗号间隔）"
				/>
				<el-button type="primary" @click="clickSearchButton()">查询</el-button>
			</div>
			<div>已选({{ selectedRow.length }})</div>
			<div>
				<el-table
					:data="tableData"
					:cell-style="{ borderBottomColor: '#E1E1D8' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: '400', color: '#333333' }"
					height="60vh"
					style="width: 100%"
					@selection-change="selectionChangeTable"
				>
					<el-table-column type="selection" width="55" />
					<el-table-column prop="assetCode" label="设备条码" min-width="180" align="center">
						<template #danger="scope">
							{{ scope.row.assetCode }}
						</template>
					</el-table-column>
					<el-table-column prop="brand" label="品牌" min-width="140" align="center">
						<template #danger="scope">
							{{ scope.row.brand }}
						</template>
					</el-table-column>
					<el-table-column prop="specification" label="规格型号" min-width="140" align="center">
						<template #danger="scope">
							{{ scope.row.specification }}
						</template>
					</el-table-column>
					<el-table-column prop="newOldLevelName" label="设备属性" min-width="140" align="center">
						<template #danger="scope">
							{{ scope.row.newOldLevelName }}
						</template>
					</el-table-column>
					<el-table-column prop="devPosStatusName" label="状态" min-width="140" align="center">
						<template #danger="scope">
							{{ scope.row.devPosStatusName }}
						</template>
					</el-table-column>
					<el-table-column prop="shopCode" label="门店/仓库编号" min-width="180" align="center" show-overflow-tooltip>
						<template #danger="scope">
							{{ scope.row.shopCode }}
						</template>
					</el-table-column>
					<el-table-column prop="shopName" label="门店/仓库名称" min-width="240" align="center" show-overflow-tooltip>
						<template #danger="scope">
							{{ scope.row.shopName }}
						</template>
					</el-table-column>
				</el-table>
			</div>
            <div class="add-footer-box">
				<el-button type="info" @click="dialogVisible = false">取消</el-button>
				<el-button type="primary" @click="clickCommitAddButton()">添加</el-button>
			</div>
		</el-dialog>
        <el-dialog v-model="dialogVisibleHint" title="温馨提示" width="30%">
            <div class="mb-20">
                交接前经销商是否可以签约，若不能签约则由申请人代签
            </div>
            <div class="add-footer-box">
				<el-button type="info" @click="dialogVisibleHint = false">取消</el-button>
                <el-button color="#333333" @click="dialogVisibleHint = false">可以签约</el-button>
				<el-button type="primary" @click="dialogVisibleHint = false">申请人代签</el-button>
			</div>
        </el-dialog>
	</div>
</template>
<script setup lang="ts">
import { Plus, Delete, Search } from '@element-plus/icons-vue';
import { stockUpPlanQueryRejectList, stockUpPlanQueryPurchaseContractList, stockUpPlanSubmit } from '../../api/equipment_procurement';
import { deviceHandoverApplyFetchWarehouseListBe, deviceHandoverApplyFetchWarehouseListAf, deviceHandoverApplyFetchDepartmentListByRegionId, deviceHandoverApplyFetchDeviceList, deviceHandoverApplyFetchDeviceListByParam , deviceHandoverApplyCreateApply ,  deviceHandoverApplyCheckSelectDevice, deviceHandoverApplyCheckSelectDeviceList } from '../../api/distributorManagement';
import { dayjs, ElMessage, ElMessageBox, CascaderProps } from 'element-plus';
const router = useRouter();
const FetchWarehouseSelectBeId = ref<any>('')
const FetchWarehouseSelectBe = ref<any>('')
const FetchWarehouseSelectAfId = ref<any>('')
const FetchWarehouseSelectAf = ref<any>('')
const FetchWarehouseData = ref<any>({})
const FetchWarehouseDataAf = ref<any>({})
const FetchWarehouseListBeOption = ref<any>([])
const FetchWarehouseListAfOption =  ref<any>([])
const data1 = ref<any>({});
const z_num = ref(0);
const addTableData = ref<any>([]);
const dialogVisible = ref<any>(false);
const dialogVisibleHint = ref<any>(false);
const addListQuery = ref<any>({
	assetCodes: '',
	devPosStatus: '',
	keyword: '',
	selectedAssetCodes: []
});
const selectedRow = ref<any>([]);
const tableData = ref<any>([]);
const loadingSelect = ref<any>(false)
const newData = ref<any>({
	newDepartmentId: '',
	newDepartmentName: '',
	newDepartmentCode: ''

})
const selectionChangeTable = (e: any) => {
	selectedRow.value = e
	console.log('selectionChangeTable', e);
};
const clickCommitAddButton = () => {
    // addTableData.value.push()selectedRow.value
	addTableData.value = addTableData.value.concat(selectedRow.value)
	// this.dataList.concat(res.data.data.records)

    dialogVisible.value = false
}
const approver = ref();
const devPosStatusOptions =  ref<any>([ // 状态
    {
        value: '1',
        label: '在库'
    },
    {
        value: '2',
        label: '在店'
    }
])
const codeListOption = ref<any>([]);
const manufacturerOption = ref<any>([]);
const clickAddManFacturer = () => {
	addListQuery.value.selectedAssetCodes = addTableData.value.map((item:any) => {
		return item.assetCode
	})
	addListQuery.value.assetCodes = ''
	addListQuery.value.devPosStatus = ''
	addListQuery.value.keyword = ''
	if(FetchWarehouseSelectBe.value && FetchWarehouseSelectAf.value) {
			getdeviceHandoverApplyFetchDeviceList()
	}
    dialogVisible.value = true
};
// 获取交接前经销商-E站列表
const getdeviceHandoverApplyFetchWarehouseListBe = () => {
	console.log('FetchWarehouseSelectBe.value', FetchWarehouseSelectBe.value)
	const params = {
		keyword: FetchWarehouseSelectBe.value
	}
	deviceHandoverApplyFetchWarehouseListBe(params).then(res => {
		FetchWarehouseListBeOption.value = res.data.map((item:any) => {
			item.warehouseNameNew = item.warehouseCode + '(' + item.warehouseName + ')' +  ' ' +  '(' + (item.wmMobile ? item.wmMobile : '')  + (item.wmName ? item.wmName : '') + ')'
			return item
		})
	})
}
// 获取交接后经销商-E站列表
const getdeviceHandoverApplyFetchWarehouseListAf = () => {
	
	if (!FetchWarehouseSelectBe.value) {
		ElMessage({
			message: '请选择交接前经销商E站编号',
			type: 'warning',
		});
		return;
	}
	const params = {
		warehouseIdBe: FetchWarehouseSelectBeId.value,
		keyword: FetchWarehouseSelectAf.value
	}
	deviceHandoverApplyFetchWarehouseListAf(params).then(res => {
		FetchWarehouseListAfOption.value = res.data.map((item:any) => {
			item.warehouseNameNew = item.warehouseCode + '(' + item.warehouseName + ')' +  ' ' +  '(' + (item.wmMobile ? item.wmMobile : '') + (item.wmName ? item.wmName : '') + ')'
			return item
		})
	})
}
// 获取交接后选择营业部列表
const getdeviceHandoverApplyFetchDepartmentListByRegionId  = () => {
	const params = {
		regionId: FetchWarehouseDataAf.value.warehouseRegionId,
		newWarehouseId:FetchWarehouseDataAf.value.warehouseId,
		keyword: ''
	}
	deviceHandoverApplyFetchDepartmentListByRegionId(params).then(res => {
		codeListOption.value = res.data
		// FetchWarehouseListAfOption.value = res.data.map((item:any) => {
		// 	item.warehouseNameNew = item.warehouseCode + '(' + item.warehouseName + ')'
		// 	return item
		// })
	})
}
// 交接设备清单
const getdeviceHandoverApplyFetchDeviceList = () => {
	const params = {
		warehouseCodeAf: FetchWarehouseSelectAf.value,
		warehouseCodeBe: FetchWarehouseSelectBe.value,
		assetCodeList: addListQuery.value.assetCodes ? addListQuery.value.assetCodes.split(',') : [],
		devPosStatus: addListQuery.value.devPosStatus,
		keyword: addListQuery.value.keyword,
		selectedAssetCodeList: addListQuery.value.selectedAssetCodes ? addListQuery.value.selectedAssetCodes : []
	}
	console.log('rrrrrrrrrrrrrrrr', params )
	deviceHandoverApplyFetchDeviceListByParam(params).then(res => {
		tableData.value = res.data
	})
}


// 交接前经销商
const changeFetchWarehouseSelectBe = (e:any) => {
	if (e) {
		FetchWarehouseData.value = FetchWarehouseListBeOption.value.filter((err: any) => err.warehouseCode == e)[0];
		FetchWarehouseSelectBeId.value = FetchWarehouseData.value.warehouseId
		
		getdeviceHandoverApplyFetchWarehouseListAf()
		if(e && FetchWarehouseSelectAf.value) {
			getdeviceHandoverApplyFetchDeviceList()

		}
	} else{
		FetchWarehouseData.value = {}
	}
	addTableData.value = [];
	
}
const VisibleChangeFetchWarehouseSelectBe = (e:any) => {

	 if (!e && FetchWarehouseListBeOption.value.length === 1 && FetchWarehouseSelectBe.value) {
		FetchWarehouseData.value = FetchWarehouseListBeOption.value[0];
		FetchWarehouseSelectBeId.value = FetchWarehouseData.value.warehouseId
		
		getdeviceHandoverApplyFetchWarehouseListAf()
		if(e && FetchWarehouseSelectAf.value) {
			getdeviceHandoverApplyFetchDeviceList()

		}
      }
	addTableData.value = [];
}
// 交接后经销商
const changeFetchWarehouseSelectAf = (e:any) => {
	console.log('2222222222222222', e)
	if (e) {
		console.log('FetchWarehouseListAfOption.value', FetchWarehouseListAfOption.value)
		FetchWarehouseDataAf.value = FetchWarehouseListAfOption.value.filter((err: any) => err.warehouseCode == e)[0];
		FetchWarehouseSelectAfId.value = FetchWarehouseDataAf.value.warehouseId
		if(!FetchWarehouseDataAf.value.dealerUserId) {
			getdeviceHandoverApplyFetchDepartmentListByRegionId()
		}
		if(FetchWarehouseSelectBe.value && FetchWarehouseSelectAf.value) {
			getdeviceHandoverApplyFetchDeviceList()
		}
	} else {
		FetchWarehouseDataAf.value = {}
	}
	addTableData.value = [];
}
const VisibleChangeFetchWarehouseSelectAf = (e:any) => {
	 if (!e && FetchWarehouseListAfOption.value.length === 1 && FetchWarehouseSelectAf.value) {
		FetchWarehouseDataAf.value = FetchWarehouseListAfOption.value[0];
		FetchWarehouseSelectAfId.value = FetchWarehouseDataAf.value.warehouseId
		if(!FetchWarehouseDataAf.value.dealerUserId) {
			getdeviceHandoverApplyFetchDepartmentListByRegionId()
		}
		if(FetchWarehouseSelectBe.value && FetchWarehouseSelectAf.value) {
			getdeviceHandoverApplyFetchDeviceList()
		}
      }
	  addTableData.value = [];
}
// 获取交接前经销商-E站列表 筛选
const remoteMethodFetchWarehouseSelectBe = (query: string) => {
	if (query) {
		loadingSelect.value = true
		setTimeout(() => {
			FetchWarehouseSelectBe.value = query
			FetchWarehouseListBeOption.value = []
			getdeviceHandoverApplyFetchWarehouseListBe()
			loadingSelect.value = false
		}, 1000)
	} else {
		FetchWarehouseListBeOption.value = []
		getdeviceHandoverApplyFetchWarehouseListBe()
	}
}
// 获取交接后经销商-E站列表
const remoteMethodFetchWarehouseSelectAf = (query: string) => {
	if (query) {
		loadingSelect.value = true
		setTimeout(() => {
			FetchWarehouseSelectAf.value = query
			FetchWarehouseListAfOption.value = []
			getdeviceHandoverApplyFetchWarehouseListAf()
			loadingSelect.value = false
		}, 1000)
	} else {
		FetchWarehouseListAfOption.value = []
		getdeviceHandoverApplyFetchWarehouseListAf()
	}
}
// 查询
const clickSearchButton = () => {
	getdeviceHandoverApplyFetchDeviceList()
}
const changeCode = (e: any) => {
	if (e) {
		let data = codeListOption.value.filter((err: any) => err.id == e)[0];
		newData.value.newDepartmentCode = data.code
		newData.value.newDepartmentName = data.deptName

	} else {
		newData.value.newDepartmentCode = ''
		newData.value.newDepartmentName = ''
		newData.value.newDepartmentId = ''
		data1.value = {};
		manufacturerOption.value = [];
		addTableData.value = [];
	}
};

const clickDelete = (index: any) => {
	addTableData.value.splice(index, 1);
	let s_num = 0;
	addTableData.value.map((item) => {
		s_num += item.num;
	});
	z_num.value = s_num;
};
const clickCancelButton = () => {
	router.push({
		path: '/distributorManagement/EquipmentHandoverStore',
	});
};

// 效验 
const getdeviceHandoverApplyCheckSelectDevice = () => {
    let assetCodes= []
    assetCodes = addTableData.value.map((item:any) => {
        return item.assetCode
    })
    const params = {
        warehouseCodeAf: FetchWarehouseDataAf.value.warehouseCode,
		warehouseCodeBe: FetchWarehouseData.value.warehouseCode,
		assetCodeList: assetCodes,
        // applyId: listQuery.value.applyId,
		// selectedAssetCodes: addListQuery.value.selectedAssetCodes.join(',')
    }
    deviceHandoverApplyCheckSelectDeviceList(params).then(res => {
        if(res.success) {
            getdeviceHandoverApplyCreateApply()
        }
    }) 
}
const clickCommitButton = () => {
    // dialogVisibleHint.value = true
	if (!FetchWarehouseSelectAf.value) {
		ElMessage({
			message: '请选择交接后经销商E站编号',
			type: 'warning',
		});
		return;
	}
	if (!FetchWarehouseSelectBe.value) {
		ElMessage({
			message: '请选择交接前经销商E站编号',
			type: 'warning',
		});
		return;
	}
	if(!FetchWarehouseDataAf.value.dealerUserId && !newData.value.newDepartmentId) {
		ElMessage({
			message: '请选择营业部',
			type: 'warning',
		});
		return;
	}
	if(addTableData.value.length > 0) {
		getdeviceHandoverApplyCheckSelectDevice()
	} else {
		getdeviceHandoverApplyCreateApply()
	}
	
	// 
};
const getdeviceHandoverApplyCreateApply = () => {
	const params = {
		assetList: addTableData.value,
		newDepartmentCode: FetchWarehouseDataAf.value.dealerUserId ? '' : newData.value.newDepartmentCode,
		newDepartmentId: FetchWarehouseDataAf.value.dealerUserId ? '' : newData.value.newDepartmentId,
		newDepartmentName: FetchWarehouseDataAf.value.dealerUserId ? '' : newData.value.newDepartmentName,
		newWarehouseId: FetchWarehouseSelectAfId.value,
		oldWarehouseId: FetchWarehouseSelectBeId.value
	};
	deviceHandoverApplyCreateApply(params).then((res) => {
		router.push({
			path: '/distributorManagement/EquipmentHandoverStore',
		});
	});
}
const hasDuplicateByKey = (arr: any, key: any) => {
	const seen = new Set();
	for (const obj of arr) {
		const value = obj[key];
		if (seen.has(value)) {
			return true;
		}
		seen.add(value);
	}
	return false;
};
onMounted(() => {
	getdeviceHandoverApplyFetchWarehouseListBe()
	
});
</script>

<style lang="scss" scoped>
.select-class {
	width: 280px;
}
.select-class1 {
	width: 200px;
}
:deep .select-class .el-select__wrapper {
	background: rgba(255, 255, 255, 0.5);
}
.h-color {
	color: #a8abb2 !important;
}
.input-width {
	width: 360px;
}
.verificationImg {
	width: 180px;
	height: 48px;
}
.page-centent {
	.title {
		margin-right: 10px;
		font-size: 22px;
		font-weight: bold;
		margin-bottom: 14px;
	}
	.centent-box-h {
		min-height: 200px;
		max-height: 800px;
	}
	.centent-box {
		padding: 24px 40px;
		border: 1px solid #ffffff;
		border-radius: 4px;
		background: #f3f3e5;
		width: 100%;
		// height: calc(100vh - 200px);
		// overflow-y: auto;
		.add-button {
			display: flex;
			align-items: center;
			color: red;
			cursor: pointer;
		}
		.title-1 {
			font-weight: 600;
			font-size: 20px;
		}
		.card-box {
			padding: 0 32px;
			width: 100%;
		}
	}
	.footer-box {
		padding-top: 20px;
		display: flex;
		justify-content: center;
	}
}
.add-footer-box {
    padding-top: 20px;
    display: flex;
    justify-content: center;
}
</style>