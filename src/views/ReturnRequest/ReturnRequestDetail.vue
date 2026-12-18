<template>
	<div class="pd">
		<el-card>
			<template #header>
				<div class="title">基础信息</div>
			</template>
			<div class="top-content">
				<div class="top-content-row">
					<div class="top-content-item-f">
						<label>退机申请单号:</label>
						{{ detailData.serialNumber }}
					</div>
					<div class="top-content-item-f">
						<label>收押模式:</label>
						{{ detailData?.depositType == 0 ? '全押' : detailData.depositType == 1 ? '减押' : detailData.depositType == 2 ? '免减押' : '' }}
					</div>
					<div class="top-content-item-f">
						<label>营业所:</label>
						{{ detailData.officeName }}
					</div>
					<div class="top-content-item-f">
						<label>退机原因:</label>
						{{ returnRequestReasonEnum.Status[detailData.reason] }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>单据状态:</label>
						{{ returnRequestStatusEnum.Status[detailData.status] }}
					</div>
					<div class="top-content-item">
						<label>战区:</label>
						{{ detailData.regionName }}
					</div>
					<div class="top-content-item">
						<label>申请人:</label>
						{{ detailData.applyName }}
					</div>
					<div class="top-content-item">
						<label>营业部E站编号:</label>
						{{ detailData.warehouseVirtuallyCode }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>申请来源:</label>
						<span v-if="detailData.sourceType == 0">今麦郎-店主版</span>
						<span v-else-if="detailData.sourceType == 1">今麦郎-管理版</span>
						<span v-else-if="detailData.sourceType == 2">勤策</span>
						<span v-else-if="detailData.sourceType == 3">网点通</span>
					</div>
					<div class="top-content-item">
						<label>营业部:</label>
						{{ detailData.departmentName }}
					</div>
					<div class="top-content-item">
						<label>申请时间:</label>
						{{ detailData.applyTime }}
					</div>
					<div class="top-content-item">
						<label>营业部E站名称:</label>
						{{ detailData.warehouseVirtuallyName }}
					</div>
				</div>
			</div>
		</el-card>

		<el-card class="mt-20px">
			<template #header>
				<div class="title">客户信息</div>
			</template>
			<div class="top-content-base">
				<div class="top-content-base-item">
					<label>客户编号:</label>
					{{ detailData.customerCode }}
				</div>
				<div class="top-content-base-item">
					<label>签约人:</label>
					{{ detailData.contractName }}
				</div>
				<div class="top-content-base-item">
					<label>第一联系人:</label>
					{{ detailData.contactName }}
				</div>
				<!--        <div class="top-content-base-item">-->
				<!--          <label>退押账户姓名:</label>-->
				<!--          {{detailData.cardNumberName}}-->
				<!--        </div>-->
				<div class="top-content-base-item">
					<label>客户名称:</label>
					{{ detailData.customerName }}
				</div>
				<div class="top-content-base-item">
					<label>签约人电话:</label>
					{{ detailData.contractPhone }}
				</div>
				<div class="top-content-base-item">
					<label>第一联系人电话:</label>
					{{ detailData.contactPhone }}
				</div>
				<!--        <div class="top-content-base-item">-->
				<!--          <label>退押账号:</label>-->
				<!--          {{detailData.cardNumber}}-->
				<!--        </div>-->
				<div class="top-content-base-item">
					<label>客户地址:</label>
					{{ detailData.customerAddress }}
				</div>
				<div class="top-content-base-item">
					<label>身份证:</label>
					{{ detailData.idCardNumber }}
				</div>
				<div class="top-content-base-item">
					<label>省市区:</label>
					{{ detailData.province }} - {{ detailData.city }} - {{ detailData.district }}
				</div>
			</div>
		</el-card>

		<el-card class="mt-20px">
			<template #header>
				<div class="title">设备信息</div>
			</template>
			<div class="top-content">
				<div class="top-content-row">
					<div class="top-content-item">
						<label>品牌:</label>
						{{ detailData.deviceBrand }}
					</div>
					<div class="top-content-item">
						<label>设备属性:</label>
						{{ detailData.deviceType == 0 ? '全新机' : detailData.deviceType == 1 ? '次新机' : '' }}
					</div>
					<div class="top-content-item">
						<label>设备条码:</label>
						{{ detailData.assetCode }}
					</div>
				</div>
				<div class="top-content-row">
					<div class="top-content-item">
						<label>设备规格:</label>
						{{ detailData.deviceModel }}
					</div>
					<div class="top-content-item">
						<label>厂商:</label>
						{{ detailData.manufacturerName }}
					</div>
					<div class="top-content-item">
						<label>仓库名称:</label>
						{{ detailData.warehouseVirtuallyName }}
					</div>
				</div>
			</div>
		</el-card>

		<el-card class="mt-20px">
			<template #header>
				<div class="title">押金信息</div>
			</template>
			<div class="top-content">
        <div class="top-content-row">
				<div class="top-content-item" v-if="detailData.depositType == 0">
					<label>押金收据号:</label>
					{{ detailData.depositNumber }}
				</div>
				<div class="top-content-item">
					<label>押金:</label>
					{{ detailData.depositAmount }}
				</div>
          <div class="top-content-item" v-if="depositInfo">
            <label>退还方式:</label>
            {{ depositInfo.refundWay }}
          </div>
        </div>
        <div class="top-content-row" v-if="depositInfo">
          <div class="top-content-item">
            <label>退押银行卡号:</label>
            {{ depositInfo.creditCardNo }}
          </div>
          <div class="top-content-item">
            <label>银行卡开户行:</label>
            {{ depositInfo.bank }}
          </div>
          <div class="top-content-item">
            <label>持卡人姓名:</label>
            {{ depositInfo.name }}
          </div>

        </div>
        <div class="top-content-row" v-if="depositInfo">
          <div class="top-content-item">
            <label>持卡人身份证号:</label>
            {{ depositInfo.idCardNo }}
          </div>
          <div class="top-content-item">
            <label>退押签约:</label>
            {{ depositInfo.refundSignFlag }}
          </div>
          <div class="top-content-item">
            <label>退押签约文件:</label>
            <span v-if="depositInfo.refundSignFileUrl" class="link" @click="openURL(depositInfo.refundSignFileUrl)">下载</span>

          </div>
        </div>
        <div class="top-content-row" v-if="depositInfo">
          <div class="top-content-item">
            <label>退押金额:</label>
            {{ depositInfo.refundAmount }}
          </div>
          <div class="top-content-item">
            <label>罚款金额:</label>
            {{ depositInfo.fineAmount }}
          </div>
        </div>
			</div>
		</el-card>
		<el-tabs v-model="activeName" type="card" class="demo-tabs mt-20px">
			<el-tab-pane label="退机单" name="1">
				<el-table
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="returnNoteList"
					style="width: 100%"
					max-height="calc(100vh - 350px)"
					border
				>
					<el-table-column show-overflow-tooltip fixed prop="orderNo" label="退机单号" width="210" align="center">
						<template #default="{ row }">
							<span style="color: blue" class="underline cursor-pointer">
								<div class="link" @click="toDetail(row)">{{ row.orderNo }}</div>
							</span>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip fixed prop="status" label="工单状态" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip fixed prop="assetCode" label="设备条码" min-width="170" align="center" />
					<el-table-column show-overflow-tooltip prop="deviceAttribute" label="设备属性" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="80" align="center" />
					<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="manufacturer" label="厂商" min-width="80" align="center" />
					<el-table-column show-overflow-tooltip prop="shopCode" label="客户编号" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="shopName" label="客户名称" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="province" label="省" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="city" label="市" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="district" label="区县" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="shopAddress" label="客户地址" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="lon" label="经度" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="lat" label="纬度" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="signUserName" label="签约人" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="signUserPhone" label="签约人电话" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="applicationUserName" label="业务" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="applicationUserPhone" label="业务电话" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="officeUserName" label="所长" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="officeUserPhone" label="所长电话" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="deliveryUserName" label="配送员" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="deliveryUserPhone" label="配送员电话" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" min-width="210" align="center" />
					<el-table-column show-overflow-tooltip prop="virtuallyName" label="营业部E站名称" min-width="180" align="center" />
					<el-table-column show-overflow-tooltip prop="warehouseType" label="E站类型" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="belongTo" label="E站归属" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="serviceProviderName" label="服务商名称" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="applyTime" label="退机申请时间" min-width="200" align="center" />
					<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="200" align="center" />
					<el-table-column show-overflow-tooltip prop="assignTime" label="指派时间" min-width="200" align="center" />
					<el-table-column show-overflow-tooltip prop="workTime" label="作业时间" min-width="200" align="center" />
					<el-table-column show-overflow-tooltip prop="needFinishTime" label="需完工时间" min-width="200" align="center" />
					<el-table-column show-overflow-tooltip prop="finishTime" label="实际完工时间" min-width="200" align="center" />
					<el-table-column show-overflow-tooltip prop="workDuration" label="作业时长" min-width="140" align="center" />
					<el-table-column show-overflow-tooltip prop="deliveryFee" label="配送费" min-width="100" align="center" />
					<el-table-column show-overflow-tooltip prop="hasOverdue" label="是否逾期" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="forfeit" label="逾期扣款" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="settlementState" label="结算状态" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="settlementNo" label="费用结算单号" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="shouldPayFee" label="结算费用" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="areaDeptName" label="战区" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="partitionDeptName" label="大区" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="officeDeptName" label="营业所" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="type" label="工单类型" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="applyNo" label="申请单号" min-width="180" align="center" />
					<!-- <el-table-column
					show-overflow-tooltip prop="appearanceCheck" label="外观检查" min-width="150" align="center" /> -->
					<el-table-column show-overflow-tooltip prop="returnRemark" label="退机备注" min-width="150" align="center" />
				</el-table>
			</el-tab-pane>

			<el-tab-pane label="押金收据" name="2">
				<el-table
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="yaJiantableData"
					style="width: 100%"
					max-height="calc(100vh - 300px)"
					border
				>
					<el-table-column show-overflow-tooltip prop="contractNo" label="押金收据号" align="center" min-width="280"></el-table-column>
					<el-table-column show-overflow-tooltip prop="status" label="单据状态" align="center" min-width="120">
						<template #default="scope">
							<el-divider v-if="scope.row.documentStatusName == undefined" style="width: 20%; margin-left: 40%" />
							<span v-if="scope.row.documentStatusName == '待退押'" class="blue-link" @click="handleClickDocumentStatusName(scope.row)">{{
								scope.row.documentStatusName
							}}</span>
							<span v-else>{{ scope.row.documentStatusName }}</span>
						</template>
					</el-table-column>
					<el-table-column prop="receiptUrl" label="附件URL" align="center" show-overflow-tooltip min-width="200">
						<template #default="{ row }">
							<div class="link" @click="toUrl(row.receiptUrl)">{{ row.receiptUrl }}</div>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="contractName" label="签约人姓名" align="center" min-width="140"></el-table-column>
					<el-table-column show-overflow-tooltip prop="contractIdentNo" label="签约人身份证" align="center" min-width="220"></el-table-column>
					<el-table-column show-overflow-tooltip prop="depositType" label="收押类型" align="center" min-width="120">
						<template #default="{ row }">
							<div>{{ row.depositType == 0 ? '全押' : row.depositType == 1 ? '减押' : row.depositType == 2 ? '免减押' : '' }}</div>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="depositAmount" label="押金金额" align="center" min-width="120"></el-table-column>
					<el-table-column show-overflow-tooltip prop="depositTime" label="收押日期" align="center" min-width="240"></el-table-column>
					<el-table-column show-overflow-tooltip prop="returnDepositTime" label="退押日期" align="center" min-width="240"></el-table-column>
				</el-table>
			</el-tab-pane>
			<el-tab-pane label="审批历史" name="3">
				<el-card class="box-card">
					<el-steps :active="currentActive" align-center>
						<el-step class="tep-sbox" :title="item.status" v-for="(item, index) in activities" :key="index" :icon="SuccessFilled">
							<template v-slot:description>
								<div>
									{{ item.approveUserName }}
								</div>
								<div v-if="item.time">
									{{ item.time }} <span v-if="item.step !== 1">{{ '(用时: ' + getTime(item.duration) + ')' }}</span>
								</div>
								<div v-if="item.remark" class="desc-remark">审批意见：{{ item.remark }}</div>
							</template>
						</el-step>
					</el-steps>
				</el-card>
			</el-tab-pane>
		</el-tabs>
		<el-dialog v-model="tuiYaJiLuVisible" width="800" :title="tuiYaJiLuTitle" append-to-body draggable class="dialog-tuiYaJiLu">
			<div class="dialog-tuiYaJiLu-cen">
				<el-table
					border
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
					v-loading="loading"
					:data="tuiYaJiLuTableData"
					style="width: 100%"
					max-height="35vh"
				>
					<el-table-column show-overflow-tooltip type="index" label="序号" min-width="80" align="center"> </el-table-column>
					<el-table-column show-overflow-tooltip prop="createAt" label="退押日期" min-width="200" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.createAt }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="msg" label="银联备注" min-width="220" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.msg == undefined" style="width: 20%; margin-left: 40%" />
							<div style="white-space: pre-wrap">
								{{ scope.row.msg }}
							</div>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="measure" label="处理措施" min-width="220" align="center">
						<template #default="scope">
						<el-divider v-if="scope.row.measure == undefined" style="width: 20%; margin-left: 40%" />
							<div class="font-coler-row">
								{{ scope.row.measure }}
							</div>
						</template>
					</el-table-column>
				</el-table>
			</div>
			<template #footer>
				<span class="dialog-footer">
					<el-button type="primary" @click="clickZhbzfVisibleConfirm()"> 我知晓 </el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>

<script setup lang="ts">
import ReturnRequestStatusEnum from '/@/dictionaries/ReturnRequestStatusEnum';
import ReturnRequestReasonEnum from '/@/dictionaries/ReturnRequestReasonEnum';
import { Returnorderlist, shenpilishi, depositReceiptDetailsRefundReason } from '/@/api/cgsq';
import { fetchDeposit } from '/@/api/relocation';
import { Edit, SuccessFilled } from '@element-plus/icons-vue';
import { useRouter, useRoute } from 'vue-router';
const loading = ref(false);
const router = useRouter();
//基本信息
const detailData = ref<any>({});
const returnRequestStatusEnum = ReturnRequestStatusEnum;
const returnRequestReasonEnum = ReturnRequestReasonEnum;
const activeName = ref('1');
//退机单表格
const returnNoteList = ref([]);
//押金表格
const yaJiantableData = ref<Array<any>>([]);
// 审批步骤点
const currentActive = ref(0);
const tuiYaJiLuVisible = ref(false);
const tuiYaJiLuTableData = ref([]);
const tuiYaJiLuTitle = ref('');
const activities = ref<Array<any>>([]);
const getTime = (val: any) => {
	let h = parseInt(val / 60 / 60);
	let m = parseInt((val / 60) % 60);
	let s = parseInt(val % 60);
	//三元表达式 补零 如果小于10 则在前边进行补零 如果大于10 则不需要补零
	h = h < 10 ? '0' + h : h;
	m = m < 10 ? '0' + m : m;
	s = s < 10 ? '0' + s : s;
	// console.log('小时',  `${h}:${m}:${s}`)
	return `${h}:${m}:${s}`;
};
//   查询入库单列表
const fetchList = async () => {
	const params = {
		requestIds: [detailData.value.id],
	};
	const data = await Returnorderlist(params);
	returnNoteList.value = data.data.rows;
};
const depositInfo=ref({})
const getFetchDeposit = async () => {
	const data = await fetchDeposit(detailData.value.putInCode);
	yaJiantableData.value = data.data === null ? [] : [data.data];
  depositInfo.value=data.data
};
const getShenpilishi = async () => {
	const params = {
		processId: detailData.value.processId,
	};
	const data = await shenpilishi(params);
	activities.value = data.data;
	activities.value = activities.value.map((item, index) => {
		if (item.step === 1) {
			if (item.status === -1) {
				item.status = '已取消';
			} else if (item.status === 0) {
				item.status = '待审批';
			} else if (item.status === 1) {
				item.status = '审批中';
			} else if (item.status === 2) {
				currentActive.value = 1;
				item.status = '发起申请';
			} else if (item.status === 3) {
				item.status = '未通过';
			}
		} else {
			if (item.status === -1) {
				item.status = '已取消';
			} else if (item.status === 0) {
				item.status = '待审批';
			} else if (item.status === 1) {
				item.status = '审批中';
			} else if (item.status === 2) {
				currentActive.value = index + 1;
				item.status = '已通过';
			} else if (item.status === 3) {
				item.status = '未通过';
			}
		}
		return item;
	});
};
const toUrl = (url: string) => {
	window.open(url);
};
const toDetail = (row: any) => {
	// localStorage.setItem('advertisingItem', JSON.stringify(row));
	router.push({
		path: '/Tickets/Returnorder',
		query: {
			orderNo: row.orderNo,
		},
	});
};
onMounted(() => {
	fetchList();
	getFetchDeposit();
	getShenpilishi();
});
onBeforeMount(() => {
	detailData.value = JSON.parse(localStorage.getItem('returnItem'));
	console.log(detailData.value);
});
const handleClickDocumentStatusName = (row: any) => {
	const params = {
		merOrderId: row.merOrderId,
	};
	depositReceiptDetailsRefundReason(params).then((res) => {
		tuiYaJiLuVisible.value = true;
		tuiYaJiLuTableData.value = res.data;
		tuiYaJiLuTitle.value = '退押记录 — ' + row.contractNo;
	});
};
const clickZhbzfVisibleConfirm = () => {
	tuiYaJiLuVisible.value = false;
	tuiYaJiLuTableData.value = [];
	tuiYaJiLuTitle.value = '';
};
const handleClick = (e: any) => {
	console.log(e);
};
const openURL=(url:string)=>{
  window.open(url)
}
</script>

<style scoped lang="scss">
.el-link-style {
	color: blue;
}
.pd {
	padding: 20px;
}
.top-content {
	border-radius: 7px;
	flex-wrap: wrap;
	&-item {
		width: 20%;
		font-size: 14px;
		margin: 15px;
		display: inline-block;
	}
	&-item-f {
		width: 20%;
		font-size: 14px;
		margin: 0px 15px 15px 15px;
		display: inline-block;
	}
}
.title {
	font-size: 18px;
	font-weight: bold;
}
.top-content-base {
	display: flex;
	justify-content: flex-start;
	align-content: center;
	border-radius: 7px;
	flex-wrap: wrap;
	&-item {
		width: 20%;
		font-size: 14px;
		margin: 15px;
	}
	&-item-f {
		width: 20%;
		font-size: 14px;
		margin: 0 15px 15px 15px;
	}
}
.demo-tabs {
	font-size: 18px;
}
label {
	color: #6c7380;
	margin-right: 3px;
}
:deep(.el-tabs__item.is-active) {
	background-color: #bb1b1b; /* 修改背景颜色 */
	color: white;
}
:deep(.el-card.is-always-shadow) {
	box-shadow: none !important;
}
:deep(.el-card) {
	border: 0 !important;
}
:deep(.el-tabs--card > .el-tabs__header) {
	border: none !important;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
<style>
.el-dialog__header.show-close {
	border-bottom: 1px solid #dcdfe6;
}
.dialog-tuiYaJiLu .el-dialog__footer {
	text-align: center !important;
}
</style>
