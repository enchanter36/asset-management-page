<template>
	<div class="box">
		<!-- 订单申请号 -->
		<PageMain>
			<div class="header">
				<div class="header-top">
					<div>
						<h2>订单申请号：{{ orders.shenqinghao }}</h2>
					</div>
					<div class="header2">
						<span
							v-if="orders.zhuangtai == '未开始'"
							style="background-color: #1b81a8; color: white; padding: 4px 5px; font-size: 12px; border-radius: 5px; cursor: pointer"
							>{{ orders.zhuangtai }}</span
						>
						<span
							v-if="orders.zhuangtai == '已接收'"
							style="background-color: #8dc149; color: white; padding: 4px 5px; font-size: 12px; border-radius: 5px; cursor: pointer"
							>{{ orders.zhuangtai }}</span
						>
						<span
							v-if="orders.zhuangtai == '发货中'"
							style="background-color: #eda19c; color: white; padding: 4px 5px; font-size: 12px; border-radius: 5px; cursor: pointer"
							>{{ orders.zhuangtai }}</span
						>
						<span
							v-if="orders.zhuangtai == '已完成'"
							style="background-color: #23d96e; color: white; padding: 4px 5px; font-size: 12px; border-radius: 5px; cursor: pointer"
							>{{ orders.zhuangtai }}</span
						>
						<span
							v-if="orders.zhuangtai == '已取消'"
							style="background-color: #585858; color: white; padding: 4px 5px; font-size: 12px; border-radius: 5px; cursor: pointer"
							>{{ orders.zhuangtai }}</span
						>
						<span
							v-if="orders.zhuangtai == '已拒绝'"
							style="background-color: #dd3f37; color: white; padding: 4px 5px; font-size: 12px; border-radius: 5px; cursor: pointer"
							>{{ orders.zhuangtai }}</span
						>
					</div>
				</div>
				<div class="header-main">
					<div class="header-left">
						<div class="header-left1">
							<p>年月：{{ orders.nianfei }}</p>
							<p>品牌：{{ orders.pinpai }}</p>
							<p>申请时间：{{ orders.shenqing }}</p>
							<p>付款方式：{{ orders.fukuanfangshi }}</p>
						</div>
						<div class="header-left1">
							<p>购买模式：{{ orders.moshi }}</p>
							<p>战区：{{ orders.daqu }}</p>
							<p>设备规格：{{ orders.guige }}</p>
							<p>厂商：{{ orders.changshang }}</p>
						</div>
						<div class="header-left2">
							<p>逾期天数：{{ orders.daysOverdue == '' ? orders.daysOverdue + '天' : null }}</p>
							<!-- <p>OA案号：{{ orders.oacaseNumber }}</p> -->
						</div>
					</div>
					<div class="header-right">
						<div>
							<p>需求量</p>
							<p>{{ toThousands(orders.xuqiuliang) }}</p>
						</div>
						<div>
							<p>订单金额</p>
							<p>{{ orders.orderAmount === '' ? '' : '￥' + toThousands(orders.orderAmount) }}</p>
						</div>
						<div>
							<p>逾期罚款费用</p>
							<p>{{ orders.fineFees === '' ? '' : '￥' + toThousands(orders.fineFees) }}</p>
						</div>
					</div>
				</div>
			</div>
		</PageMain>
		<!-- 流程进度 -->

		<div class="lcjd">
			<div>
				<h2>流程进度</h2>
			</div>
			<div>
				<!-- buzhou[0]?.scheduleTime -->
				<el-steps :active="buzhou.length" align-center>
					<el-step title="提交申请" :description="getDescription()" :icon="getIcon(buzhou[0]?.scheduleState)"> </el-step>
					<el-step title="订单接收" :description="getDescription1()" :icon="getIcon(buzhou[1]?.scheduleState)" />
					<el-step title="厂商发货" :description="getDescription2()" :icon="getIcon(buzhou[2]?.scheduleState)" />
					<el-step title="E站验收" :description="getDescription3()" :icon="getIcon(buzhou[3]?.scheduleState)" />
					<el-step title="财务处理" :description="getDescription4()" :icon="getIcon(buzhou[4]?.scheduleState)" />
					<el-step title="完成" :description="getDescription5()" :icon="getIcon(buzhou[5]?.scheduleState)" />
				</el-steps>
			</div>
		</div>
		<div class="cgdd">
			<div>
				<h2>采购订单明细</h2>
			</div>
			<div class="table-box">
				<el-row style="margin: 20px 0">
					<el-col :span="21">
						<el-select v-model="searchData.productionMode" class="select-width tc" clearable placeholder="生产方式">
							<el-option label="量产" value="量产"></el-option>
							<el-option label="现货" value="现货"></el-option>
						</el-select>
						<el-select v-model="searchData.deptId" class="ml10" style="width: 150px" clearable placeholder="营业部">
							<el-option v-for="item in departmentList" :key="item.id" :label="item.deptName" :value="item.id"></el-option>
						</el-select>
						<el-input v-model="searchData.warehouseName" placeholder="请输入仓库名称" class="ml10" style="width: 150px" clearable></el-input>
						<el-date-picker v-model="searchData.latestArrivalDate" type="date" value-format="YYYY-MM-DD" class="ml10" placeholder="选择最晚到货日期">
						</el-date-picker>
						<el-button type="primary" class="ml10" style="width: 70px" @click="selectApi">查询</el-button>
						<el-button type="info" class="ml10" style="width: 70px" @click="reset">重置</el-button>
					</el-col>
					<el-col :span="3" align="right">
						<el-button type="primary" class="m-1" style="width: 70px" @click="clickExport()">导出</el-button>
					</el-col>
				</el-row>
				<el-table
					border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="tableData"
					style="width: 100%"
					v-loading="loading"
				>
					<el-table-column show-overflow-tooltip label="序号" min-width="80">
						<template v-slot="{ $index }">
							{{ $index + 1 }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" min-width="80" />
					<el-table-column show-overflow-tooltip prop="purchaseMonth" label="采购月份" min-width="120" />
					<el-table-column show-overflow-tooltip prop="documentType" label="单据类型" min-width="120" />
					<el-table-column show-overflow-tooltip prop="productionMode" label="生产方式" min-width="120" />
					<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="80" />
					<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" min-width="120" />
					<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="120" />
					<el-table-column show-overflow-tooltip label="申请数量" min-width="120">
						<template #default="scope">
							<span v-show="scope.$index !== editIndex">{{ scope.row.applicationsNum }}</span>
							<el-input
								v-show="scope.$index === editIndex"
								v-model="scope.row.applicationsNum"
								type="number"
								min="0"
								@keyup.enter="handleEnter(scope.row)"
								ref="editInput"
							></el-input>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="purchasePrice" label="采购价格" min-width="120" />
					<el-table-column show-overflow-tooltip prop="purchaseAmount" label="采购总金额" min-width="120" />
					<el-table-column show-overflow-tooltip prop="latestArrival" label="最晚到货日期" min-width="150" />
					<el-table-column show-overflow-tooltip prop="storehouseName" label="仓库" min-width="120">
						<template #default="{ row }">
							<div class="link" @click="toDetail()">{{ row.storehouseName }}</div>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="storehouseAddress" label="仓库地址" min-width="120" />
					<el-table-column show-overflow-tooltip prop="storehouseManager" label="仓管" min-width="100" />
					<el-table-column show-overflow-tooltip prop="managerPhone" label="仓管电话" min-width="100" />
					<el-table-column show-overflow-tooltip prop="managerPhone" label="操作" min-width="200" fixed="right">
						<template #default="scope">
							<div class="flex items-center justify-center">
								<el-button class="!text-blue-600 mr-4" text @click="chakanmingxi(scope.row)"> 查看明细 </el-button>
								<el-dropdown>
									<div class="cursor-pointer">
										<span> 编辑 </span>
										<el-icon>
											<ArrowDown />
										</el-icon>
									</div>
									<template #dropdown>
										<el-dropdown-menu>
											<el-dropdown-item v-if="scope.$index !== editIndex" @click="edit(scope.row)">编辑地址</el-dropdown-item>
											<el-dropdown-item v-if="scope.$index !== editIndex" @click="edit(scope.row, 'widthdraw')">撤回</el-dropdown-item>
											<el-dropdown-item v-if="scope.row.documentType === '预约订单' && scope.$index !== editIndex" @click="handleEdit(scope.row)">
												编辑数量
											</el-dropdown-item>
											<el-dropdown-item v-if="scope.$index === editIndex && scope.row.documentType === '预约订单'" @click="handleEnter(scope.row)"
												>确定</el-dropdown-item
											>
											<el-dropdown-item v-if="scope.$index === editIndex && scope.row.documentType === '预约订单'" @click="quxiao()"
												>取消</el-dropdown-item
											>
										</el-dropdown-menu>
									</template>
								</el-dropdown>
							</div>

							<!-- <span class="blue-link1" type="primary" @click="edit(scope.row, 'widthdraw')">撤回</span>
							<span v-if="scope.row.documentType === '预约订单'">
								<span class="blue-link" v-if="scope.$index !== editIndex" type="primary" @click="handleEdit(scope.row)">编辑数量</span>
								<span class="blue-link" v-if="scope.$index === editIndex" type="primary" @click="handleEnter(scope.row)">确定</span>
								<span class="blue-link2" v-if="scope.$index === editIndex" type="primary" @click="quxiao()">取消</span>
							</span> -->
						</template>
					</el-table-column>
				</el-table>
			</div>
		</div>
		<!-- <div class="rzzl">
			<div>
				<h2>融资租赁合同</h2>
			</div>
			<div>
				<div style="display: flex; justify-content: center; align-items: center">
					<img src="./img/zwht.png" alt="" />
				</div>
			</div>
		</div> -->
		<div>
			<el-dialog v-model="centerDialogVisible" title="提示" width="20%" align-center>
				<span>是否撤回</span>
				<template #footer>
					<span class="dialog-footer">
						<el-button @click="centerDialogVisible = false">取消</el-button>
						<el-button type="primary" @click="querenchehui()">确认</el-button>
					</span>
				</template>
			</el-dialog>
		</div>
		<el-dialog v-model="showConfirm" title="提示" width="500">
			<span>由于厂商接口与AMS存在延时问题为减少不必要的麻烦，请务必与厂商协商一致后再进行系统操作调整！！！！！！</span>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="showConfirm = false">取消</el-button>
					<el-button
						type="primary"
						@click="
							() => {
								showEditModal = true;
								showConfirm = false;
							}
						"
					>
						确认
					</el-button>
				</div>
			</template>
		</el-dialog>
		<el-dialog v-model="showEditModal" width="80%" align-center>
			<template #title>
				<span>
					{{ modalType === 'widthdraw' ? '订单撤回' : '订单编辑' }}
				</span>
				<span class="text-red-500"> （由于厂商接口与AMS存在延时问题为减少不必要的麻烦，请务必与厂商协商一致后再进行系统操作调整！！！！！！） </span>
			</template>
			<el-table border max-height="55vh" :data="selectedOrderDetail" style="width: 100%" @selection-change="handleSelectionChange">
				<el-table-column
					show-overflow-tooltip
					:prop="item.prop"
					:width="item.width"
					:label="item.label"
					v-for="item of modalColumn"
					:key="item.prop"
				/>
				<el-table-column show-overflow-tooltip type="selection" width="70" fixed="right" align="center" />
			</el-table>
			<div class="text-right mt-10px">已选({{ multipleSelection.length }}/{{ selectedOrderDetail.length }})</div>
			<div class="mb-30px" v-if="modalType !== 'widthdraw'">
				<span class="mr-24px">更改E站仓库</span>
				<el-input clearable v-model="editParams.virtuallyId" class="!w-300px" placeholder="请输入E站仓库编码">
					<template #append>
						<el-button :icon="Search" @click="searchHouse" />
					</template>
				</el-input>
				<span class="ml-5"> {{ searchedWareHouse.name }} {{ searchedWareHouse.username }} {{ searchedWareHouse.address }} </span>
			</div>
			<div v-if="modalType !== 'widthdraw'">
				<span class="mr-20px">修改到货时间</span>
				<el-date-picker
					:disabled-date="disabledDate"
					class="!w-200px"
					value-format="YYYY-MM-DD"
					v-model="editParams.latestArrivalDate"
					type="date"
					placeholder="到货时间"
				/>
			</div>
			<template #footer>
				<span class="dialog-footer flex justify-center">
					<el-button
						class="!w-90px"
						@click="
							() => {
								showEditModal = false;
								modalType = '';
								searchedWareHouse = {};
								editParams = {
									latestArrivalDate: dayjs().format('YYYY-MM-DD'),
									virtuallyId: null,
								};
							}
						"
						>取消</el-button
					>
					<el-button class="!w-90px" type="primary" @click="updateOrder">提交</el-button>
				</span>
			</template>
		</el-dialog>
		<ExportModal
			v-if="showExport"
			:name="exportName"
			:query="searchData"
			:exportFuc="requisitionListExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
	</div>
</template>

<script lang="ts" setup>
import dayjs, { Dayjs } from 'dayjs';
import { SuccessFilled, CircleCheck, Search, ArrowDown } from '@element-plus/icons-vue';
import {
	schedule,
	xiangqing,
	xiangqingbianji,
	xiangqingchehui,
	xiangxinxi,
	requisitionListExport,
	getAllDepartmentsByRegion,
	fetchAllUnshippedApi,
	widthdrawOrderApi,
	fetchWareHouseApi,
	changeOrderApi,
} from '/@/api/cgsq';
import { useRoute, useRouter } from 'vue-router';
import IconExample from '/@/components/svgIcon/IconExample.vue';
import { getDepartment, getManufacturer } from '/@/api/equipment_procurement';
const tableData = ref([]);
const buzhou = ref<any>([]);
const searchData = ref<any>({
	deptId: null,
	id: null,
	latestArrivalDate: '',
	productionMode: '',
	warehouseName: '',
});
const router = useRouter();
const showExport = ref<boolean>(false);
const selectedOrderDetail = ref<any>([]);
const selectedOrder = ref<any>({});
const showEditModal = ref<boolean>(false);
const multipleSelection = ref<any>([]);
const editParams = ref<any>({
	latestArrivalDate: dayjs().format('YYYY-MM-DD'),
	virtuallyId: null,
});
const searchedWareHouse = ref<any>({});
const modalType = ref<string>('');
const modalColumn = ref([
	{ prop: 'orderNum', label: '采购订单号', width: '200px' },
	{ prop: 'documentStateName', label: '单据状态', width: '120px' },
	{ prop: 'deptName', label: '营业部', width: '120px' },
	{ prop: 'warehouseCode', label: '营业部E站编号', width: '200px' },
	{ prop: 'warehouseName', label: '营业部E站名称', width: '250px' },
	{ prop: 'belongTo', label: 'E站归属', width: '120px' },
	{ prop: 'warehouseAddress', label: 'E站地址', width: '300px' },
	{ prop: 'consignee', label: '收货人', width: '120px' },
	{ prop: 'consigneeMobile', label: '收货人电话', width: '120px' },
	{ prop: 'latestArrival', label: '最晚到货时间', width: '200px' },
]);
// 对话框
const centerDialogVisible = ref(false);
const showConfirm = ref(false);
// 千分位
const toThousands = (num: number) => {
	return (num || 0).toString().replace(/(\d)(?=(?:\d{3})+$)/g, '$1,');
};
const orders = ref<any>({
	id: '',
	purchaseAmount: '',
	zhuangtai: '',
	shenqinghao: '',
	leixing: '',
	nianfei: '',
	pinpai: '',
	shenqing: '',
	shenqingren: '',
	moshi: '',
	daqu: '',
	guige: '',
	changshang: '',
	xuqiuliang: '',
	daysOverdue: '',
	oacaseNumber: '',
	orderAmount: '',
	fukuanfangshi: '',
	fineFees: '',
});
const dingdanhao = ref<any>({
	purchaseNum: '',
});
const departmentList = ref<Array<any>>([]);
// 步骤图标
const NewIcon = () => {
	return '';
};
//导出表格名称
const exportName = ref<string>('');

const handleSelectionChange = (val: any) => {
	multipleSelection.value = val.map((item: { id: any }) => item.id);
};

const reset = () => {
	searchData.value = {
		deptId: null,
		id: null,
		latestArrivalDate: '',
		productionMode: '',
		warehouseName: '',
	};
	selectApi();
};
const clickExport = () => {
	exportName.value = '今麦郎' + new Date().getFullYear() + '采购订单明细.xls';
	showExport.value = true;
};

const edit = async (row: any, type?: string) => {
	selectedOrder.value = row;
	editParams.value.virtuallyId = row.warehouseCode;
	searchedWareHouse.value.name = row.storehouseName;
	editParams.value.latestArrivalDate = selectedOrder.value.latestArrival;
	searchedWareHouse.value.address = row.storehouseAddress;
	searchedWareHouse.value.regionId = row.regionId;
	const { data } = await fetchAllUnshippedApi({ detailId: row.id });
	selectedOrderDetail.value = data;
	showConfirm.value = true;
	modalType.value = type as string;
};

const disabledDate = computed(() => (current: Dayjs) => {
	return current && current.valueOf() <= dayjs(selectedOrder.value.latestArrival).subtract(1, 'day').valueOf();
});

const searchHouse = async () => {
	if (!editParams.value.virtuallyId) {
		ElMessage.error('请输入仓库编码');
		return;
	}
	const { data } = await fetchWareHouseApi({ virtuallyCode: editParams.value.virtuallyId, regionId: searchedWareHouse.value.regionId });
	// searchedWareHouse.value = data;
	searchedWareHouse.value.name = data.name;
	searchedWareHouse.value.address = data.address;
	searchedWareHouse.value.id = data.id;
	searchedWareHouse.value.username = data.username;
	editParams.value.virtuallyId = data.virtuallyCode;
};

const updateOrder = async () => {
	if (multipleSelection.value.length === 0) {
		ElMessage.error('请选择要修改的订单');
		return;
	}
	if (modalType.value !== 'widthdraw') {
		if (!editParams.value.latestArrivalDate && !editParams.value.virtuallyId) {
			ElMessage.error('请输入E站仓库或到货时间');
			return;
		}
		const { data } = await changeOrderApi(
			multipleSelection.value,
			dayjs(editParams.value.latestArrivalDate).format('YYYY-MM-DD'),
			searchedWareHouse.value.id ?? ''
		);
		ElMessage.success(data.message);
		selectApi();
		showEditModal.value = false;
		multipleSelection.value = [];
	} else {
		const { data } = await widthdrawOrderApi(multipleSelection.value);
		ElMessage.success(data.message);
		selectApi();
		showEditModal.value = false;
		multipleSelection.value = [];
	}
	modalType.value = '';
};

// 步骤日期
const getDescription = () => {
	if (buzhou.value[0]?.startTime == null) {
		return '';
	} else if (buzhou.value[0]?.endTime == null) {
		return `${buzhou.value[0]?.startTime}`;
	} else {
		return `${buzhou.value[0]?.startTime} `;
	}
};
const getDescription1 = () => {
	if (buzhou.value[1]?.startTime == null) {
		return '';
	} else if (buzhou.value[1]?.endTime == null) {
		return `${buzhou.value[1]?.startTime}`;
	} else {
		return `${buzhou.value[1]?.startTime} ${buzhou.value[1]?.endTime}`;
	}
};
const getDescription2 = () => {
	if (buzhou.value[2]?.startTime == null) {
		return '';
	} else if (buzhou.value[2]?.endTime == null) {
		return `${buzhou.value[2]?.startTime}`;
	} else {
		return `${buzhou.value[2]?.startTime} ${buzhou.value[2]?.endTime}`;
	}
};
const getDescription3 = () => {
	if (buzhou.value[3]?.startTime == null) {
		return '';
	} else if (buzhou.value[3]?.endTime == null) {
		return `${buzhou.value[3]?.startTime}`;
	} else {
		return `${buzhou.value[3]?.startTime} ${buzhou.value[3]?.endTime}`;
	}
};
const getDescription4 = () => {
	if (buzhou.value[4]?.startTime == null) {
		return '';
	} else if (buzhou.value[4]?.endTime == null) {
		return `${buzhou.value[4]?.startTime}`;
	} else {
		return `${buzhou.value[4]?.startTime} ${buzhou.value[4]?.endTime}`;
	}
};
const getDescription5 = () => {
	if (buzhou.value[5]?.startTime == null) {
		return '';
	} else if (buzhou.value[5]?.endTime == null) {
		return `${buzhou.value[5]?.startTime}`;
	} else {
		return `${buzhou.value[5]?.startTime}`;
	}
};

// 查看明细
const chakanmingxi = (val: any) => {
	console.log('点击了查看明细', val);
	router.push({
		path: '/equipment_procurement/purchase',
		query: {
			shenqinghao: orders.value.shenqinghao,
		},
		state: { id: JSON.stringify(val) },
	});
};
// 编辑
const editIndex = ref(-1);
const handleEdit = (row: any) => {
	console.log('点击了编辑', row);
	editIndex.value = tableData.value.indexOf(row);
};
// 取消
const quxiao = () => {
	handleSearch();
	editIndex.value = -1;
};
const handleEnter = async (val: any) => {
	console.log('本行的数据', val);
	console.log('本行的数据', val.id);
	console.log('内容变成了', tableData.value[editIndex.value].applicationsNum);
	const data = {
		applicationsNum: tableData.value[editIndex.value].applicationsNum,
		id: val.id,
	};
	if (data.applicationsNum >= 0) {
		const response = await xiangqingbianji(data);
		console.log('编辑完点击了确认', response);
		if (response.success == true) {
			ElMessage.success({
				message: response.message,
				type: 'success',
			});
			editIndex.value = -1;
			handleSearch();
		} else {
			ElMessage.error({
				message: response.message,
				type: 'error',
			});
		}
	} else {
		ElMessage.error({
			message: '请输入正确数量',
			type: 'error',
		});
	}
};
// 图表
const getIcon = (item: any) => {
	if (item === 1) {
		return SuccessFilled;
	} else if (item === 0) {
		return IconExample;
	} else {
		return CircleCheck;
	}
};
const chehuiId = ref('');
const handleDelete = async (row: any) => {
	// tableData.value.splice(tableData.value.indexOf(row), 1)
	console.log('点击了撤回', row);
	chehuiId.value = row.id;
	centerDialogVisible.value = true;
	// const data = {
	// 	id: row.id,
	// 	type: '1',
	// };
	// const response = await xiangqingchehui(data);
	// console.log('撤回返回的数据', response);
	// ElMessage.success({
	// 	message: response.message,
	// 	type: 'success',
	// });
};
const querenchehui = async () => {
	centerDialogVisible.value = false;
	const data = {
		id: chehuiId.value,
		type: '1',
	};
	const response = await xiangqingchehui(data);
	console.log('撤回返回的数据', response);
	if (response.success == false) {
		ElMessage.error({
			message: response.message,
			type: 'error',
		});
	} else if (response.success == true) {
		ElMessage.success({
			message: '已提交撤回申请，待厂商审批',
			type: 'success',
		});
	}
};
const route = useRoute();
const data = ref();
const loading = ref(false);
const handleSearch = async () => {
	let data = {
		id: orders.value.id,
	};

	const response = await xiangxinxi(data);
	console.log('详情数据', response.data);
	orders.value.zhuangtai = response.data.orderStatus;
	orders.value.shenqinghao = response.data.purchaseNum;
	orders.value.fukuanfangshi = response.data.paymentMethod;
	orders.value.nianfei = response.data.purchaseMonth;
	orders.value.pinpai = response.data.brand;
	orders.value.shenqing = response.data.applicationTime;
	orders.value.moshi = response.data.purchasingPattern;
	orders.value.daqu = response.data.regionId;
	orders.value.guige = response.data.devSpecification;
	orders.value.changshang = response.data.manufacturer;
	orders.value.xuqiuliang = response.data.demandNum;
	orders.value.daysOverdue = response.data.daysOverdue;
	orders.value.orderAmount = response.data.orderAmount;
	orders.value.fineFees = response.data.fineFees;
	handleSearch1();
};
const selectApi = async () => {
	searchData.value.id = orders.value.id;
	const response = await xiangqing(searchData.value);
	tableData.value = response.data;
};
const handleSearch1 = async () => {
	loading.value = true;
	searchData.value.id = orders.value.id;
	const res2 = await schedule(orders.value.id);
	buzhou.value = res2.data;
	await selectApi();
	loading.value = false;
};
onBeforeMount(() => {
	console.log('接收参数id 订单号', route.query.id);
	orders.value.id = route.query.id;
});
onMounted(async () => {
	const userInfo = JSON.parse(localStorage.getItem('system-management-page:userInfo'));

	const { data } = await getAllDepartmentsByRegion(userInfo.regionId);
	departmentList.value = data;
	handleSearch();
});
const toDetail = () => {
	router.push({
		path: '/warehouse',
	});
};
</script>
<style lang="scss" scoped>
.table-box {
	max-height: 350px;
	overflow-y: scroll;
}
.bg {
	margin: 0;
	color: #000000;
}
.box {
	padding: 14px;
}

.header-top {
	display: flex;
}

.header2 {
	margin-left: 10px;
}

.header-main {
	display: flex;
}

.header-left {
	width: 60%;
	padding: 15px 0;
}

.header-left1 {
	margin-top: 10px;
	display: flex;
}

.header-left1 > p {
	width: 20%;
	font-size: 12px;
}

.header-left1 > p:nth-child(4) {
	width: 40%;
	font-size: 12px;
}

.header-left2 {
	margin-top: 10px;
	display: flex;
}

.header-left2 > p {
	width: 20%;
	font-size: 12px;
}

.header-left2 > p:nth-child(2) {
	width: 40%;
	font-size: 12px;
}

.header-right {
	width: 40%;
	display: flex;
}

.header-right div:nth-child(1) {
	width: 20%;
}

.header-right div:nth-child(2) {
	width: 40%;
}

.header-right div:nth-child(3) {
	width: 40%;
}

.header-right div p:nth-child(1) {
	font-size: 12px;
	text-align: right;
}

.header-right div p:nth-child(2) {
	height: 50px;
	line-height: 50px;
	font-size: 30px;
	text-align: right;
}

.lcjd {
	margin-top: 10px;
	border-radius: 8px;
}

.lcjd > div {
	padding: 10px 20px;
}

.lcjd > div:nth-child(1) {
	border-bottom: 1px solid #f0f1f5;
}

.lcjd > div:nth-child(2) {
	padding: 60px 0;
}

.cgdd {
	margin-top: 10px;
	border-radius: 8px;
}

.cgdd > div {
	padding: 10px 20px;
}

.cgdd > div:nth-child(1) {
	border-bottom: 1px solid #f0f1f5;
}
.rzzl {
	margin-top: 10px;
	background-color: white;
	border-radius: 8px;
}
.rzzl > div {
	padding: 10px 20px;
}

.rzzl > div:nth-child(1) {
	border-bottom: 1px solid #f0f1f5;
}
:deep(.cgdd .cell) {
	text-align: center;
	padding: 0 7px;
}
.blue-link {
	padding: 10px 20px;
	// background-color: #23a8f2;
	color: #23a8f2;
	border-radius: 10px;
	cursor: pointer;
}
.blue-link2 {
	padding: 10px 10px;
	// background-color: #23a8f2;
	color: #23a8f2;
	border-radius: 10px;
	cursor: pointer;
}
.blue-link1 {
	padding: 10px 20px;
	// background-color: #ca1316;
	color: #ca1316;
	border-radius: 10px;
	cursor: pointer;
}
:deep(.el-step.is-center .el-step__description) {
	padding-left: 28%;
	padding-right: 28%;
}
:deep(.el-table th.el-table__cell.is-leaf) {
	background-color: #fff7f7;
}
:deep(.el-button--large) {
	width: 50px;
}
.tc {
	text-align: center;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
