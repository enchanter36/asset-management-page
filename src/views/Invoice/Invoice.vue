<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">发货单</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<el-input style="max-width: 400px" class="input-with-select" v-model="searchData.searchKey" clearable>
						<template #prepend>
							<el-select placeholder="搜索类型" v-model="searchData.selectType" class="ss">
								<el-option label="发货单号" :value="1" />
								<el-option label="营业部E站编号" :value="2" />
							</el-select>
						</template>
						<template #append>
							<el-button class="input-search" :icon="Search" @click="selectBtn()" />
						</template>
					</el-input>
				</el-col>
				<el-col :span="6" align="right">
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
			</el-row>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="工单状态">
							<el-select v-model="searchData.invoiceState" class="w100" clearable placeholder="工单状态">
								<el-option v-for="item in invoiceStateOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="发货时间">
							<el-select v-model="searchData.start" class="w100" clearable placeholder="发货时间">
								<el-option v-for="item in startOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="厂商">
							<el-select v-model="searchData.manufacturerId" class="w100" clearable placeholder="厂商">
								<el-option v-for="item in manufacturerOptions" :key="item.id" :label="item.abbreviation" :value="item.id" />
							</el-select>
						</el-form-item>
						<el-form-item label="营业部E站">
							<el-select v-model="searchData.virtuallyId" class="w100" filterable clearable placeholder="营业部E站">
								<el-option v-for="item in EList" :key="item.id" :label="item.name" :value="item.id" />
							</el-select>
						</el-form-item>
						<el-form-item label="组织">
							<el-cascader :options="options" :props="props" :show-all-levels="false" v-model="orgId" filterable clearable />
						</el-form-item>
            <el-form-item label="E站主账号">
              <el-select-v2
                  filterable
                  v-model="searchData.wmId"
                  clearable
                  class="w100"
                  :options="options2"
                  :remote-method="getOptions"
                  :loading="v2loading"
                  placeholder="请输入电话或姓名"
                  remote
              >
              </el-select-v2>
            </el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="selectBtn()">查询</el-button>
						<el-button type="info" @click="reset()">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</PageMain>
		<PageMain>
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				:data="tableData"
				style="width: 100%"
				v-loading="loading"
				max-height="calc(100vh - 320px)"
			>
				<el-table-column show-overflow-tooltip prop="invoiceNo" label="发货单号" align="center">
					<template #default="{ row }">
						<div class="link" @click="toDetail(row)">{{ row.invoiceNo }}</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="date" label="发货时间" width="140" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="isArrival" label="工单状态" width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="deviceNum" label="申请台数" width="120" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="abbreviation" label="厂商" width="100" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="name" label="营业部E站" align="center">
					<template #default="{ row }">
						<span> {{ row.name }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.virtuallyCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.virtuallyCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="address" label="仓库地址" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="arrivalTime" label="到货时间" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.arrivalTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.arrivalTime }}
					</template>
				</el-table-column>
			</el-table>
			<div class="fenye">
				<div class="pagination-container">
					<el-pagination
						:current-page="searchData.currentPage"
						background
						:page-sizes="[10, 20, 30, 40]"
						prev-text="上一页"
						next-text="下一页"
						:page-size="searchData.pageSize"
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
			</div>
		</PageMain>

		<ExportModal
			v-if="showExport"
			:name="exportName"
			:query="query"
			:exportFuc="invoiceExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
	</div>
</template>

<script setup lang="ts" name="发货单">
import { useRouter } from 'vue-router';
import { getInvoiceList, invoiceExport } from '/@/api/cgsq';
import { Search } from '@element-plus/icons-vue';
import { getManufacturer, getManufacturerId } from '/@/api/equipment_procurement';
import { CascaderProps } from 'element-plus';
import { getDeptList, getDeptTree, getEByRegionId } from '/@/api/relocation';
import {getWarehouseAdminList} from "/@/api/WareHouse";

