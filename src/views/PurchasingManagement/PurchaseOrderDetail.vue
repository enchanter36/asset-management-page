<template>
	<div class="pd">
		<div class="mb-14px p-10px text-20px font-bold">采购订单明细</div>
		<el-row class="pl-10px w-full" :gutter="10">
			<el-col :span="6">
				<el-card shadow="hover">
					<template #header>
						<div>
							<span>订单号: {{ detail.orderNum }}</span>
						</div>
					</template>
					<div class="col-1">
						<p>设备编号: {{ detail.assetCode }}</p>
						<p>单据状态: {{ detail.documentStateStr }}</p>
						<p>购买模式: {{ detail.buyingPattern }}</p>
						<p>采购年份: {{ detail.purchaseYear }}</p>
						<p>到货月份: {{ detail.arrivalMonth }}</p>
						<p>规格型号: {{ detail.devSpecification }}</p>
						<p>品牌: {{ detail.brand }}</p>
						<p>版本: {{ detail.version }}</p>
						<p>冰箱厂商: {{ detail.manufacturer }}</p>
						<p>战区: {{ detail.regionName }}</p>
						<p>大区: {{ detail.partitionName }}</p>
						<p>营业部: {{ detail.departmentName }}</p>
						<p>营业部E站编号: {{ detail.virtuallyCode }}</p>
						<p>营业部E站名称: {{ detail.virtuallyName }}</p>
						<p>E站类型: {{ detail.warehouseType }}</p>
						<p>E站归属: {{ detail.warehouseBelong }}</p>
						<p>收货人: {{ detail.consignee }}</p>
						<p>收货人电话: {{ detail.consigneeMobile }}</p>
						<p>E站地址: {{ detail.warehouseAddress }}</p>
						<p>备注: {{ detail.remark }}</p>
						<p>创建时间: {{ detail.createAt }}</p>
						<p>完成/取消时间: {{ detail.completeTime }}</p>
						<p>采购发货申请单号: {{ detail.shipmentOrderNo }}</p>
						<p>采购备产计划单号: {{ detail.stockUpPlanNo }}</p>
						<p>采购需求转化单号: {{ detail.transNo }}</p>
						<p>采购需求提报单号: {{ detail.applyNo }}</p>
						<p>ERP推送状态: {{ detail.erpPushStatus }}</p>
						<p>ERP推送时间: {{ detail.erpPushTime }}</p>
						<p>ERP推送失败日志: {{ detail.erpPushFailureLog }}</p>
					</div>
				</el-card>
			</el-col>
			<el-col :span="6">
				<el-row class="mb-10px">
					<el-card shadow="hover" class="!w-full">
						<template #header>
							<div class="flex justify-between">
								<span>厂商操作记录</span>
								<span>{{ detail.manufacturer }}</span>
							</div>
						</template>
						<el-table
							:cell-style="{ borderBottomColor: '#E1E1D8' }"
							:row-style="{ backgroundColor: '#F3F3E5' }"
							:header-cell-style="{ backgroundColor: '#f4e7d9', color: '#333333' }"
							:data="detail.manufacturerRecords"
							style="width: 100%"
						>
							<el-table-column min-width="50" type="index" label="序号" />
							<el-table-column prop="action" label="动作" />
							<el-table-column prop="createAt" label="操作时间" />
						</el-table>
					</el-card>
				</el-row>
				<el-row>
					<el-card shadow="hover" class="!w-full">
						<template #header>
							<div class="flex justify-between">
								<span>逾期交货罚款</span>
							</div>
						</template>
						<div class="col-1">
							<p>是否免罚: {{ detail.isImpunity }}</p>
							<p>是否逾期: {{ detail.isOverdue }}</p>
							<p>最晚到货日期: {{ detail.latestArrival }}</p>
							<p>实际到货日期: {{ detail.actualArrival }}</p>
							<p>逾期天数: {{ detail.actualDaysOverdue }}天</p>
							<p>罚款金额(元): {{ detail.forfeit }}</p>
							<p>ERP索赔单号: {{ detail.claimNo }}</p>
							<p>ERP索赔日期: {{ detail.claimDate }}</p>
							<p>ERP索赔取消日期: {{ detail.claimCancelDate }}</p>
							<p>免罚原因: {{ detail.impunityReason }}</p>
							<p>免罚附件:</p>
							<img
								:src="value"
								@click="previewImg(detail.warehousePhotos)"
								class="w-88px h-88px cursor-pointer mb-10px mr-10px"
								v-for="value in detail.impunityAttachment"
								:key="value"
							/>
							<p>免罚审批:</p>
						</div>
						<el-steps class="mt-10px" direction="vertical" :active="1">
							<el-step title="Step 1">
								<template #icon>
									<img src="@/assets/purchase-user.png" class="w-20px h-20px" alt="" />
								</template>
								<template #title>
									<div class="flex justify-between">
										<span>{{ detail.impunityApplyUserName }}</span>
										<span>{{ detail.impunityApplyTime }}</span>
									</div>
								</template>
								<template #description>
									<div class="mb-10px">发起申请</div>
								</template>
							</el-step>
							<el-step title="Step 2">
								<template #icon> <img src="@/assets/purchase-user.png" class="w-20px h-20px" alt="" /> </template>
								<template #title>
									<div class="flex justify-between">
										<span>{{ detail.impunityApproveUserName }}</span>
										<span>{{ detail.impunityApproveTime }}</span>
									</div>
								</template>
								<template #description>
									<div class="mb-10px">{{ detail.impunityReason }}</div>
								</template>
							</el-step>
						</el-steps>
					</el-card>
				</el-row>
			</el-col>
			<el-col :span="6">
				<el-row class="mb-10px">
					<el-card shadow="hover" class="!w-full">
						<template #header>
							<div class="flex justify-between">
								<span>发货/到货信息</span>
							</div>
						</template>
						<div class="col-1">
							<p>发货单号: {{ detail.invoiceNo }}</p>
							<p>发货时间: {{ detail.deliveryTime }}</p>
							<p>设备编号: {{ detail.assetCode }}</p>
							<p>到货时间: {{ detail.actualArrival }}</p>
							<p>到货地址: {{ detail.arrivalLocation }}</p>
							<p>与仓库位置偏差(米): {{ detail.deviation }}</p>
						</div>
						<div class="mt-10px">
							<div class="">
								<div class="mb-10px">仓库照片</div>
								<img
									@click="previewImg(detail.warehousePhotos)"
									class="w-88px h-88px cursor-pointer mb-10px mr-10px"
									v-for="item in detail.warehousePhotos"
									:key="item"
									:src="item"
									alt=""
								/>
							</div>
							<div class="">
								<div class="mb-10px">冰箱照片</div>
								<img
									@click="previewImg(detail.goodsPhotos)"
									class="w-88px h-88px cursor-pointer mb-10px mr-10px"
									v-for="item in detail.goodsPhotos"
									:key="item"
									:src="item"
									alt=""
								/>
							</div>
							<div class="">
								<div class="mb-10px">签收单照片</div>
								<img
									@click="previewImg(detail.deliveryReceiptPhotos)"
									class="w-88px h-88px cursor-pointer mb-10px mr-10px"
									v-for="item in detail.deliveryReceiptPhotos"
									:key="item"
									:src="item"
									alt=""
								/>
							</div>
						</div>
					</el-card>
				</el-row>
				<el-row>
					<el-card shadow="hover" class="!w-full">
						<template #header>
							<div class="flex justify-between">
								<span>费用结算</span>
							</div>
						</template>
						<div class="col-1">
							<p>付款单号: {{ detail.paymentNo }}</p>
							<p>付款状态: {{ detail.paymentState }}</p>
							<p>付款时间: {{ detail.paymentTime }}</p>
							<p>付款含税金额(元): {{ detail.paymentAmountWithTax }}</p>
							<p>采购含税价格(元): {{ detail.purchaseAmountWithTax }}</p>
							<p>采购合同编号: {{ detail.purchaseContractNo }}</p>
							<p>卡片编码: {{ detail.cardCode }}</p>
							<p>转固日期: {{ detail.hardeningTime }}</p>
							<p>物料编码: {{ detail.materialCode }}</p>
							<p>结算中心编号: {{ detail.settlementCenterCode }}</p>
							<p>结算中心名称: {{ detail.settlementCenterName }}</p>
							<p>成本中心编号: {{ detail.costCenterCode }}</p>
							<p>成本中心名称: {{ detail.costCenterName }}</p>
						</div>
					</el-card>
				</el-row>
			</el-col>
			<el-col :span="6">
				<el-row class="mb-10px">
					<el-card shadow="hover" class="!w-full">
						<template #header>
							<div class="flex justify-between">
								<span>验收信息</span>
							</div>
						</template>
						<div class="col-1">
							<p>入库单号: {{ detail.stockInNo }}</p>
							<p>验收时间: {{ detail.acceptanceTime }}</p>
							<p>仓管姓名: {{ detail.consignee }}</p>
							<p>仓管电话: {{ detail.consigneeMobile }}</p>
							<p>收货确认人: {{ detail.receiverAckName }}</p>
							<p>收货确认时间: {{ detail.receiverAckTime }}</p>
						</div>
					</el-card>
				</el-row>
				<el-row>
					<el-card shadow="hover" class="!w-full">
						<template #header>
							<div class="flex justify-between">
								<span>订单取消</span>
							</div>
						</template>
						<div class="col-1">
							<p>取消状态: {{ detail.cancelStatus }}</p>
							<p>申请人: {{ detail.cancelApplyName }}</p>
							<p>申请时间: {{ detail.cancelApplyTime }}</p>
							<p>取消原因: {{ detail.cancelReason }}</p>
							<p>取消附件:</p>
							<img
								:src="item"
								v-for="item in detail.cancelAttachment"
								:key="item"
								alt=""
								class="w-80px h-140px mr-10px mb-10px cursor-pointer"
								@click="preview(item)"
							/>
							<p>取消审批:</p>
						</div>
						<el-steps class="mt-10px" :active="currentActive">
							<el-step
								class="tep-sbox"
								:title="item.status"
								v-for="(item, index) in detail.cancelApproveHistoryVos"
								:key="index"
								:icon="SuccessFilled"
							>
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
				</el-row>
			</el-col>
		</el-row>
		<el-image-viewer
			v-if="showImagePreview"
			:url-list="imgList"
			hide-on-click-modal
			teleported
			@close="showImagePreview = false"
			style="z-index: 3000"
		>
		</el-image-viewer>
	</div>
