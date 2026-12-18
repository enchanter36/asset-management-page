<template>
	<div class="pd">
		<div class="fb">
			<div class="w60">
				<el-card>
					<template #header>
						<div class="title">基础信息</div>
					</template>
					<div class="top-content">
						<div class="top-content-row">
							<div class="top-content-item-f">
								<label>投放申请单号:</label>
								{{ detailData.serialNumber }}
							</div>
							<div class="top-content-item-f">
								<label>收押模式:</label>
								{{ detailData.depositType == 0 ? '全押' : detailData.depositType == 1 ? '减押' : detailData.depositType == 2 ? '免减押' : '' }}
							</div>
							<div class="top-content-item-f">
								<label>营业所:</label>
								{{ detailData.officeName }}
							</div>
						</div>
						<div class="top-content-row">
							<div class="top-content-item">
								<label>单据状态:</label>
								{{ detailData.status === 0 ? '新建' : adverDocumentStatusEnum.Status[detailData.status] }}
							</div>
							<div class="top-content-item">
								<label>战区:</label>
								{{ detailData.regionName }}
							</div>
							<div class="top-content-item">
								<label>申请人:</label>
								{{ detailData.applyName }}
							</div>
						</div>
						<div class="top-content-row">
							<div class="top-content-item">
								<label>申请来源:</label>
								<span v-if="detailData.sourceType == 0">今麦郎-管理版</span>
								<span v-else-if="detailData.sourceType == 1">勤策</span>
								<span v-else-if="detailData.sourceType == 2">网点通</span>
							</div>
							<div class="top-content-item">
								<label>营业部:</label>
								{{ detailData.departmentName }}
							</div>
							<div class="top-content-item">
								<label>申请时间:</label>
								{{ detailData.createAt }}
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
						
<!--						<div class="top-content-base-item">-->
<!--							<label>联系人:</label>-->
<!--							{{ detailData.contactName }}-->
<!--						</div>-->

						<div class="top-content-base-item">
							<label>客户名称:</label>
							{{ detailData.customerName }}
							<span style="margin-left: 5px; color: #bb1b1b; cursor: pointer" @click="toImgDetail(1)" v-if="detailData.businessLicense">查看</span>
						</div>
						
<!--						<div class="top-content-base-item">-->
<!--							<label>联系人电话:</label>-->
<!--							{{ detailData.contactPhone }}-->
<!--						</div>-->

						<div class="top-content-base-item">
							<label>客户地址:</label>
							{{ detailData.customerAddress }}
						</div>
						<div class="top-content-base-item">
							<label>身份证:</label>
							{{ detailData.identNo }}
							<span style="margin-left: 5px; color: #bb1b1b; cursor: pointer" @click="toImgDetail(2)" v-if="detailData.idCardFront">查看</span>
						</div>
						<div class="top-content-base-item">
							<label>银行卡号:</label>
							{{ detailData.bankAccountNo }}
						</div>
						<div class="top-content-base-item">
							<label>省市区:</label>
							{{ detailData.province + '/' + detailData.city + '/' + detailData.district }}
						</div>
						<!--        <div class="top-content-base-item">-->
						<!--          <label>客户资质:</label>-->
						<!--          <span style="margin-left: 5px;color: #bb1b1b;cursor: pointer" @click="toImgDetail(3)" v-if="detailData.photoUrl">查看</span>-->
						<!--        </div>-->
						<div class="top-content-base-item">
							<label>经度:</label>
							{{ detailData.lon }}
						</div>
						<div class="top-content-base-item">
							<label>纬度:</label>
							{{ detailData.lat }}
						</div>
						<div class="top-content-base-item">
							<label>备注:</label>
							{{ detailData.photoNote }}
						</div>
