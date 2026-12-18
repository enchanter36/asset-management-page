<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">待办中心</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="18">
					<el-select v-model="listQuery.type" class="m-1 select-width" clearable placeholder="确认类型" @change="changeType">
						<el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-input v-model="listQuery.code" class="input-width m-1" clearable placeholder="搜索单号" />
					<el-button type="primary" class="m-1" @click="clickSearch()">查询</el-button>
					<el-button type="info" class="m-1" @click="clickResetButton()">重置</el-button>
				</el-col>
				<el-col :span="8" align="right"> </el-col>
			</el-row>
		</PageMain>
		<div class="tabs-box">
			<div class="tabs-item" @click="clickSelected('待确认')">
				<div>
					<span class="label">待确认</span><span class="value"> ({{ DaiTotal }})</span>
				</div>
				<div v-if="selected === 0" class="hengxian"></div>
			</div>
			<div class="tabs-item" @click="clickSelected('已确认')">
				<div>
					<span class="label">已确认</span><span class="value"> ({{ YiTotal }})</span>
				</div>
				<div v-if="selected === 1" class="hengxian"></div>
			</div>
		</div>
		<div class="card-box">
			<el-card class="box-card" v-for="(item, index) in tableList" :key="index">
				<template #header>
					<div class="row-box">
						<div class="col-left">
							<div class="left-col-dan">
									
								<span class="lable">{{ item.type !== 5 && item.type !== 7 ? '单号：' : item.type === 5 ? '发货单:' : '维修单号:' }}</span
								><span class="value">{{ item.businessCode }}</span>
								<span v-if="item.type === 99 " class="action action-bg-2">{{ item.name }}</span>
								<span v-if="item.type === 7 " class="lable ml-2">维修申请单号</span>
								<span v-if="item.type === 7 "  class="value">{{ item.businessData.requestNum }}</span>
								<span
									v-if="item.action === 1 || item.action === 2 || item.action === 3 || item.action === 4 || item.action === 5 || item.action === 6"
									class="action"
									:class="item.action === 1 ? 'action-bg-1' : item.action === 2 ? 'action-bg-2' : item.action === 3 ? 'action-bg-3' : 'action-bg'"
									>{{
										item.action === 1
											? '装机工单'
											: item.action === 2
											? '退机工单'
											: item.action === 3
											? '调拨工单'
											: item.action === 4
											? '检测工单'
											: item.action === 5
											? '清洁包装工单'
											: item.action === 6
											? '外观翻新工单'
											: ''
									}}</span
								>
							</div>
							<div class="left-col" v-if="item.type === 5">
								<span class="lable">总台数：</span><span class="value" v-if="item.businessData.vos">{{ item.businessData.vos.length }}台</span
								><span class="button" @click="lookLateOrderDetails(item)">(查看逾期订单详情)</span>
							</div>
							
						</div>
						<div class="col-fujian" v-if="item.type === 5">
							<span class="lable">附件: </span><span v-if="item.businessData.fileUrls" class="button" @click="clickyulanImageurl(item.businessData.fileUrls, '免罚附件')">查看</span><span v-else>--</span>
						</div>
						<div class="col-right" v-if="item.type === 5">
							申请免罚金额 <span class="danwei">￥</span><span class="value">{{ item.businessData.overdueAmount }}</span>
						</div>
						
					</div>
					<img class="img-box" :src="getImg(item.type)" alt="" />
				</template>
				<div class="content">
					<div class="content-left" v-if="item.type === 0">
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">仓库名称：</span><span class="value">{{ item.businessData.warehouse_0 }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">厂商：</span><span class="value">{{ item.businessData.manufacturer }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">仓管：</span><span class="value">{{ item.businessData.user_0.name }}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">仓库地址：</span><span class="value">{{ item.businessData.warehouse_0_address }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">总台数：</span><span class="value">{{ item.businessData.deviceNum }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">仓管电话：</span><span class="value">{{ item.businessData.user_0.mobile }}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">发货时间：</span><span class="value">{{ item.businessData.deliveryDate }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">到货时间：</span><span class="value">{{ item.businessData.arrivalDate }}</span></el-col
							>
							<el-col class="col-box" :span="8"></el-col>
						</el-row>
					</div>
					<div class="content-left" v-if="item.type === 1">
						<!-- 销案 -->
						<!-- 装机 -->
						<div v-if="item.action === 1 || item.action === 2">
							<h3>申请信息</h3>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">类型：</span><span class="value">{{ item.action === 1 ? '投放' : item.action === 2 ? '退机' : '' }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">申请单号：</span><span class="value">{{ item.businessData.applyNo }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">申请时间：</span><span class="value">{{ item.businessData.applyTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">组织：</span><span class="value">{{ item.businessData.applyOfficeName + '-' + item.businessData.applyDepartmentName + '-' + item.businessData.applyPartitionName + '-' + item.businessData.applyRegionName }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">门店: </span><span class="value">{{ item.businessData.applyShopCode + item.businessData.applyShopName }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">渠道：</span><span class="value">{{ item.businessData.applyChannel ? item.businessData.applyChannel : '--' }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">签约人：</span><span class="value">{{ item.businessData.applySignerName +  (item.businessData.applySignerTelephone ? item.businessData.applySignerTelephone : '')}}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">地址：</span><span class="value">{{ item.businessData.applyShopAddress }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">联系人:</span><span class="value">{{ item.businessData.applyLinkUserName + item.businessData.applyLinkTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">业代：</span><span class="value">{{ item.businessData.applyAgentName + item.businessData.applyAgentTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">所长：</span><span class="value">{{ item.businessData.applyChargeName + item.businessData.applyChargeTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="8" v-if="item.action === 1"
									><span class="lable">门店资质：</span><span @click="clickyulanImageurl(item.businessData.applyPhotoUrls,'门店资质')" class="button">(查看照片)</span></el-col
								>
								<el-col class="col-box" :span="8" v-if="item.action === 2"
									><span class="lable">冰箱陈列(近三天)：</span><span v-if="item.businessData.recentPhotoInfos.length > 0" @click="clickFangDaButton(item.businessData)" class="button">(查看照片)</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">品牌：</span><span class="value">{{ item.businessData.brand  }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">型号：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">设备属性：</span><span class="value">{{ item.businessData.devAttribute }}</span></el-col
								>
								<el-col class="col-box" :span="8" v-if=" item.action === 2"
									><span class="lable">设备条码：</span><span class="value">{{ item.businessData.assetCode }}</span></el-col
								>
								<el-col class="col-box" :span="8" v-else
									><span class="lable">设备条码：</span><span class="value">{{ '--' }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">押金:</span><span class="value">{{ item.businessData.depositAmount ? item.businessData.depositAmount + '元' : '--' }}</span></el-col
								>
							</el-row>
							<h3>销案信息</h3>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">配送单号:</span><span class="value">{{ item.businessData.orderNo }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">创建时间：</span><span class="value">{{ item.businessData.createTime }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">E站：</span><span class="value">{{ item.businessData.warehouseVirtuallyCode +  item.businessData.warehouseVirtuallyName }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">费用:</span><span class="value">{{ item.businessData.settleAmount ? item.businessData.settleAmount + '元' : '--' }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">申请人：</span><span class="value">{{ item.businessData.creatorName + item.businessData.creatorTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">申请时间：</span><span class="value">{{ item.businessData.requisitionTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">销案原因：</span><span class="value">{{ item.businessData.reason }}</span></el-col
								>
							</el-row>
							<el-row class="row-box" v-if="selected === 1">
								<el-col class="col-box" :span="5"
									><span class="lable">确认人:</span><span class="value">{{ item.businessData.confirmName}}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">确认结果：</span><span class="value">{{ item.businessData.confirmResult  }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">确认时间：</span><span class="value">{{ item.businessData.confirmTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									></el-col
								>
							</el-row>
						</div>
						<!-- <div v-if="item.action === 1">
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">客户：</span><span class="value">{{ item.businessData.shop_0.shopName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">地址：</span><span class="value">{{ item.businessData.shop_0.address }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">仓库：</span><span class="value">{{ item.businessData.warehouse_0 }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">签约人：</span><span class="value">{{ item.businessData.contractor_0.name }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">签约人电话：</span
									><span class="value" v-if="item.businessData.contractor_0.mobile">{{ item.businessData.contractor_0.mobile }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
						</div> -->
						<!-- 退机 -->
						<!-- <div v-if="item.action === 2">
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备条码：</span><span class="value">{{ item.businessData.assetCode }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">品牌：</span><span class="value">{{ item.businessData.brand }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">规格：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">联系人：</span><span class="value">{{ item.businessData.linkUserName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">联系人电话：</span
									><span class="value" v-if="item.businessData.linkTelephone">{{ item.businessData.linkTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">门店地址：</span><span class="value">{{ item.businessData.shop_0.address }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
						</div> -->
						<!-- 调拨 -->
						<div v-if="item.action === 3">
							<h3>申请信息</h3>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">类型：</span><span class="value">{{ '调拨' }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">申请单号：</span><span class="value">{{ item.businessData.applyNo }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">申请时间：</span><span class="value">{{ item.businessData.applyTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">申请数量：</span><span class="value">{{ item.businessData.applicationsNum + '台' }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">调出仓库：</span><span class="value">{{ item.businessData.outWarehouseVirtuallyCode +  item.businessData.outWarehouseVirtuallyName }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">调出组织：</span><span class="value">{{ item.businessData.applyOutDepartmentName + item.businessData.applyOutPartitionName + item.businessData.applyOutRegionName }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">调出仓库：</span><span class="value">{{ item.businessData.inWarehouseVirtuallyCode +  item.businessData.inWarehouseVirtuallyName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">调出组织：</span><span class="value">{{ item.businessData.applyInDepartmentName + item.businessData.applyInPartitionName + item.businessData.applyInRegionName}}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="24"
									><span class="lable">申请原因：</span><span class="value">{{ item.businessData.applyReason}}</span></el-col
								>
								
							</el-row>
							<h3>销案信息</h3>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">品牌:</span><span class="value">{{ item.businessData.brand }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">型号：</span><span class="value">{{ item.businessData.devSpecification  }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">设备属性：</span><span class="value">{{ item.businessData.devAttribute }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">数量：</span><span class="value">{{ item.businessData.applyNum + '台' }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">配送单号:</span><span class="value">{{ item.businessData.orderNo }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">创建时间：</span><span class="value">{{ item.businessData.createTime }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">E站：</span><span class="value">{{ item.businessData.warehouseVirtuallyCode +  item.businessData.warehouseVirtuallyName }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">费用:</span><span class="value">{{ item.businessData.settleAmount ? item.businessData.settleAmount + '元' : '--' }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">申请人：</span><span class="value">{{ item.businessData.creatorName + item.businessData.creatorTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">申请时间：</span><span class="value">{{ item.businessData.requisitionTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">销案原因：</span><span class="value">{{ item.businessData.reason }}</span></el-col
								>
							</el-row>
							<el-row class="row-box" v-if="selected === 1">
								<el-col class="col-box" :span="5"
									><span class="lable">确认人:</span><span class="value">{{ item.businessData.confirmName}}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">确认结果：</span><span class="value">{{ item.businessData.confirmResult  }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">确认时间：</span><span class="value">{{ item.businessData.confirmTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									></el-col
								>
							</el-row>
							<!-- <el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">调出营业部：</span><span class="value">{{ item.businessData.dept_1.deptName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">调入营业部：</span><span class="value">{{ item.businessData.dept_0.deptName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">调出仓库：</span><span class="value">{{ item.businessData.warehouse_1 }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">调入仓库：</span><span class="value">{{ item.businessData.warehouse_0 }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">品牌：</span><span class="value" v-if="item.businessData.brand">{{ item.businessData.brand }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">型号：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备属性：</span><span class="value">{{ item.businessData.devAttribute }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">申请数量：</span><span class="value">{{ item.businessData.applyNum }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">销案原因：</span><span class="value">{{ item.businessData.reason }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
								<el-col class="col-box" :span="8"></el-col>
							</el-row> -->
						</div>
						<!-- 检测工单 / 外观翻新工单/ 清洁包装工单-->
						<div v-if="item.action === 4 || item.action === 5 || item.action === 6">
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备条码：</span><span class="value">{{ item.businessData.assetCode }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">品牌：</span><span class="value" v-if="item.businessData.brand">{{ item.businessData.brand }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">型号：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备属性：</span><span class="value">{{ '次新机' }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
						</div>
					</div>
					<div class="content-left" v-if="item.type === 2">
						<!-- 延期 -->
						<!-- 装机 -->
						<div v-if="item.action === 1">
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">客户：</span><span class="value">{{ item.businessData.shop_0.shopName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">地址：</span><span class="value">{{ item.businessData.shop_0.address }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">仓库：</span><span class="value">{{ item.businessData.warehouse_0 }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">签约人：</span><span class="value">{{ item.businessData.contractor_0.userName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">签约人电话：</span
									><span class="value" v-if="item.businessData.contractor_0.mobile">{{ item.businessData.contractor_0.mobile }}</span></el-col
								>
								<!-- <el-col class="col-box" :span="8"><span class="lable">是否加急：</span><span class="value">{{ item.businessData.wmPhone}}</span></el-col> -->
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">延期原因：</span><span class="value">{{ item.businessData.remark }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
						</div>
						<!-- 退机 -->
						<div v-if="item.action === 2">
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备条码：</span><span class="value">{{ item.businessData.assetCode }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">品牌：</span><span class="value">{{ item.businessData.brand }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">规格：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">联系人：</span><span class="value">{{ item.businessData.linkUserName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">联系人电话：</span
									><span class="value" v-if="item.businessData.linkTelephone">{{ item.businessData.linkTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">门店地址：</span><span class="value">{{ item.businessData.shop_0.address }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">延期原因：</span><span class="value">{{ item.businessData.remark }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
						</div>
						<!-- 调拨 -->
						<div v-if="item.action === 3">
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">调出营业部：</span><span class="value">{{ item.businessData.dept_1.deptName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">调入营业部：</span><span class="value">{{ item.businessData.dept_0.deptName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">调出仓库：</span><span class="value">{{ item.businessData.warehouse_1 }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">调入仓库：</span><span class="value">{{ item.businessData.warehouse_0 }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">品牌：</span><span class="value" v-if="item.businessData.brand">{{ item.businessData.brand }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">型号：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备属性：</span><span class="value">{{ item.businessData.devAttribute }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">申请数量：</span><span class="value">{{ item.businessData.applyNum }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">延期原因：</span><span class="value">{{ item.businessData.remark }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
						</div>
						<!-- 检测工单 / 外观翻新工单/ 清洁包装工单-->
						<div v-if="item.action === 4 || item.action === 5 || item.action === 6">
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备条码：</span><span class="value">{{ item.businessData.assetCode }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">品牌：</span><span class="value" v-if="item.businessData.brand">{{ item.businessData.brand }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">型号：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备属性：</span><span class="value">{{ '次新机' }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">申请延期时间：</span><span class="value">{{ item.businessData.delayTime }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">延期原因：</span><span class="value">{{ item.businessData.remark }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
						</div>
					</div>
					<div class="content-left" v-if="item.type === 3">
						<!-- 收工 -->
						<!-- 装机 -->
						<div v-if="item.action === 1 || item.action === 2">
							<h3>申请信息</h3>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">类型：</span><span class="value">{{ item.action === 1 ? '投放' : item.action === 2 ? '退机' : '' }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">申请单号：</span><span class="value">{{ item.businessData.applyNo }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">申请时间：</span><span class="value">{{ item.businessData.applyTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">组织：</span><span class="value">{{ item.businessData.applyOfficeName + '-' + item.businessData.applyDepartmentName + '-' + item.businessData.applyPartitionName + '-' + item.businessData.applyRegionName }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">门店: </span><span class="value">{{ item.businessData.applyShopCode + item.businessData.applyShopName }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">渠道：</span><span class="value">{{ item.businessData.applyChannel ? item.businessData.applyChannel : '--' }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">签约人：</span><span class="value">{{ item.businessData.applySignerName +  (item.businessData.applySignerTelephone ? item.businessData.applySignerTelephone : '')}}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">地址：</span><span class="value">{{ item.businessData.applyShopAddress }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">联系人:</span><span class="value">{{ item.businessData.applyLinkUserName + item.businessData.applyLinkTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">业代：</span><span class="value">{{ item.businessData.applyAgentName + item.businessData.applyAgentTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">所长：</span><span class="value">{{ item.businessData.applyChargeName + item.businessData.applyChargeTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="8" v-if="item.action === 1"
									><span class="lable">门店资质：</span><span @click="clickyulanImageurl(item.businessData.applyPhotoUrls,'门店资质')" class="button">(查看照片)</span></el-col
								>
								<el-col class="col-box" :span="8" v-if="item.action === 2"
									><span class="lable">冰箱陈列(近三天)：</span><span v-if="item.businessData.recentPhotoInfos.length > 0" @click="clickFangDaButton(item.businessData)" class="button">(查看照片)</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">品牌：</span><span class="value">{{ item.businessData.brand  }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">型号：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">设备属性：</span><span class="value">{{ item.businessData.devAttribute }}</span></el-col
								>
								<el-col class="col-box" :span="8" v-if=" item.action === 2"
									><span class="lable">设备条码：</span><span class="value">{{ item.businessData.assetCode }}</span></el-col
								>
								<el-col class="col-box" :span="8" v-else
									><span class="lable">设备条码：</span><span class="value">{{ '--' }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">押金:</span><span class="value">{{ item.businessData.depositAmount ? item.businessData.depositAmount + '元' : '--' }}</span></el-col
								>
							</el-row>
							<h3>单据取消(收工)信息</h3>
							<!-- <h3>收工信息</h3> -->
							
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">配送单号:</span><span class="value">{{ item.businessData.orderNo }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">创建时间：</span><span class="value">{{ item.businessData.createTime }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">E站：</span><span class="value">{{ item.businessData.warehouseVirtuallyCode +  item.businessData.warehouseVirtuallyName }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="5"
									><span class="lable">费用:</span><span class="value">{{ item.businessData.settleAmount ? item.businessData.settleAmount + '元' : '--' }}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">申请人：</span><span class="value">{{ item.businessData.creatorName + item.businessData.creatorTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">申请时间：</span><span class="value">{{ item.businessData.requisitionTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">收工原因：</span><span class="value">{{ item.businessData.reason }}</span></el-col
								>
							</el-row>
							<el-row class="row-box" v-if="selected === 1">
								<el-col class="col-box" :span="5"
									><span class="lable">确认人:</span><span class="value">{{ item.businessData.confirmName}}</span></el-col
								>
								<el-col class="col-box" :span="5"
									><span class="lable">确认结果：</span><span class="value">{{ item.businessData.confirmResult  }}</span></el-col
								>
								<el-col class="col-box" :span="6"
									><span class="lable">确认时间：</span><span class="value">{{ item.businessData.confirmTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									></el-col
								>
							</el-row>
						</div>
						<!-- 退机 -->
						<!-- <div v-if="item.action === 2">
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备条码：</span><span class="value">{{ item.businessData.assetCode }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">品牌：</span><span class="value">{{ item.businessData.brand }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">规格：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">联系人：</span><span class="value">{{ item.businessData.linkUserName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">联系人电话：</span
									><span class="value" v-if="item.businessData.linkTelephone">{{ item.businessData.linkTelephone }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">门店地址：</span><span class="value">{{ item.businessData.shop_0.address }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">收工原因：</span><span class="value">{{ item.businessData.reason }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">备注：</span><span class="value">{{ item.businessData.remark }}</span></el-col
								>
							</el-row>
						</div> -->
						<!-- 调拨 -->
						<div v-if="item.action === 3">
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">调出营业部：</span><span class="value">{{ item.businessData.dept_1.deptName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">调入营业部：</span><span class="value">{{ item.businessData.dept_0.deptName }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">调出仓库：</span><span class="value">{{ item.businessData.warehouse_1 }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">调入仓库：</span><span class="value">{{ item.businessData.warehouse_0 }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">品牌：</span><span class="value" v-if="item.businessData.brand">{{ item.businessData.brand }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">型号：</span><span class="value">{{ item.businessData.devSpecification }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">设备属性：</span><span class="value">{{ item.businessData.devAttribute }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">申请数量：</span><span class="value">{{ item.businessData.applyNum }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">需完工时间：</span><span class="value">{{ item.businessData.needFinishTime }}</span></el-col
								>
							</el-row>
							<el-row class="row-box">
								<el-col class="col-box" :span="8"
									><span class="lable">收工原因：</span><span class="value">{{ item.businessData.reason }}</span></el-col
								>
								<el-col class="col-box" :span="8"
									><span class="lable">备注：</span><span class="value">{{ item.businessData.remark }}</span></el-col
								>
								<el-col class="col-box" :span="8"></el-col>
							</el-row>
						</div>
					</div>
					<div class="content-left" v-if="item.type === 4">
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">申请人：</span><span class="value">{{ item.businessData.warehouseName }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">申请人的岗位：</span><span class="value">{{ item.businessData.manufacturer }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">调出营业部：</span><span class="value">{{ item.businessData.wmName }}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">调出仓库：</span><span class="value">{{ item.businessData.warehouseAddress }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">调入营业部：</span
								><span class="value" v-if="item.businessData.overdueAmount">￥{{ item.businessData.overdueAmount }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">调入仓库：</span><span class="value">{{ item.businessData.wmPhone }}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">品牌：</span><span class="value">{{ item.businessData.date }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">型号：</span><span class="value">{{ item.businessData.latestArrival }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">设备属性：</span><span class="value">{{ item.businessData.latestArrival }}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">申请总数：</span><span class="value">{{ item.businessData.date }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">申请理由：</span><span class="value">{{ item.businessData.latestArrival }}</span></el-col
							>
							<el-col class="col-box" :span="8"></el-col>
						</el-row>
					</div>
					<div class="content-left" v-if="item.type === 5">
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">营业部：</span><span class="value">{{ item.businessData.deptName }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">厂商：</span><span class="value">{{ item.businessData.manufacturer }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">仓管：</span><span class="value">{{ item.businessData.wmName }}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">仓库名称：</span><span class="value">{{ item.businessData.warehouseName }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">发货时间：</span><span class="value">{{ item.businessData.date }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">仓管电话：</span><span class="value">{{ item.businessData.wmPhone }}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">仓库地址：</span><span class="value">{{ item.businessData.warehouseAddress }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">逾期时间：</span><span class="value">{{ item.businessData.latestArrival }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">免罚原因：</span><span class="value">{{ item.businessData.reason }}</span></el-col
							>
						</el-row>
					</div>
					<div class="content-left" v-if="item.type === 7">
						<el-row class="row-box">
							<el-col v-if="item.businessData.shopId" class="col-box" :span="8"
								><span class="lable">门店：</span><span class="value">{{ item.businessData.customerName }}</span></el-col
							>
							<el-col v-else class="col-box" :span="8"
								><span class="lable">E站：</span><span class="value">{{ item.businessData.virtuallyName }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">品牌型号：</span><span class="value">{{ item.businessData.brand + item.businessData.devSpecification }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">设备条码：</span><span class="value">{{ item.businessData.assetCode }}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">故障类型：</span><span class="value">{{ item.businessData.project  }}</span><span @click="clickyulanImageurl(item.businessData,'故障')" class="button">(查看照片)</span>	</el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">故障描述：</span><span class="value">{{ item.businessData.notes }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">维修照片：</span><span  class="button" @click="clickyulanImageurl(item.businessData,'维修')">查看照片</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="8"
								><span class="lable">组织：</span><span class="value">{{  item.businessData.regionName + '-' + item.businessData.partitionName  + '-' + item.businessData.departmentName   + '-' + item.businessData.officeName }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable">厂商：</span><span class="value">{{ item.businessData.manufacturer }}</span></el-col
							>
							<el-col class="col-box" :span="8"
								><span class="lable"></span><span class="value"></span></el-col
							>
						</el-row>
					</div>
					<div class="content-left" v-if="item.type === 99">
						<h3>1.申请信息</h3> 
						<el-row class="row-box">
							<el-col class="col-box" :span="6"
								><span class="lable">押金收据单号：</span><span class="value">{{ item.businessData.receiptNumber || '--'}}</span></el-col
							>
							<el-col class="col-box" :span="6"
								><span class="lable">退押方式：</span><span class="value">{{ item.businessData.refundWay || '--' }}</span></el-col
							>
							<el-col class="col-box" :span="6"
								><span class="lable">门店编号：</span><span class="value">{{ item.businessData.customerCode || '--'}}</span></el-col
							>
							<el-col class="col-box" :span="6"
								><span class="lable">门店名称：</span><span class="value">{{ item.businessData.customerName || '--'}}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="6"
								><span class="lable">设备编号：</span><span class="value">{{ item.businessData.assetCode || '--'}}</span></el-col
							>
							<el-col class="col-box" :span="6"
								><span class="lable">押金金额：</span><span class="value">{{ item.businessData?.depositAmount ? item.businessData.depositAmount + '元' : '--' }}</span></el-col
							>
							<el-col class="col-box" :span="6"
								><span class="lable">签约人姓名：</span><span class="value">{{ item.businessData.signUserName || '--'  }}</span></el-col
							>
							<el-col class="col-box" :span="6"
								><span class="lable">签约人身份证号：</span><span class="value">{{ item.businessData.signIdentNo || '--' }}</span></el-col
							>
						</el-row>
						<el-row class="row-box">
							<el-col class="col-box" :span="6"
								><span class="lable">收押日期：</span><span class="value">{{ item.businessData.detainTime || '--'  }}</span></el-col
							>
							<el-col class="col-box" :span="6"
								><span class="lable">组织：</span><span class="value">
									{{ item.businessData.officeName ?  item.businessData.officeName + '-' : ''
									}}{{  item.businessData.departmentName ?  item.businessData.departmentName + '-' : ''
									}}{{  item.businessData.partitionName ?  item.businessData.partitionName + '-' : ''
									}}{{  item.businessData.regionName ?  item.businessData.regionName : '--' }}
								</span></el-col
							>
							<el-col class="col-box" :span="6"
								></el-col
							>
							<el-col class="col-box" :span="6"
								></el-col
							>
						</el-row>
						<h3>2.退押银行信息</h3>
						<el-row class="row-box row-box-card">
							<el-col class="col-box" :span="8">
								<span class="lable">退押银行卡号：</span>
								<el-input v-model="item.businessData.creditCardNo" style="width: 240px" maxlength="50" />	
							</el-col>
							<el-col class="col-box" :span="8">
								<span class="lable">银行：</span>
								<el-select
									v-model="item.businessData.bankCompany"
									placeholder="请选择"
									:remote-method="bankCompanyRemoteMethod"
									:loading="deptLoading"
									filterable
									remote
									remote-show-suffix
									@end-reached="bankCompanyEndReached"
									style="width: 240px"
								>
									<el-option v-for="item in bankCompanyOptions" :key="item.bankName" :label="item.bankName" :value="item.bankName" />
								</el-select>
							</el-col>
							<el-col class="col-box" :span="8">
								<span class="lable">银行卡开户行：</span>
								<el-select
									v-model="item.businessData.bank"
									placeholder="请选择"
									:remote-method="(keyword) => bankRemoteMethod(keyword, item.businessData)"
									:loading="deptLoading"
									filterable
									remote
									remote-show-suffix
									@end-reached="() => bankEndReached(item.businessData)"
									style="width: 240px"
								>
									<el-option v-for="item in bankOptions" :key="item.subBankName" :label="item.subBankName" :value="item.subBankName" />
								</el-select>
							</el-col>
						</el-row>
						<el-row class="row-box row-box-card">
							<el-col class="col-box" :span="8">
								<span class="lable">持卡人姓名：</span>
								<el-input v-model="item.businessData.name" style="width: 240px" maxlength="50" />	
							</el-col>
							<el-col class="col-box" :span="8">
								<span class="lable">持卡人身份证号：</span>
								<el-input v-model="item.businessData.idCardNo" style="width: 240px" maxlength="50" />	
							</el-col>
							<el-col class="col-box" :span="8">
								
							</el-col>
						</el-row>
						<el-row class="row-box row-box-card">
							<el-col class="col-box flex" :span="24">
								<div class="flex">
									<span class="lable">退押签约文件：</span>
									<div>
										<!-- <el-upload
											:data="{ type: fileType }"
											:action="apiUrl"
											:headers="header"
											ref="uploadRef"
											class="w-full"
											:limit="5"
											:multiple="true"
											:on-preview="handlePreviewReceipt"
											:on-exceed="handleExceed"
											:on-error="handleError"
											v-model:file-list="item.businessData.fileList"
											:on-success="handleSuccess"
											:before-upload="beforeUpload"
											accept=".pdf,.jpg,.jpeg,.png"
										>
											<template #trigger>
												<el-button default="trigger" size="small" type="primary" plain>上传文件</el-button>
											</template>
										</el-upload> -->
										<el-upload
											:data="{ type: fileType }"
											:action="apiUrl"
											:headers="header"
											ref="uploadRef"
											class="w-full"
											:limit="5"
											:multiple="true"
											:on-preview="handlePreviewReceipt"
											:on-exceed="handleExceed"
											:on-error="handleError"
											:file-list="item.businessData.fileUrls"
											:on-success="(res, file) => handleUploadSuccess(res, file, item)"
            								:on-remove="(file, fileList) => handleRemove(file, fileList, item)"
											:before-upload="beforeUpload"
											accept=".pdf,.jpg,.jpeg,.png"
										>
											<template #trigger>
												<el-button default="trigger" size="small" type="primary" plain>上传文件</el-button>
											</template>
										</el-upload>
										<div>
											请上传门店/经销商/营业干部签署的告知函，点击下载模版。
											《<span class="link button"  @click="clickExportDocument(1)">门店签署下载模版</span>》
											《<span class="link button" @click="clickExportDocument(2)">经销商签署下载模版</span>》 
											《<span class="link button" @click="clickExportDocument(3)">营业干部签署下载模版</span>》
										</div>
									</div>
								</div>
								
							</el-col>
						</el-row>
						<h3>3.退押失败原因</h3>
						<el-table 
							:data="item.businessData?.returnDepositReasonVos" 
							:cell-style="{ borderBottomColor: '#E1E1D8' }"
							:row-style="{ backgroundColor: '#F3F3E5' }"
							:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
							style="width: 100%" border>
							<el-table-column prop="index" label="序号" min-width="180" />
							<el-table-column prop="refundDate" label="退押日期" min-width="180" />
							<el-table-column prop="remark" label="银联备注" min-width="180" />
							<el-table-column show-overflow-tooltip prop="measure" label="处理措施" min-width="180" align="center">
								<template #default="scope">
									<el-divider v-if="scope.row.measure == undefined" style="width: 20%; margin-left: 40%" />
									<div class="font-coler-row">
										{{ scope.row.measure }}
									</div>
								</template>
							</el-table-column>
						</el-table>
					</div>
					<div v-if="item.type === 99">
						<el-button type="primary" class="m-1" @click="clickSubmitButton(item.businessData)">提交</el-button>
						<el-button v-if="item.businessData?.showRefundRetry" type="primary" class="m-1" @click="clickRetryAfterDepositButton(item.businessData)">退押重试</el-button>
					</div>
					<div class="content-right" v-if="selected === 0 && item.type !== 99">
						<el-button v-if="item.type !== 0" type="info" class="m-1" @click="clickToDoCenterReject(item.id)">驳回</el-button>
						<el-button type="primary" class="m-1" @click="clickToDoCenterPass(item.id, item.type, item)"> 同意</el-button>
					</div>
				</div>
			</el-card>
		</div>
		<div v-if="tableList.length > 0" class="pagination-container">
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
		<el-dialog v-model="dialogTableVisibleVos" title="逾期订单明细" @close="closeDialogTableVisibleVos" width="80%">
			<el-table :data="vosData" border>
				<el-table-column
				show-overflow-tooltip label="序号" type="index" min-width="80" align="center" />
				<el-table-column
				show-overflow-tooltip property="orderNo" label="采购订单号" min-width="180" align="center" />
				<el-table-column
				show-overflow-tooltip label="营业部" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="currentRow.businessData.deptName == undefined" style="width: 20%; margin-left: 40%" />
						<div v-else>
							{{ currentRow.businessData.deptName }}
						</div>
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip property="assetCode" label="设备条码" min-width="150" align="center" />
				<el-table-column
				show-overflow-tooltip property="latestArrival" label="最晚到货日期" min-width="150" align="center" />
				<el-table-column
				show-overflow-tooltip property="到货日期" label="到货日期" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.arrivalTime" style="width: 20%; margin-left: 40%" />
						{{scope.row.arrivalTime}}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip label="状态" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.overdueDay == undefined" style="width: 20%; margin-left: 40%" />
						<div style="color: #be0a0a" v-else>逾期{{ scope.row.overdueDay }}天</div>
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip property="overdueAmount" label="罚款金额" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.overdueAmount == undefined" style="width: 20%; margin-left: 40%" />
						<div style="color: #be0a0a" v-else>￥{{ scope.row.overdueAmount }}</div>
					</template>
				</el-table-column>
			</el-table>
		</el-dialog>
		<div v-if="TtishiCenterDialogVisible" class="custom-loading">
			<div class="custom-loading-Mask" />
			<div class="custom-loading-box animate__animated animate__fadeInUp" style="animation-duration: 200ms">
				<div class="custom-loading-content">
					<img src="../../assets/loading1.gif" />
					<div class="custom-loading-text" style="color: #606266">{{ '正在进行库存释放生成装机单，请耐心等候' }}</div>
				</div>
			</div>
		</div>
		<!-- <el-dialog
            v-model="TtishiCenterDialogVisible"
            width="500"
            align-center
        >
            <span>正在进行库存释放生成装机单，请耐心等候</span>
            <template #footer>
            <div class="dialog-footer">
                
            </div>
            </template>
        </el-dialog> -->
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
		 	v-model="bingxiangchenlieDialogVisible"
            width="400"
            align-center
			title="冰箱陈列"
			:before-close="handleClose"
		>
			<el-carousel indicator-position="outside"  height="auto" autoplay :initial-index="current" >
				<el-carousel-item v-for="(item,index) in recentPhotoInfosList" :key="index"  class="carousel-item-box">
					<el-image  :src="recentPhotoInfosList[0].url" fit="cover"/>
					<div class="swiper-bo-ri">
						<div class="chundu">纯度:<span class="value">{{item.iceRoadRatio}}%</span></div>
						<div class="time">{{item.finishedAt}}</div>
					</div>
				</el-carousel-item>
			</el-carousel>
		</el-dialog>
	</div>
</template>
<script setup lang="ts">
import { toDoCenterConfirm, toDoCenterFetchList, toDoCenterPass, toDoCenterReject } from '/@/api/backlogCenter';
import ruku from '/@/assets/daibantu/ruku-0.png';
import xiaoan from '/@/assets/daibantu/xiaoan-1.png';
import yanqi from '/@/assets/daibantu/yanqi-2.png';
import shougong from '/@/assets/daibantu/shougong-3-f.png';
import diaobo from '/@/assets/daibantu/diaobo-4.png';
import mianfa from '/@/assets/daibantu/mianfa-5.png';
import tuiyashibei from '/@/assets/daibantu/tuiyashibei-6.png';
import { ElMessage, ElMessageBox, ElLoading, UploadProps, CascaderProps,  } from 'element-plus';
import {
	configControllerQueryBankInfoList,
	downloadCommitmentLetter,
	downloadNotificationLetter,
	downloadCommitmentLetterStaff,
} from '../../api/common';
import { 
	restartApproveSubmit, 
	refundRetry, 
} from '/@/api/deposit';
import utils from '/@/utils/index';
import { Local } from '../../utils/storage';
const header = { 'Access-Token': `${Local.get('token')}` };
const fileType = ref<string | number>('');
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/config-controller/upload-attachment'
		: import.meta.env.VITE_API_URL + 'config-controller/upload-attachment';
const handlePreviewReceipt = (uploadFile: any) => window.open(uploadFile.response ? uploadFile.response.data : uploadFile.data);
const handleExceed: UploadProps['onExceed'] = async (files) => {
	if (!files[0].type.includes('image') && !files[0].type.includes('pdf')) {
		ElMessage.error('请上传图片或PDF!');
		return;
	}
};
const handleUploadSuccess = (res:any, file:any, item:any) => {
	item.businessData.fileUrls.push({
		uid: file.uid,
		data: res.data, // 后端返回文件地址
		name: file.name,
		status: 'success'
	})
	console.log('wwwwwww', item)
}
const handleError = () => {
	ElMessage.error('请求失败');
};
const beforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
	if (rawFile.type.includes('pdf')) {
		fileType.value = 0;
	} else if (rawFile.type.includes('image')) {
		fileType.value = 1;
	}
	if (!rawFile.type.includes('image') && !rawFile.type.includes('pdf')) {
		ElMessage.error('请上传图片或PDF!');
		return false;
	} else {
		return true;
	}
};
const handleSuccess = (response: any, file: any, idx: any) => {
	console.log('response', response)
	console.log('file', file)
	console.log('idx', idx)
	eidtForm.value.fileUrls = [];
	if (response.data) {
		// eidtForm.value.fileUrls.push(response.data);
	}
	console.log('eidtForm.value', eidtForm.value);
	if (!response.success) {
		// receiptFileList.value = [];
		ElMessage.error(response.message);
	} else {
		ElMessage.success(response.message);
	}
};
const bankCompanyOptions = ref<any>([]);
const bankOptions = ref<any>([]);
const deptLoading = ref(false);
const showImagePreview = ref(false);
//展示图片
const showsrcListref = ref<Array<any>>([]);
// 冰箱陈列
const bingxiangchenlieDialogVisible = ref(false)
const recentPhotoInfosList = ref<any>([])
const current = ref(0)
const type = ref();
const DaiTotal = ref(0);
const YiTotal = ref(0);
const selected = ref(0);
const typeOptions = ref([
	{
		value: '0',
		label: '入库确认',
	},
	{
		value: '1',
		label: '销案确认',
	},
	{
		value: '2',
		label: '延期确认',
	},
	{
		value: '3',
		label: '收工确认',
	},
	{
		value: '4',
		label: '调拨确认',
	},
	{
		value: '5',
		label: '免罚确认',
	},
	{
		value: '99',
		label: '退押失败',
	},
]);
const eidtForm = ref({
	bankCompany: '',
	appName: 'AMS',
	bank: '',
	creditCardNo: '',
	fileUrls: [],
	id: '',
	idCardNo: '',
	name: '',
});
const TtishiCenterDialogVisible = ref(false);
const code = ref();
const vosData = ref<any>([]);
const currentRow = ref<any>({});
const dialogTableVisibleVos = ref(false);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	status: selected.value,
	code: null,
	type: null,
});
const getImg = (val: number) => {
	if (val === 0) {
		return ruku;
	} else if (val == 1) {
		return xiaoan;
	} else if (val === 2) {
		return yanqi;
	} else if (val === 3) {
		return shougong;
	} else if (val === 4) {
		return diaobo;
	} else if (val === 5) {
		return mianfa;
	} else if (val === 7) {
		return mianfa;
	} else if (val === 99) {
		return tuiyashibei
	}
};
const tableList = ref<any>([]);
const clickSearch = () => {
	listQuery.value.pageNum = 1;
	if (selected.value === 0) {
		getToDoCenterFetchList(0);
	} else {
		getToDoCenterFetchList(1);
	}
};
const lookLateOrderDetails = (row: any) => {
	vosData.value = row.businessData.vos;
	currentRow.value = row;
	dialogTableVisibleVos.value = true;
};
const clickFileUrls = (list:any) => {

}
const changeType = () => {};
const clickResetButton = () => {
	listQuery.value.code = null;
	listQuery.value.type = null;
	if (selected.value === 0) {
		getToDoCenterFetchList(0);
	} else {
		getToDoCenterFetchList(1);
	}
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	listQuery.value.pageNum = 1;
	if (selected.value === 0) {
		getToDoCenterFetchList(0);
	} else {
		getToDoCenterFetchList(1);
	}
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	if (selected.value === 0) {
		getToDoCenterFetchList(0);
	} else {
		getToDoCenterFetchList(1);
	}
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	if (selected.value === 0) {
		getToDoCenterFetchList(0);
	} else {
		getToDoCenterFetchList(1);
	}
};
const getToDoCenterFetchList = async (val?: any) => {
	const loading = ElLoading.service({
		lock: true,
		text: '加载中',
		background: 'rgba(0, 0, 0, 0)',
	});
	listQuery.value.status = val == 1 ? 1 : 0;
	let params = {
		pageNum: listQuery.value.pageNum,
		pageSize: listQuery.value.pageSize,
		code: listQuery.value.code,
		type: listQuery.value.type,
		status: listQuery.value.status,
	};
	const data = await toDoCenterFetchList(params);

	setTimeout(() => {
		loading.close();
		if (data.data) {
			if (val == 1) {
				YiTotal.value = data.data.total;
			} else {
				DaiTotal.value = data.data.total;
			}
			if (selected.value === 0 && val === 0) {
				tableList.value = data.data.records;
				total.value = data.data.total;
				tableList.value.forEach((item:any) => {
					if (!item.businessData) {
						item.businessData = {};
					}

					item.businessData.fileUrls = urlToFileList(item.businessData.fileUrls);
				})
				console.log('tableList.value')
			} else if (selected.value === 1 && val === 1) {
				tableList.value = data.data.records;
				total.value = data.data.total;
				tableList.value.forEach((item:any) => {
					if (!item.businessData) {
						item.businessData = {};
					}

					item.businessData.fileUrls = urlToFileList(item.businessData.fileUrls);
				})
			}
		} else {
			total.value = 0;
			tableList.value = [];
		}
	}, 0);
};
const urlToFileList = (urlStr:any) => {
	if (!urlStr) return [];
    // 分割链接，去除空项
    const urlArr = urlStr.split(';').filter((url:any) => url.trim());
    return urlArr.map((url:any) => {
      // 解码url，提取文件名
      const realUrl = decodeURIComponent(url);
      const fileName = realUrl.split('/').pop();
      return {
        uid: Math.random(), // 必须存在唯一uid
        data: url,
        name: fileName,
        status: 'success'  // 固定success，实现回显
      }
    })
}
const clickToDoCenterPass = async (id: any, type: any, row: any) => {
	ElMessageBox.confirm('是否同意?', '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			if (type === 0) {
				const params = {
					id: id,
					invoiceDataVo: {
						invoiceId: row.businessData.invoiceId,
						warehouseId: row.businessData.warehouseId,
					},
				};
				const data = await toDoCenterConfirm(params);
				if (data.success == true) {
          if(row.businessData.walickId==0)
					ElMessage({
						type: 'success',
						message: '操作成功',
					});
					if (selected.value === 0) {
						getToDoCenterFetchList(0);
					} else {
						getToDoCenterFetchList(1);
					}
				}
			} else {
				if ((type === 1 && (row.action === 1 || row.action === 3)) || (type === 3 && (row.action === 1 || row.action === 3))) {
					TtishiCenterDialogVisible.value = true;
				}
				const params = {
					id: id,
				};
				const data = await toDoCenterPass(params);
				if (data.success == true) {
					setTimeout(() => {
						ElMessage({
							type: 'success',
							message: '操作成功',
						});
						TtishiCenterDialogVisible.value = false;
						if (selected.value === 0) {
							getToDoCenterFetchList(0);
						} else {
							getToDoCenterFetchList(1);
						}
					}, 2000);
				} else {
					TtishiCenterDialogVisible.value = false;
				}
			}
		})
		.catch(() => {});
};
const clickToDoCenterReject = (id: any) => {
	ElMessageBox.confirm('是否驳回?', '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			const params = {
				id: id,
			};
			const data = await toDoCenterReject(params);
			if (data.success == true) {
				ElMessage({
					type: 'success',
					message: '操作成功',
				});
				if (selected.value === 0) {
					getToDoCenterFetchList(0);
				} else {
					getToDoCenterFetchList(1);
				}
			}
		})
		.catch(() => {});
};
const closeDialogTableVisibleVos = () => {
	dialogTableVisibleVos.value = false;
};
const clickSelected = (val: any) => {
	selected.value = val === '待确认' ? 0 : 1;
	listQuery.value.pageNum = 1;
	tableList.value = [];
	if (selected.value === 0) {
		getToDoCenterFetchList(0);
	} else {
		getToDoCenterFetchList(1);
	}
};
// 预览图片
const clickyulanImageurl = (row:any,name:any) => {
	
	showsrcListref.value = [];
	if (name == '故障') {
		showsrcListref.value = row.photos.map((res:any) => {
			return res.url
		})
	} else if (name == '维修') {
		showsrcListref.value.push(row.afterMaintenancePhotos);
		showsrcListref.value.push(row.beforeMaintenancePhotos);
	} else if(name == '门店资质') {
		showsrcListref.value = row
	} else if(name == '免罚附件') {
		showsrcListref.value = row
	}
	showImagePreview.value = true;
}
const clickFangDaButton = (row:any)=> {
	recentPhotoInfosList.value = []
	row.recentPhotoInfos.map((item:any) => {
		if (item.pic0 != null) {
			recentPhotoInfosList.value.push({
				url: item.pic0,
				finishedAt: item.finishedAt,
				iceRoadRatio: item.iceRoadRatio
			})
		}
		if (item.pic1 != null) {
			recentPhotoInfosList.value.push({
				url: item.pic1,
				finishedAt: item.finishedAt,
				iceRoadRatio: item.iceRoadRatio
			})
		}
	})
	current.value = 0
	bingxiangchenlieDialogVisible.value = true
}
const handleClose = () => {
	bingxiangchenlieDialogVisible.value = false
}

// 告知函，点击下载模版
const clickExportDocument = async (num: any) => {
	if (num == 1) {
		const data = await downloadNotificationLetter();
		utils.exportDocument(data, '门店签署下载模版.doc');
	} else if (num == 2) {
		const data = await downloadCommitmentLetter();
		utils.exportDocument(data, '经销商签署下载模版.doc');
	} else if (num == 3) {
		const data = await downloadCommitmentLetterStaff();
		utils.exportDocument(data, '营业干部签署下载模版.doc');
	}
};
const bankObj = ref<any>({
	pageNum: 1,
	total: 0,
	bankName: '',
	subBankName: ''
});
// 银行
const bankCompanyRemoteMethod = async (query: any) => {
	bankObj.value.bankName = query;
	bankCompanyOptions.value = [];
	bankObj.value.pageNum = 1;
	bankObj.value.total = 0;
	if (query) {
		deptLoading.value = true;
		try {
			const params = {
				bankName: query,
				flag: 1,
				pageNum: bankObj.value.pageNum,
				pageSize: 50,
				subBankName: '',
			};
			const { data } = await configControllerQueryBankInfoList(params);
			bankCompanyOptions.value = data.rows;
			bankObj.value.total = data.total;
		} finally {
			deptLoading.value = false;
		}
	} else {
		bankCompanyOptions.value = [];
	}
};
// 滚动
const bankCompanyEndReached = async () => {
	// 判断还有下一页、不在加载中才请求
	const hasMore = bankObj.value.pageNum * 50 < bankObj.value.total;
	if (!hasMore || deptLoading.value) return;

	bankObj.value.pageNum += 1;
	deptLoading.value = true;
	try {
		const params = {
			bankName: bankObj.value.bankName,
			flag: 1,
			pageNum: bankObj.value.pageNum,
			pageSize: 50,
			subBankName: '',
		};
		const { data } = await configControllerQueryBankInfoList(params);
		// 追加，不是覆盖原有列表
		bankCompanyOptions.value = [...bankCompanyOptions.value, ...data.rows];
		console.log('bankCompanyOptions.value', bankCompanyOptions.value)
	} finally {
		deptLoading.value = false;
	}
};
// 银行卡开户行
const bankRemoteMethod = async (query: any, row:any) => {
	bankObj.value.subBankName = query;
	bankOptions.value = [];
	bankObj.value.pageNum = 1;
	bankObj.value.total = 0;
	if (query) {
		if(!row.bankCompany) {
			ElMessage.warning('请先选择银行');
			return
		}
		deptLoading.value = true;
		try {
			const params = {
				bankName: row.bankCompany,
				flag: 2,
				pageNum: bankObj.value.pageNum,
				pageSize: 50,
				subBankName: query,
			};
			const { data } = await configControllerQueryBankInfoList(params);
			bankOptions.value = data.rows;
			bankObj.value.total = data.total;
		} finally {
			deptLoading.value = false;
		}
	} else {
		bankOptions.value = [];
	}
};
// 银行卡开户行滚动
const bankEndReached = async (row:any) => {
	// 判断还有下一页、不在加载中才请求
	const hasMore = bankObj.value.pageNum * 50 < bankObj.value.total;
	if (!hasMore || deptLoading.value) return;

	bankObj.value.pageNum += 1;
	deptLoading.value = true;
	try {
		const params = {
			bankName: row.bankCompany,
			flag: 2,
			pageNum: bankObj.value.pageNum,
			pageSize: 50,
			subBankName: bankObj.value.subBankName,
		};
		const { data } = await configControllerQueryBankInfoList(params);
		// 追加，不是覆盖原有列表
		bankOptions.value = [...bankOptions.value, ...data.rows];
		console.log('bankOptions.value', bankOptions.value)
	} finally {
		deptLoading.value = false;
	}
};
// 提示
const clickSubmitButton = (row:any) => {
	
	if(!row.bank) {
		ElMessage.warning('请选择银行卡开户行');
		return
	}
	if(!row.creditCardNo) {
		ElMessage.warning('请输入退押银行卡号');
		return
	}
	const successFiles = row.fileUrls?.filter((item:any) => item.status === 'success' ) || []
	console.log('qqqqqqqqqq', successFiles.map(files => files.data))
	if (successFiles.length === 0) {
		ElMessage.warning('请上传退押签约文件');
		return
	}
	if (successFiles.length  > 5) {
		ElMessage.warning('退押签约文件最多上传5个');
		return
	}
	// if(row.fileList != null || row.fileList != undefined || row.fileList.length == 0) {
	// 	ElMessage.warning('请上传退押签约文件');
	// 	return
	// }
	if(!row.idCardNo) {
		ElMessage.warning('请输入持卡人身份证号');
		return
	}
	if(!row.name) {
		ElMessage.warning('请输入持卡人姓名');
		return
	}
	ElMessageBox.confirm('是否提交?', '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	}).then(async () => {
		const params = {
			appName: 'AMS',
			bank: row.bank,
			bankCompany: row.bankCompany,
			creditCardNo: row.creditCardNo,
			fileUrls: successFiles.map((files:any) => files.data),
			id: row.id,
			idCardNo: row.idCardNo,
			name: row.name
		}
		restartApproveSubmit(params).then(res => {
			if (res.success) {
				ElMessage.success('提交成功');
				listQuery.value.pageNum = 1;
				getToDoCenterFetchList(0);
				getToDoCenterFetchList(1);

			}
		})
	})
	.catch(() => {});

	
}
// 退押重试
const clickRetryAfterDepositButton = (row:any) => {
	ElMessageBox.confirm('是否退押重试?', '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	}).then(async () => {
		const params = {
			id: row.id,
		}
		refundRetry(params).then(res => {
			if (res.success) {
				ElMessage.success('退押重试成功');
				listQuery.value.pageNum = 1;
				getToDoCenterFetchList(0);
				getToDoCenterFetchList(1);
				
			}
		})
	})
	.catch(() => {});
	
}
onMounted(() => {
	getToDoCenterFetchList(0);
	getToDoCenterFetchList(1);
});
</script>
<style lang="scss" scoped>
:deep(.el-card) {
	overflow: visible !important;
}
:deep(.el-card__header) {
	position: relative;
	height: 54px !important;
	// padding: 16px 0 !important;
}
.action-bg {
	background: #6dd400;
}
.action-bg-1 {
	background: #5066fe;
}
.action-bg-2 {
	background: #be0a0a;
}
.action-bg-3 {
	background: #fcc14d;
}
.img-box {
	position: absolute;
	top: -6px;
	left: 0;
	// width: 89px;
	height: 59px;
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
.tabs-box {
	margin: 16px;
	display: flex;

	.tabs-item {
		cursor: pointer;
		margin-right: 20px;
		.label {
			font-size: 24px;
			font-weight: bold;
			color: #333333;
		}
		.value {
			font-weight: bold;
			color: #333333;
		}
		.hengxian {
			margin: 0 30px 0 10px;
			height: 4px;
			background: red;
		}
	}
}
.card-box {
	height: calc(100vh - 320px);
	overflow-y: scroll;
}
.box-card {
	margin: 16px;
	.row-box {
		display: flex;
		align-items: center;
		justify-content: space-between;
		line-height: 28px;
		margin: 10x 0;
		.col-left {
			display: flex;
			align-items: center;
			margin-left: 100px;
			.left-col-dan {
				display: flex;
				align-items: center;
				min-width: 400px;
				font-size: 20px;
				font-weight: 600;
				height: 28px;
				line-height: 28px;
				.lable {
				}
				.value {
				}
				.action {
					display: inline-block;
					font-size: 12px;
					height: 22px;
					font-weight: 400;
					color: #ffffff;
					line-height: 22px;
					padding: 2px 10px;
					border-radius: 7px 0px 7px 0px;
					margin-left: 10px;
				}
			}
			.left-col {
				font-size: 18px;
				// width: 200px;
				.lable {
					color: #9b9b9b;
				}
				.value {
					color: #333333;
					margin: 0 10px;
				}
				.button {
					color: #0091ff;
					cursor: pointer;
				}
			}
		}
		.col-fujian {
			font-size: 18px;
			// width: 200px;
			.lable {
				color: #9b9b9b;
			}
			.value {
				color: #333333;
				margin: 0 10px;
			}
			.button {
				color: #0091ff;
				cursor: pointer;
			}
		}
		.col-right {
			color: #e02020;
			font-size: 18px;
			margin-right: 20px;
			.danwei {
				font-size: 14px;
			}
			.value {
				font-size: 26px;
			}
		}
	}
	.content {
		display: flex;
		justify-content: space-between;
		.content-left {
			width: 84%;
			.row-box {
				.col-box {
					.lable {
						color: #9b9b9b;
					}
					.value {
						color: #333333;
						margin: 0 10px;
					}
					.button {
						color: #0091ff;
						cursor: pointer;
					}
				}
			}
		}
		.content-right {
			width: 16%;
			text-align: right;
		}
	}
}
.pagination-container {
	display: flex;
	justify-content: center;
	margin: 25px 0 0;
}
.custom-loading-text {
	margin-top: 10px;
	text-align: center;
}
.carousel-item-box {
	height: 580px;
}
.swiper-bo-ri {
	position: absolute;
	right: 20px;
	bottom: 15px;
	color: #FFFFFF;
	text-align: right;
	.chundu {
		font-size: 15px;
		margin-bottom: 10px;
		.value {
			color: #F7B500;
		}
	}
	.time {
		font-size: 12px;
	}
}
.row-box-card {
	margin-bottom: 10px;
	.lable {
		display: inline-block;
		width: 120px !important;
	}
}
</style>
