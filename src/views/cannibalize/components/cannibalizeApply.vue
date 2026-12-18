<template>
	<div>
		<el-dialog v-model="visible" :close-on-click-modal="false" :show-close="false" title="调拨申请" width="60%" :before-close="handleClose">
			<el-col :span="24">
				<el-form :model="form" label-width="120px">
					<el-form-item label="调出仓库">
						<el-select v-model="form.outregion" class="m-1"  placeholder="选择战区" @change="outregionChange">
							<el-option v-for="item in outregionOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
						<el-select v-model="form.outpartition" class="m-1" placeholder="选择大区" @change="outpartitionChange">
							<el-option v-for="item in outpartitionOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
						<el-select
							v-if="form.outpartition"
							v-model="form.outsalesdepartment"
							class="m-1"
							placeholder="选择营业部"
							@change="outsalesdepartmentChange('调出')"
						>
							<el-option v-for="item in outsalesdepartmentOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
						<el-select  v-model="form.outwarehouse" class="m-1" placeholder="选择仓库" @change="outwarehouseChange" filterable>
							<el-option v-for="item in outwarehouseOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="调入仓库">
						<el-select v-model="form.importRegion" class="m-1"  placeholder="选择战区" @change="importRegionChange">
							<el-option v-for="item in intregionOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
						<!-- <el-select v-model="form.inpartition" class="m-1" disabled placeholder="选择战区">
							<el-option
								v-for="item in inpartitionOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							/>
						</el-select>
						<el-select v-model="form.insalesdepartment" class="m-1" disabled placeholder="选择营业部">
							<el-option
								v-for="item in insalesdepartmentOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							/>
						</el-select> -->
						<el-select v-model="form.inpartition" class="m-1" placeholder="选择大区" @change="inpartitionChange">
							<el-option v-for="item in inpartitionOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
						<el-select
							v-if="form.inpartition"
							v-model="form.insalesdepartment"
							class="m-1"
							placeholder="选择营业部"
							@change="outsalesdepartmentChange('调入')"
						>
							<el-option v-for="item in insalesdepartmentOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
						<el-select  v-model="form.inwarehouse" class="m-1" placeholder="选择仓库" @change="inwarehouseChange" filterable>
							<el-option v-for="item in inwarehouseOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</el-form-item>
					<el-form-item label="申请类型">
						<el-radio-group v-model="form.applicationType">
							<el-radio label="组织" />
							<el-radio label="类型" />
						</el-radio-group>
					</el-form-item>
					<el-form-item label="申请原因">
						<el-input v-model="form.reasonApplying" type="textarea" :rows="5" maxlength="50" show-word-limit />
					</el-form-item>
					<el-form-item label="申请明细">
						<el-table :data="tableData" style="width: 100%" border :header-cell-style="tableHeaderColor" max-height="400">
							<el-table-column show-overflow-tooltip label="品牌型号" align="center">
								<template #default="scope"> {{ scope.row.brand }} {{ scope.row.devSpecification }} </template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="abrasion" label="设备属性" align="center" />
							<el-table-column show-overflow-tooltip v-if="form.applicationType === '组织'" prop="stockNum" label="数量" align="center" />
							<el-table-column show-overflow-tooltip v-if="form.applicationType === '类型'" prop="stockNum" label="库存" align="center" />
							<el-table-column show-overflow-tooltip label="申请数量" align="center" v-if="form.applicationType === '类型'">
								<template #default="scope">
									<el-input
										v-model="scope.row.needNum"
										type="number"
										min="0"
										placeholder="请输入申请数量"
										onkeyup="value=value.replace(/[^\d]/g,'')"
										@input="inputneedNum($event, scope.row)"
									/>
								</template>
							</el-table-column>
						</el-table>
						<div>共{{ nextAge }}台</div>
					</el-form-item>
				</el-form>
			</el-col>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="handleClose()">取消</el-button>
					<el-button type="primary" @click="handleConfirm()"> 提交</el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>