</template>

<script setup name="采购订单明细" lang="ts">
import { fetchOrderDetailApi } from '/@/api/newPurchasingManagement';
import { SuccessFilled } from '@element-plus/icons-vue';

const route = useRoute();
const detail = ref<any>({ manufacturerRecords: [] });
const currentActive = ref(0);
const showImagePreview = ref(false);
const imgList = ref<Array<any>>([]);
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

const fetchDetail = async () => {
	const { data } = await fetchOrderDetailApi(route.params.id);
	detail.value = data;
	detail.value.cancelApproveHistoryVos = detail.value.cancelApproveHistoryVos.map((item, index) => {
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
fetchDetail();

const preview = (url: string) => {
	window.open(url);
};

// @ApiModelProperty("审批状态(-1->已取消;0->待审批;1->审批中;2->审批通过;3->审批不通过)")
const statusName = computed(() => {
	if (detail.value.status) {
		if (detail.value.status === -1) {
			return '已取消';
		} else if (detail.value.status === 0) {
			return '待审批';
		} else if (detail.value.status === 1) {
			return '审批中';
		} else if (detail.value.status === 2) {
			return '审批通过';
		} else if (detail.value.status === 3) {
			return '审批不通过';
		}
	}
});

const previewImg = (url: [string]) => {
	imgList.value = url;
	showImagePreview.value = true;
};
</script>

<style scoped lang="scss">
.col-1 p {
	margin-bottom: 5px;
}
.col-1 p:last-child {
	margin-bottom: 0px;
}
</style>