const drawerShow = ref(false);
const orgId = ref<Array<number>>([]);
const badges = computed(() => {
	let count = 0;
	if (searchData.value.invoiceState) count++;
	if (searchData.value.start) count++;
	if (searchData.value.manufacturerId) count++;
	if (searchData.value.virtuallyId) count++;
	if (orgId.value && orgId.value.length > 0) count++;
	return count ? count : '';
});
const invoiceStateOptions = ref([
	{
		value: 1,
		label: '已发货',
	},
	{
		value: 2,
		label: '已到货',
	},
]);
const startOptions = ref([
	{
		value: 3,
		label: '近3天',
	},
	{
		value: 7,
		label: '近7天',
	},
	{
		value: 30,
		label: '近30天',
	},
]);
const tableData = ref([]);
const inp = ref<string>('');
//厂商
const manufacturerOptions = ref([]);
const query = ref({
	searchKey: '',
	searchType: 1,
	manufacturerId: null,
	virtuallyId: null,
	invoiceState: '',
	start: '',
	pageSize: 20,
	pageNum: 1,
	type: 1,
});
const searchData = ref<any>({
	searchKey: '',
	selectType: 1,
	manufacturerId: null,
	virtuallyId: null,
	invoiceState: '',
	start: '',
	pageSize: 20,
	pageNum: 1,
	type: 1,
  wmId:''
});
const exportName = ref<any>('');
const loading = ref(false);
const total = ref<number>(0);
const showExport = ref<boolean>(false);
const route = useRoute();
const userInfo = ref<any>({});
const options = ref([]);
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'label',
	value: 'value',
	// lazyLoad(node, resolve) {
	//   const { level,data } = node
	//
	//   console.log('node',node)
	//   let id:any=null;
	//   if(level==0){
	//     if(userInfo.value.deptLevel==1||userInfo.value.deptLevel==2){
	//       getDeptList(null).then(res=>{
	//         resolve(res.data.map((item:any)=>{
	//           return {
	//             label:item.deptName,
	//             value:item.id
	//           }
	//         }))
	//       })
	//     }else{
	//       resolve([{label:userInfo.value.deptName,value:userInfo.value.deptId}])
	//     }
	//   }else{
	//     id=data?.value
	//     getDeptList(id).then(res=>{
	//       resolve(res.data.map((item:any)=>{
	//         return {
	//           label:item.deptName,
	//           value:item.id
	//         }
	//       }))
	//     })
	//   }
	//
	// },
};
const EList = ref([]);
onBeforeMount(async () => {
	userInfo.value = JSON.parse(localStorage.getItem('system-management-page:userInfo'));
});
onMounted(() => {
	if (route.query.invoiceNo) {
		searchData.value.invoiceNo = route.query.invoiceNo;
	}
	getEByRegionId(userInfo.value.regionId).then((res) => {
		EList.value = res.data;
	});
	getManufacturers();
	selectBtn();
	let param = null;
	if (userInfo.value.deptLevel == 1 || userInfo.value.deptLevel == 2) {
		param = null;
	} else {
		param = userInfo.value.deptId;
	}
	getDeptTree(param).then((res) => {
		if (res.data) {
			options.value = res.data;
		}
	});
});
const selectApi = async () => {
	loading.value = true;
	if (orgId.value.length > 0) {
		searchData.value.deptId = orgId.value[orgId.value.length - 1];
	} else {
		searchData.value.deptId = null;
	}
	const { data } = await getInvoiceList(searchData.value);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
};

const selectBtn = () => {
	searchData.value.pageNum = 1;
	selectApi();
	drawerShow.value = false;
};
const getManufacturers = async () => {
	const { data } = await getManufacturerId();
	manufacturerOptions.value = data;
};
const reset = () => {
	searchData.value = {
		pageSize: 20,
		pageNum: 1,
		invoiceState: '',
		start: '',
		manufacturerId: '',
		searchKey: '',
		virtuallyId: '',
		selectType: 1,
    wmId:''
	};
	orgId.value = null;
	selectApi();
};
const handleSizeChange = (x: number) => {
	searchData.value.pageSize = x;
	selectApi();
};
const handleCurrentChange = (x: number) => {
	searchData.value.pageNum = x;
	selectApi();
};
const firstPage = () => {
	searchData.value.pageNum = 1;
	selectApi();
};
const clickExport = () => {
	query.value = JSON.parse(JSON.stringify(searchData.value));
	//@ts-ignore
	delete query.value.pageSize;
	//@ts-ignore
	delete query.value.pageNum;
	let time = null;
	time = searchData.value.start ? startOptions.value.filter((item) => item.value === searchData.value.start)[0].label : '';
	console.log('22222222222222', time);
	exportName.value = '今麦郎' + time + '发货单.xls';
	showExport.value = true;
};
const router = useRouter();
const toDetail = (row: any) => {
	router.push({
		path: '/Tickets/invoice-detail',
		query: {
			invoiceNo: row.invoiceNo,
			invoiceId: row.invoiceId,
		},
	});
};
// 点击仓库跳转e站查询
const handleClickWarehouseName = (entityWarehouseId: any) => {
	router.push({
		path: '/warehouse',
		query: {
			entityWarehouseId: entityWarehouseId,
		},
		// state: { id: JSON.stringify(row) },
	});
};
const options2=ref([])
const localOptions=ref([])
const v2loading=ref(false)
onMounted(()=>{
  getOptions(searchData.value.wmId)
})
const getOptions=(searchKey:string|null)=>{
  console.log(23)
  v2loading.value = true
  getWarehouseAdminList(searchKey).then(res=>{
    if(res.success){
      options2.value=res.data.map(i=>{
        return {label:i.name,value:i.id}
      })
      localOptions.value=[...options2.value]
    }
    v2loading.value = false
  })
}
</script>

<style scoped>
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
.pagination-container {
	display: flex;
	justify-content: center;
	align-content: center;
	margin-top: 20px;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
.ss {
	width: 160px !important;
	background: #fffbfb !important;
}
</style>