<script lang="ts" setup>
import { ref, reactive, defineProps, defineEmits } from 'vue';
import { ElMessageBox, ElMessage, UploadInstance, UploadProps, UploadRawFile, genFileId } from 'element-plus';
import {
	getUserRegionId,
	getDeptInfoListByRegionId,
	getWarehouseListByDeptId,
	queryStockDetailByDept,
	submitAllocationRequests,
	partitionInfoListByRegionId,
	deptInfoListByPartitionId,
} from '/@/api/cannibalize';
import {
	getAllSalesRegion
} from '/@/api/common'
import { Session, Local } from '/@/utils/storage';
import { number } from 'echarts';
const userInfo = Local.get('userInfo');
const props = defineProps({
	isVisible: {
		type: Boolean,
		default: false,
	},
	selected: {
		type: Object,
		default: () => {},
	},
});
let visible = props.isVisible;
const emit = defineEmits(['deleteVisible']);
const form = reactive({
	outregion: null,
	outsalesdepartment: null,
	outwarehouse: null,
	outpartition: null,
	importRegion: null,
	inregion: null,
	insalesdepartment: null,
	inpartition: null,
	inwarehouse: null,
	applicationType: '组织',
	reasonApplying: null,
	applicationsNum: 0,

	name: '',
	region: '',
	date1: '',
	date2: '',
	delivery: false,
	type: [],
	resource: '组织',
	desc: '',
});
interface options {
	value: number | string | null;
	label: number | string | null;
}
const outregionOptions = ref<options[]>([]);
const outpartitionOptions = ref<options[]>([]);
const outsalesdepartmentOptions = ref<options[]>([]);
const outwarehouseOptions = ref<options[]>([]);
const intregionOptions = ref<options[]>([])
const insalesdepartmentOptions = ref<options[]>([
	{
		value: userInfo.deptId,
		label: userInfo.deptName,
	},
]);
const inpartitionOptions = ref<options[]>([
	{
		value: userInfo.partitionId,
		label: userInfo.partitionName,
	},
]);
const inwarehouseOptions = ref<options[]>([]);
let tableData = ref([]);
const handleClose = () => {
	emit('deleteVisible');
};