<!--						<div class="top-content-base-item">-->
<!--							<label>店主账号:</label>-->
<!--							{{ detailData.customerUserAccount }}-->
<!--						</div>-->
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
							<!--          <div class="top-content-item">-->
							<!--            <label>厂商:</label>-->
							<!--            {{detailData.manufacturerName}}-->
							<!--          </div>-->
							<div class="top-content-item">
								<label>仓库编号:</label>
								{{ detailData.warehouseVirtuallyCode }}
							</div>
							<div class="top-content-item">
								<label>仓库名称:</label>
								{{ detailData.warehouseVirtuallyName }}
							</div>

						</div>
					</div>
				</el-card>
			</div>
			<el-card class="w40 ml-20px relative">
				<template #header>
					<div class="title">
						客户资质
						<span v-if="detailData.photoResult != null" :class="{ green: detailData.photoResult == 1, red: detailData.photoResult == 0 }">
							（{{ judge(detailData.photoResult) }}）
						</span>
					</div>
				</template>
				<el-carousel height="660px">
					<el-carousel-item v-for="item in photoUrlList" :key="item">
						<img v-if="item" :src="item" class="photoUrl" mode="aspectFit" />
					</el-carousel-item>
				</el-carousel>
				<div class="position-font">{{ detailData.photoResultDesc }}</div>
			</el-card>
		</div>

		<el-card class="mt-20px">
			<template #header>
				<div class="title">合约信息</div>
			</template>
			<div class="top-content">
				<div class="top-content-item">
					<label>合同号:</label>
					{{ detailData.contractNo }}
				</div>
				<div class="top-content-item" v-if="detailData.depositType == 0">
					<label>押金收据号:</label>
					{{ detailData.depositNumber }}
				</div>
				<div class="top-content-item">
					<label>押金:</label>
					{{ detailData.depositAmount }}
				</div>
				<div class="top-content-item">
					<label>纯度标准:</label>
					{{ detailData.objectDisplay }}%
				</div>
				<div class="top-content-item">
					<label>SKU标准:</label>
					{{ detailData.objectCategory }}
				</div>
				<div class="top-content-item">
					<label>签约人:</label>
					{{ detailData.contractName }}
				</div>
				<div class="top-content-item">
					<label>签约人电话:</label>
					{{ detailData.contractPhone }}
				</div>
        <div class="top-content-item">
					<label>店主账号:</label>
					{{ detailData.shopkeeperAccount }}
				</div>
			</div>
		</el-card>

		<el-tabs v-model="activeName" type="card" class="demo-tabs mt-20px">
			<el-tab-pane label="审批历史" name="1">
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
			
			<el-tab-pane label="借用合同" name="2">
				<el-table
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="tableData"
					style="width: 100%"
					max-height="calc(100vh - 300px)"
					border
				>
					<el-table-column show-overflow-tooltip prop="contractNo" label="合同编号" align="center" width="180"></el-table-column>
					<el-table-column show-overflow-tooltip prop="status" label="合同状态" align="center">
						<template #default="{ row }">
							{{ row.status == 0 ? '签署中' : row.status == 1 ? '已完成' : row.status == 2 ? '拒签' : '' }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="name" label="合同名称" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="url" label="附件URL" align="center" width="250">
						<template #default="{ row }">
							<div v-for="item in row.url.split(',')" class="link" @click="toUrl(item)" :key="item">{{ item }}</div>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="投放申请时上传的合同" align="center">
            <template #default>
              <div v-for="item in detailData.contractUrl.split(',')" class="link"  @click="toUrl(item)" :key="item">{{item}}</div>
            </template>
          </el-table-column>
					<el-table-column show-overflow-tooltip prop="lessor" label="甲方（出租方）" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="lessee" label="乙方（承租方）" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="contractName" label="签约人" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="contractPhone" label="签约人电话" align="center" width="130"></el-table-column>
					<el-table-column show-overflow-tooltip prop="signTime" label="客户签约时间" align="center" width="170"></el-table-column>
				</el-table>
			</el-tab-pane>
			<el-tab-pane label="押金收据" name="3">
				<el-table
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="tableData2"
					style="width: 100%"
					max-height="calc(100vh - 300px)"
					border
				>
					<el-table-column show-overflow-tooltip prop="contractNo" label="押金收据号" align="center" width="230"></el-table-column>
					<el-table-column show-overflow-tooltip prop="status" label="单据状态" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.documentStatusName == undefined" style="width: 20%; margin-left: 40%" />
							<span v-if=" scope.row.documentStatusName == '待退押'" class="blue-link" @click="handleClickDocumentStatusName(scope.row)" >{{ scope.row.documentStatusName }}</span>
							<span v-else>{{ scope.row.documentStatusName }}</span>
						</template>
					</el-table-column>
					<el-table-column prop="receiptUrl" label="附件URL" align="center" show-overflow-tooltip>
						<template #default="scope">
							<el-link class="el-link-style" :href="scope.row.receiptUrl" target="_blank" :underline="false">{{ scope.row.receiptUrl }}</el-link>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="contractName" label="签约人姓名" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="contractIdentNo" label="签约人身份证" align="center" width="180"></el-table-column>
					<el-table-column show-overflow-tooltip prop="depositType" label="收押类型" align="center">
						<template #default="{ row }">
							<div>{{ row.depositType == 0 ? '全押' : row.depositType == 1 ? '减押' : row.depositType == 2 ? '免减押' : '' }}</div>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="depositAmount" label="押金金额" align="center"></el-table-column>
					<el-table-column show-overflow-tooltip prop="depositTime" label="收押日期" align="center" width="170"></el-table-column>
					<el-table-column show-overflow-tooltip prop="returnDepositTime" label="退押日期" align="center" width="170"></el-table-column>
				</el-table>
			</el-tab-pane>
			<el-tab-pane label="装机单" name="4">
				<el-table
					:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
					:data="installedList"
					style="width: 100%"
					max-height="calc(100vh - 350px)"
					border
				>
					<el-table-column show-overflow-tooltip prop="orderNo" label="装机单号" width="240" align="center">
						<template #default="{row}">
							<span style="color: blue" class="underline cursor-pointer">
								<div class="link" @click="toDetail(row)">{{ row.orderNo }}</div>
							</span>
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="type" label="工单类型" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="status" label="工单状态" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="workTime" label="作业时间" min-width="170" align="center" />
					<el-table-column show-overflow-tooltip prop="applyNo" label="申请单号" min-width="180" align="center" />
					<el-table-column show-overflow-tooltip prop="areaDeptName" label="战区" min-width="190" align="center" />
					<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" min-width="150" align="center" />
					<!--          <el-table-column
				show-overflow-tooltip prop="manufacturer" label="厂商" min-width="80" align="center" />-->
					<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center" />
					<el-table-column show-overflow-tooltip prop="devSpecification" label="设备规格" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="newLevel" label="新旧分级" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="shopName" label="客户名称" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="shopCode" label="客户编码" min-width="150" align="center" />
					<el-table-column show-overflow-tooltip prop="shopAddress" label="客户地址" min-width="260" align="center" />
					<el-table-column show-overflow-tooltip prop="assignTime" label="指派时间" min-width="180" align="center" />
					<el-table-column show-overflow-tooltip prop="needFinishTime" label="需完工时间" min-width="180" align="center" />
					<el-table-column show-overflow-tooltip prop="finishTime" label="完工时间" min-width="180" align="center" />
					<el-table-column show-overflow-tooltip prop="settlementStatus" label="结算状态" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="businessAgentName" label="业代" min-width="80" align="center" />
					<el-table-column show-overflow-tooltip prop="businessAgentPhone" label="业代电话" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="devicellanagerName" label="设备管理员" min-width="130" align="center" />
					<el-table-column show-overflow-tooltip prop="devicellanagerPhone" label="设备管理员电话" min-width="160" align="center" />
					<el-table-column show-overflow-tooltip prop="deliveryTime" label="投放申请时间" min-width="170" align="center" />
					<el-table-column show-overflow-tooltip prop="installFee" label="装机费" min-width="100" align="center" />
					<el-table-column show-overflow-tooltip prop="installRemark" label="装机备注" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="hasOverdue" label="是否逾期" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="forfeit" label="逾期扣款" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="shouldPayFee" label="应结费用" min-width="120" align="center" />
					<el-table-column show-overflow-tooltip prop="province" label="省" min-width="80" align="center" />
					<el-table-column show-overflow-tooltip prop="city" label="城市" min-width="80" align="center" />
					<el-table-column show-overflow-tooltip prop="district" label="区/县" min-width="80" align="center" />
					<el-table-column show-overflow-tooltip prop="signUserName" label="签约人" min-width="90" align="center" />
					<el-table-column show-overflow-tooltip prop="signUserPhone" label="签约人电话" min-width="130" align="center" />
					<el-table-column show-overflow-tooltip prop="linkUserName" label="联系人" min-width="90" align="center" />
					<el-table-column show-overflow-tooltip prop="linkUserPhone" label="联系人电话" min-width="130" align="center" />
				</el-table>
			</el-tab-pane>
		</el-tabs>
		<el-image-viewer
			v-if="showImagePreview"
			:url-list="showsrcListref"
			hide-on-click-modal
			teleported
			@close="showImagePreview = false"
			style="z-index: 3000"
		>
		</el-image-viewer>
		<el-dialog
			v-model="tuiYaJiLuVisible"
			width="800"
			:title="tuiYaJiLuTitle"
			append-to-body
			draggable
			class="dialog-tuiYaJiLu"
			>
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
					<el-table-column
					show-overflow-tooltip type="index" label="序号" min-width="80" align="center"> </el-table-column>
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
import AdverDocumentStatusEnum from '/@/dictionaries/AdverDocumentStatusEnum';
import { shenpilishi, depositReceiptDetailsRefundReason } from '/@/api/cgsq';
import { fetchContract, fetchDeposit, putInApplyDeviceLoadingList, listEchoDeviceLoadingList } from '/@/api/relocation';
import { Edit, SuccessFilled } from '@element-plus/icons-vue';
import { useRouter, useRoute } from 'vue-router';
const router = useRouter();
const loading = ref(false);
// 审批步骤点
const currentActive = ref(0);
//单据字典
const adverDocumentStatusEnum = AdverDocumentStatusEnum;
//基本信息
const detailData = ref<any>({});
//合同表格
const tableData = ref<Array<any>>([]);
//借据表格
const tableData2 = ref<Array<any>>([]);
const activeName = ref('1');
//装机单表格
const installedList = ref([]);
const showImagePreview = ref(false);
//展示图片
const showsrcListref = ref<Array<any>>([]);
const activities = ref<Array<any>>([]);
const photoUrlList = ref([]);
const tuiYaJiLuVisible = ref(false)
const tuiYaJiLuTableData = ref([])
const tuiYaJiLuTitle = ref('')
onBeforeMount(() => {
	detailData.value = JSON.parse(localStorage.getItem('advertisingItem'));
	photoUrlList.value = detailData.value.photoUrl.split(',');
	console.log(detailData.value,123,detailData.value.contractUrl.split(','));
});
onMounted(async () => {
	if (detailData.value.loadingNo) {
		// const data: any = await putInApplyDeviceLoadingList({ orderNo: detailData.value.loadingNo, pageNum: 1, pageSize: 40 });
		const data: any = await listEchoDeviceLoadingList({ orderNo: detailData.value.loadingNo, pageNum: 1, pageSize: 40 });

		//  console.log('data', data.data)
		installedList.value = data.data.rows;
	}
	getFetchContract();
	getFetchDeposit();
	getShenpilishi();
	// Promise.all([
	//   fetchContract(detailData.value.code),
	//   fetchDeposit(detailData.value.code)
	// ]).then(x=>{
	//   const [{data:data2},{data:data3}]=x;
	//   tableData.value=[data2]
	//   tableData2.value=[data3]
	// })
});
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
const getFetchContract = async () => {
	const data = await fetchContract(detailData.value.code);
	tableData.value = data.data === null ? [] : [data.data];
	console.log('tableData.value', tableData.value);
};
const getFetchDeposit = async () => {
	const data = await fetchDeposit(detailData.value.code);
	tableData2.value = data.data === null ? [] : [data.data];
};
const getShenpilishi = async () => {
	console.log('detailData.value', detailData.value);
	const params = {
		processId: detailData.value.processId,
	};
	const data = await shenpilishi(params);
	console.log('data.data', data.data);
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
const handleClick = (e: any) => {
	console.log(e);
};
const toUrl = (url: string) => {
	window.open(url);
};
const toImgDetail = (type: number) => {
	showsrcListref.value = [];
	if (type == 1) {
		showsrcListref.value.push(detailData.value.businessLicense);
	} else if (type == 2) {
		showsrcListref.value.push(detailData.value.idCardFront);
		showsrcListref.value.push(detailData.value.idCardBack);
	} else if (type == 3) {
		showsrcListref.value.push(detailData.value.photoUrl);
	}
	showImagePreview.value = true;
};
const judge = (type: number) => {
	if (type == -1) {
		return '未知';
	} else if (type == 0) {
		return '未通过';
	} else if (type == 1) {
		return '通过';
	} else {
		return '';
	}
};
const toDetail = (row: any) => {
	// localStorage.setItem('advertisingItem', JSON.stringify(row));
	router.push({
		path: '/Tickets/Installedmachinelist',
		query: {
			orderNo: row.orderNo,
		},
	});
};
const handleClickDocumentStatusName = (row:any) => {
	const params = {
		merOrderId: row.merOrderId
	}
	depositReceiptDetailsRefundReason(params).then(res => {
		tuiYaJiLuVisible.value = true
		tuiYaJiLuTableData.value = res.data
		tuiYaJiLuTitle.value = '退押记录 — ' + row. contractNo
	})
}
const clickZhbzfVisibleConfirm = () => {
	tuiYaJiLuVisible.value = false
	tuiYaJiLuTableData.value = []
	tuiYaJiLuTitle.value = ''
}
</script>

<style scoped lang="scss">
@for $i from 1 through 100 {
	.w#{$i} {
		width: $i * 1% !important;
	}
}
.pd {
	padding: 20px;
}
.el-link-style {
	color: #0091ff !important;
	text-align: left !important;
}
.top-content {
	border-radius: 7px;
	flex-wrap: wrap;
	&-item {
		width: 28%;
		font-size: 14px;
		margin: 15px;
		display: inline-block;
	}
	&-item-f {
		width: 28%;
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
		width: 28%;
		font-size: 14px;
		margin: 15px;
	}
	&-item-f {
		width: 28%;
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
:deep(.el-step.is-center .el-step__description) {
	padding: 0 5% !important;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
.fb {
	display: flex;
	justify-content: space-between;
	align-items: stretch;
}
.photoUrl {
	width: 100%;
	height: 660px;
}
.relative {
	position: relative;
}
.position-font {
	position: absolute;
	top: 110px;
	left: 50%;
	transform: translateX(-50%);
	font-size: 22px;
	font-weight: bold;
	color: orange;
}
.green {
	color: #6dd400;
}
.red {
	color: #dd3f37;
}
.m15 {
	margin: 15px;
}
.tep-sbox {
}
.desc-remark {
	padding: 6px 10px;
	text-align: left;
	background: #efefef;
	color: #333333;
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