const tableHeaderColor = (data: any) => {
	if (['品牌型号', '设备属性', '数量', '库存', '申请数量'].indexOf(data.column.label) > -1 && data.rowIndex === 0) {
		return { background: '#FFF7F7', color: '#333333', textAlign: 'center' };
	}
};
const nextAge = computed(() => {
	console.log('tableData.value', tableData.value);
	let num = 0;
	if (form.applicationType === '类型') {
		tableData.value.forEach((item) => {
			num += Number(item.needNum);
		});
	} else {
		tableData.value.forEach((item) => {
			num += Number(item.stockNum);
		});
	}
	form.applicationsNum = num;

	return num;
});
const getUserRegionIds = async () => {
	const data = await getUserRegionId();
	if (data.success == true) {
		getoutpartitionOptions('调出')
		getoutpartitionOptions('调入')
		// outregionOptions[0].value = data.data.regionId;
		// outregionOptions[0].label = data.data.regionName;
		form.outregion = data.data.regionId;
		form.importRegion = data.data.regionId;
		getPartitionInfoListByRegionId(data.data.regionId, '调出');
		getPartitionInfoListByRegionId(data.data.regionId, '调入');
		
	}
};
const getoutpartitionOptions = async(name:any)=> {
	if(name == '调出') {
		const params = {
   			ignoreState: 1
		}
		const data = await getAllSalesRegion(params);
		outregionOptions.value = data.data.map((res: any) => {
			return {
				value: res.id,
				label: res.deptName,
			};
		});
		// intregionOptions
	} else if(name == '调入') {
		const params = {
		}
		const data = await getAllSalesRegion(params);
		intregionOptions.value = data.data.map((res: any) => {
			return {
				value: res.id,
				label: res.deptName,
			};
		});
		// intregionOptions
	}  
	
	
	 console.log('data',outregionOptions.value)
}
const getPartitionInfoListByRegionId = async (id: any, name:any) => {
	if(name == '调出') {
		const params = {
			regionId: id,
			ignoreState: 1
		};
		
		const data = await partitionInfoListByRegionId(params);

		if (data.success == true) {
			outpartitionOptions.value = data.data.map((res: any) => {
				return {
					value: res.deptId,
					label: res.deptName,
				};
			});
			
		}
	} else if(name == '调入') {
		const params = {
			regionId: id,
		};
		
		const data = await partitionInfoListByRegionId(params);

		if (data.success == true) {
			
			inpartitionOptions.value = data.data.map((res: any) => {
				return {
					value: res.deptId,
					label: res.deptName,
				};
			});
		}
	}
	
};
const getWarehouseListByDeptIds = async (name: any) => {
	
	const params = {
		deptId: name === '调出仓库' ? form.outsalesdepartment : name === '调入仓库' ? form.insalesdepartment : userInfo.deptId,
		state:  name === '调出仓库' ? null : name === '调入仓库' ? 0 : '',
	};
	const data = await getWarehouseListByDeptId(params);

	if (data.success == true) {
		if (name === '调出仓库') {
			outwarehouseOptions.value = data.data.map((res: any) => {
				res.value = res.warehouseId
				res.label = (res.providerName ? res.providerName : '')  + ( res.warehouseCode ?' - ' + res.warehouseCode : '') + (  res.warehouseName ? ' - ' + res.warehouseName : '')
				return res
			});
		} else {
			inwarehouseOptions.value = data.data.map((res: any) => {
				res.value = res.warehouseId
				res.label = (res.providerName ? res.providerName : '')  + ( res.warehouseCode ?' - ' + res.warehouseCode : '') + (  res.warehouseName ? ' - ' + res.warehouseName : '')
				return res
			});
		}
	}
};
const getWarehouseListByDeptIds1 = async (name: any) => {
	
	const params = {
		deptId: userInfo.deptId,
		state:  name === '调出仓库' ? null : name === '调入仓库' ? 0 : '',
	};
	const data = await getWarehouseListByDeptId(params);

	if (data.success == true) {
		if (name === '调出仓库') {
			outwarehouseOptions.value = data.data.map((res: any) => {
				res.value = res.warehouseId
				res.label = (res.providerName ? res.providerName : '')  + ( res.warehouseCode ?' - ' + res.warehouseCode : '') + (  res.warehouseName ? ' - ' + res.warehouseName : '')
				return res
			});
		} else {
			inwarehouseOptions.value = data.data.map((res: any) => {
				res.value = res.warehouseId
				res.label = (res.providerName ? res.providerName : '')  + ( res.warehouseCode ?' - ' + res.warehouseCode : '') + (  res.warehouseName ? ' - ' + res.warehouseName : '')
				return res
			});
		}
	}
};
const getQueryStockDetailByDept = async (id: any, name: any) => {
	const params = {
		warehouseId: id,
	};
	const data = await queryStockDetailByDept(params);

	if (data.success == true) {
		if (name === '调出仓库') {
			tableData.value = data.data;
		} else {
			tableData.value = [];
		}
	} else {
		tableData.value = [];
	}
};
const getDeptInfoListByPartitionId = async (id: any, name: any) => {
	if (name === '调出') {
		const params = {
			partitionId: id,
			ignoreState: 1
		};
		const data = await deptInfoListByPartitionId(params);

		if (data.success == true) {
			outsalesdepartmentOptions.value = data.data.map((res: any) => {
				return {
					value: res.deptId,
					label: res.deptName,
				};
			});
		}
		
	} else {
		const params = {
			partitionId: id,
		};
		const data = await deptInfoListByPartitionId(params);

		if (data.success == true) {
			insalesdepartmentOptions.value = data.data.map((res: any) => {
				return {
					value: res.deptId,
					label: res.deptName,
				};
			});
		}
		
	}

};
const outregionChange = async (id:any, name: any) => {
	const params = {
		regionId: id,
		ignoreState:1
	};
	
	const data = await partitionInfoListByRegionId(params);

	if (data.success == true) {
		outpartitionOptions.value = data.data.map((res: any) => {
			return {
				value: res.deptId,
				label: res.deptName,
			};
		});
	}
}
const importRegionChange = async (id:any, name: any) => {
	const params = {
		regionId: id,
	};
	
	const data = await partitionInfoListByRegionId(params);

	if (data.success == true) {
		
		inpartitionOptions.value = data.data.map((res: any) => {
			return {
				value: res.deptId,
				label: res.deptName,
			};
		});
	}
}
const outpartitionChange = (id: any) => {
	form.outsalesdepartment = null;
	form.outwarehouse = null;
	getDeptInfoListByPartitionId(id, '调出');
};
const inpartitionChange = (id: any) => {
	form.insalesdepartment = null;
	form.inwarehouse = null;
	getDeptInfoListByPartitionId(id, '调入');
};
const outsalesdepartmentChange = (title: any) => {
	if (title === '调出') {
		tableData.value = [];
		form.outwarehouse = null;
		getWarehouseListByDeptIds('调出仓库');
	} else {
		// tableData.value = []
		form.inwarehouse = null;
		getWarehouseListByDeptIds('调入仓库');
	}
};
const outwarehouseChange = (val: any) => {
	
	let data:any =  outwarehouseOptions.value.filter((item:any) => item.value == val)[0]
	form.outregion = data.regionId
	form.outpartition = data.partitionId
	form.outsalesdepartment = data.departmentId
	console.log('qqqqqqqqqqqqqq', form)
	getDeptInfoListByPartitionId(form.outpartition, '调出');
	if (form.outwarehouse === form.inwarehouse) {
		ElMessage({
			message: '调出仓库和调入仓库不能相同,请重新选择',
			type: 'warning',
		});
	} else {
		getQueryStockDetailByDept(val, '调出仓库');
	}
};
const inwarehouseChange = (val: any) => {
	let data:any =  outwarehouseOptions.value.filter((item:any) => item.value == val)[0]
	form.importRegion = data.regionId
	form.inpartition = data.partitionId
	form.insalesdepartment = data.departmentId
	console.log('qqqqqqqqqqqqqq', form)
	getDeptInfoListByPartitionId(form.inpartition, '调入');
	if (form.outwarehouse === form.inwarehouse) {
		ElMessage({
			message: '调出仓库和调入仓库不能相同,请重新选择',
			type: 'warning',
		});
	}
};
const handleConfirm = async () => {
	let num = 0;
	tableData.value.forEach((item) => {
		num += Number(item.stockNum);
	});
	// console.log('aaaaaaaaaa', !form.outsalesdepartment)
	if (!form.outsalesdepartment) {
		ElMessage({
			message: '营业部不能为空',
			type: 'warning',
		});
		return;
	} else if (!form.outwarehouse || !form.inwarehouse) {
		ElMessage({
			message: '仓库不能为空',
			type: 'warning',
		});
		return;
	} else if (form.applicationsNum > num) {
		ElMessage({
			message: '申请数量不能大于库存',
			type: 'warning',
		});
		return;
	} else if (form.outwarehouse === form.inwarehouse) {
		ElMessage({
			message: '调出仓库和调入仓库不能相同,请重新选择',
			type: 'warning',
		});
		return;
	}
	let table = null;
	if (form.applicationType === '类型') {
		table = tableData.value.filter((item: any) => item.needNum > 0);
	}

	const params = {
		exportRegion: form.outregion,
		exportDepartment: form.outsalesdepartment,
		exportWarehouse: form.outwarehouse,
		exportPartition: form.outpartition,
		importRegion: form.importRegion,
		importDepartment: form.insalesdepartment,
		importPartition: form.inpartition,
		importWarehouse: form.inwarehouse,
		type: form.applicationType === '组织' ? 1 : 2,
		reason: form.reasonApplying,
		applicationsNum: form.applicationsNum,
		pos: form.applicationType === '组织' ? tableData.value : table,
	};
	const data = await submitAllocationRequests(params);
	if (data.success == true) {
		handleClose();
	}
};
const inputneedNum = (e: any, row: any) => {
	let value = e.replace(/^(0+)|[^\d]+/g, '');
	console.log('value', value);
	if (value > Number(row.stockNum)) {
		ElMessage({
			message: '申请数量不能大于库存',
			type: 'warning',
		});
		row.needNum = row.stockNum;
	} else {
		row.needNum = value;
	}
};
onMounted(() => {
	getUserRegionIds();
	getWarehouseListByDeptIds1('调出仓库')
	getWarehouseListByDeptIds1('调入仓库')
});
</script>

<style lang="scss" scoped>
:deep(.el-dialog__header) {
	margin: 0;
	border-bottom: 1px solid var(--el-border-color);
	font-weight: bold;
}
:deep(.el-dialog__footer) {
	text-align: center;
}
:deep(.el-form-item__label) {
	font-weight: 600 !important;
	color: #333 !important;
	font-size: 16px !important;
}
:deep(.el-select) {
	width: 220px !important;
}
.font-bold {
	font-weight: bold;
	color: #333;
}
.hint {
	color: #999999;
}
.upload-box {
	display: inline-block;
}
</style>
