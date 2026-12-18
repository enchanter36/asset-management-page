<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">审批中心</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item v-if="organization1Show" label="选择营销中心">
							<el-select v-model="organization1" clearable placeholder="选择营销中心" filterable @change="organization1Change">
								<el-option v-for="item in organization1Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization2Show" label="选择战区">
							<el-select v-model="organization2" clearable placeholder="选择战区" filterable @change="organization2Change">
								<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization3Show" label="选择大区">
							<el-select v-model="organization3" clearable placeholder="选择大区" filterable @change="organization3Change">
								<el-option v-for="item in organization3Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization4Show" label="选择营业部">
							<el-select v-model="organization4" clearable placeholder="选择营业部" filterable @change="organization4Change">
								<el-option v-for="item in organization4Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization5Show" label="选择营业所">
							<el-select v-model="organization5" clearable placeholder="选择营业所" filterable @change="organization5Change">
								<el-option v-for="item in organization5Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="clickSearch()">查询</el-button>
						<el-button type="info" @click="clickResetButton()">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</div>
		<div class="box">
			<div class="left">
				<div class="bg flex">
					<div class="shanxuan">
						<el-select v-model="value" class="m-2 w150" placeholder="时间筛选" size="large" @change="handleChange">
							<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</div>
					<div class="xxk">
						<el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
							<el-tab-pane :label="label1" :name="0"></el-tab-pane>
							<el-tab-pane :label="label2" :name="1"></el-tab-pane>
							<el-tab-pane :label="label3" :name="2"></el-tab-pane>
						</el-tabs>
					</div>
				</div>
				<div class="left-main">
					<ul v-infinite-scroll="load" class="infinite-list" style="overflow: auto">
						<li v-for="(item, index) in list" :key="index" class="infinite-list-item cursor-pointer">
							<div :class="actionIndex === index ? 'bg shenqing boder-right-action' : 'bg shenqing'" @click="handledetail(item, index)">
								<div class="header-box">
									<div class="header-title">{{ item.name }}</div>
									<div class="header-time">到达时间：{{ item.time }}</div>
								</div>
								<div>
									<div class="shenqing-main">
										<img src="./img/jml.png" alt="" />
										<span>{{ item.startUserName }}</span>
										<span>{{ item.startUserRole }}</span>
									</div>
									<template v-if="item.name == '系统交接申请'">
										<div class="shenqing-main1">
											<span>交接人： </span>
											<span v-if="item.data.handoverUserName">{{ item.data.handoverUserName }}</span>
										</div>
										<div class="shenqing-main1">
											<span>被交接人： </span>
											<span v-if="item.data.receiveUserName">{{ item.data.receiveUserName }}</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
									</template>
									<template v-else-if="item.name == '锁机申请' || item.name == '解锁申请'">
										<div class="shenqing-main1">
											<div class="left-name">申请理由：</div>
											<div class="right-name" v-if="item.data.lockReason">{{ item.data.lockReason }}</div>
										</div>
										<div class="shenqing-main1">
											<span>设备条码： </span>
											<span v-if="item.data.assetCode">{{ item.data.assetCode }}</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
									</template>
									<!-- <template v-else-if="item.name == '设备借用(在用冰箱)申请'">
										<div class="shenqing-main1">
											<div class="left-name">经销商：</div>
											<div class="right-name" v-if="item.data.dealerAccount">{{ item.data.dealerAccount + ' ' + item.data.dealerCorpName }}</div>
										</div>
										<div class="shenqing-main1">
											<span>申请数量： </span>
											<span v-if="item.data.borrowNum">{{ item.data.borrowNum }}(台)</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
										<div class="shenqing-main1">
											<span>组织：</span>
											<span>{{ item.data.regionName + '-' + item.data.partitionName + '-' +  item.data.departmentName + '-' +  item.data.officeName }}</span>
										</div>
									</template> -->
									<template v-else-if="item.name == '设备交接申请'">
										<div class="shenqing-main1">
											<div class="left-name">经销商：</div>
											<div class="right-name" v-if="item.data.newDealerNcName">{{ item.data.newDealerMobile + ' ' + item.data.newDealerNcName }}</div>
											<div v-else>{{ '--' }}</div>
										</div>
										<div class="shenqing-main1">
											<span>申请数量： </span>
											<span v-if="item.data.handoverNum">{{ item.data.handoverNum }}(台)</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
										<div class="shenqing-main1">
											<span>组织：</span>
											<span>{{
												item.data.newRegionName + '-' + item.data.newPartitionName + '-' + item.data.newDepartmentName 
											}}</span> <span v-if="item.data.newOfficeName">{{  '-' + item.data.newOfficeName }}</span>	
										</div>
									</template>
									<template v-else-if="item.name == '备用金提取申请'">
										<div class="shenqing-main1">
											<div class="left-name">经销商：</div>
											<div class="right-name" v-if="item.data.ncDealerName">{{ item.data.ncDealerName }}</div>
										</div>
										<div class="shenqing-main1">
											<span>提取金额： </span>
											<span v-if="item.data.money">{{ item.data.money }}元</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
										<div class="shenqing-main1">
											<span>组织：</span>
											<span>{{
												item.data.regionName + '-' + item.data.partitionName + '-' + item.data.departmentName + '-' + item.data.officeName
											}}</span>
										</div>
									</template>
									<template v-else-if="item.name == '退机申请'">
										<div class="shenqing-main1">
											<span>设备条码： </span>
											<span v-if="item.data.assetCode">{{ item.data.assetCode }}</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
									</template>
									<template v-else-if="item.name == '月度需求计划-申请'">
										<div class="shenqing-main1">
											<span>计划年月： </span>
											<span v-if="item.data.year">{{ item.data.year + '年' + item.data.month + '月' }}</span>
										</div>
										<div class="shenqing-main1">
											<span>申请数量： </span>
											<span v-if="item.data.totalDemandNum">{{ item.data.totalDemandNum }} 台</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
										<div class="shenqing-main1">
											<span>组织： </span>
											<span v-if="item.data.regionName">{{ item.data.regionName }}</span>
										</div>
									</template>
									<template v-else-if="item.name == '月度需求计划-作废'">
										<div class="shenqing-main1">
											<span>计划年月： </span>
											<span v-if="item.data.year">{{ item.data.year + '年' + item.data.month + '月' }}</span>
										</div>
										<div class="shenqing-main1">
											<span>申请数量： </span>
											<span v-if="item.data.demandNum">{{ item.data.demandNum }} 台</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
										<div class="shenqing-main1">
											<span>组织： </span>
											<span v-if="item.data.regionName">{{ item.data.regionName }}</span>
										</div>
									</template>
									<template v-else-if="item.name == '重新退押申请'">
										<div class="shenqing-main1">
											<span>押金收据号： </span>
											<span v-if="item.data.receiptNumber">{{ item.data.receiptNumber }}</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
										<div class="shenqing-main1">
											<span>组织： </span>
											<span>
												{{ item.data.regionName ?  item.data.regionName + '-' : '--'
												}}{{  item.data.partitionName ?  item.data.partitionName + '-' : ''
												}}{{  item.data.departmentName ?  item.data.departmentName + '-' : ''
												}}{{  item.data.officeName ?  item.data.officeName : '--' }}
											</span>
										</div>
									</template>
									<template
										v-else-if="
											item.name == '采购需求提报' ||
											item.name == '采购需求转化' ||
											item.name == '采购发货申请' ||
											item.name == '采购取消发货申请' ||
											item.name == '采购订单取消申请' ||
											item.name == '设备借用(在用冰箱)申请' ||
											item.name == '设备借用(预约冰箱)申请' ||
											item.name == '设备借用(预约冰箱)取消申请' ||
											item.name == '设备借用(全款购买)申请' ||
											item.name == '设备借用(全款购买)取消申请'
										"
									>
										<div class="shenqing-main1">
											<span>申请单号： </span>
											<span v-if="item.name == '采购订单取消申请'">{{ item.data.orderNum }}</span>
											<span v-if="item.name == '设备借用(在用冰箱)申请'">{{ item.data.orderNum }}</span>
											<span v-if="item.name == '设备借用(全款购买)取消申请' || item.name == '设备借用(预约冰箱)取消申请'">{{
												item.data.serialNumber
											}}</span>

											<span
												v-if="
													item.name == '采购需求提报' ||
													item.name == '采购需求转化' ||
													item.name == '采购发货申请' ||
													item.name == '采购取消发货申请' ||
													item.name == '设备借用(在用冰箱)申请' ||
													item.name == '设备借用(预约冰箱)申请' ||
													item.name == '设备借用(全款购买)申请'
												"
												>{{ item.data.code }}</span
											>
										</div>
										<div class="shenqing-main1">
											<span> 组织： </span>
											<span v-if="item.name == '采购需求提报'">{{ item.data.partitionName }}</span>
											<span v-if="item.name == '采购需求转化'">{{ '营销中心' }}</span>
											<span v-if="item.name == '采购发货申请' || item.name == '采购取消发货申请'">
												{{ item.data.regionName }} - {{ item.data.partitionName }} - {{ item.data.departmentName }}</span
											>
											<span v-if="item.name == '设备借用(在用冰箱)申请'">
												{{ item.data.regionName }} - {{ item.data.partitionName }} - {{ item.data.departmentName }} - {{ item.data.officeName }}</span
											>
											<!-- <el-text>{{ item.data.regionName || '--' }}</el-text> <el-text v-if="item.data.partitionName">{{ item.data.partitionName || '--' }}</el-text> <el-text v-if="item.data.departmentName">{{ item.data.departmentName || '--'}}</el-text> -->
											<span
												v-if="
													item.name == '采购订单取消申请' ||
													item.name == '设备借用(预约冰箱)申请' ||
													item.name == '设备借用(预约冰箱)取消申请' ||
													item.name == '设备借用(全款购买)申请' ||
													item.name == '设备借用(全款购买)取消申请'
												"
												>{{ xiangqing.data?.regionName + '-' + xiangqing.data?.partitionName + '-' + xiangqing.data?.departmentName }}</span
											>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
									</template>
									<template v-else-if="item.name == '计次翻新申请'">
										<div class="shenqing-main1">
											<span>E站： </span>
											<span v-if="item.data.warehouseName">{{ item.data.warehouseCode + ' - ' + item.data.warehouseName }}</span>
										</div>
										<div class="shenqing-main1">
											<span>设备编号：</span>
											<span>{{ item.data.assetCode }}</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
									</template>
									<template v-else-if="item.name == '计次翻新延期申请'">
										<div class="shenqing-main1">
											<span>E站： </span>
											<span v-if="item.data.warehouseName">{{ item.data.warehouseCode + ' - ' + item.data.warehouseName }}</span>
										</div>
										<div class="shenqing-main1">
											<span>设备编号：</span>
											<span>{{ item.data.assetCode }}</span>
										</div>
										<div class="shenqing-main1">
											<span>组织：</span>
											<span>
												{{ item.data.regionName ?  item.data.regionName + '-' : '--'
												}}{{  item.data.partitionName ?  item.data.partitionName + '-' : ''
												}}{{  item.data.departmentName ?  item.data.departmentName + '-' : ''
												}}{{  item.data.officeName ?  item.data.officeName : '--' }}
											</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
									</template>
									<template v-else-if="item.name == '清洁包装延期申请'">
										<div class="shenqing-main1">
											<span>E站： </span>
											<span v-if="item.data.warehouseName">{{ item.data.warehouseCode + ' - ' + item.data.warehouseName }}</span>
										</div>
										<div class="shenqing-main1">
											<span>设备编号：</span>
											<span>{{ item.data.assetCode }}</span>
										</div>
										<div class="shenqing-main1">
											<span>组织：</span>
											<span>
												{{ item.data.regionName ?  item.data.regionName + '-' : '--'
												}}{{  item.data.partitionName ?  item.data.partitionName + '-' : ''
												}}{{  item.data.departmentName ?  item.data.departmentName + '-' : ''
												}}{{  item.data.officeName ?  item.data.officeName : '--' }}
											</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
									</template>
									<template v-else>
										<div class="shenqing-main1" v-if="item.name != '投放申请'">
											<span>申请数量：</span>
											<span v-if="item.data.applicationsNum">{{ item.data.applicationsNum }}</span>
											<span v-if="item.data.count">{{ item.data.count }}</span>
										</div>
										<div class="shenqing-main1" v-if="item.data.importPartitionName">
											<span>划入大区：</span>
											<span v-if="item.data.importPartitionName">{{ item.data.importPartitionName }}</span>
										</div>
										<div class="shenqing-main1" v-if="item.name != '投放申请'">
											<span>划入营业部：</span>
											<span v-if="item.data.importDepartmentName">{{ item.data.importDepartmentName }}</span>
											<span v-if="item.data.toDeptName">{{ item.data.toDeptName }}</span>
										</div>
										<div class="shenqing-main1">
											<span>申请时间：</span>
											<span>{{ item.startTime }}</span>
										</div>
									</template>
								</div>
							</div>
						</li>
						<p v-if="loading" v-loading="loading" customClass="customClass" element-loading-text="拼命加载中" class="loading" />
						<p v-if="noMore()" class="loading">没有更多了</p>
					</ul>
				</div>
			</div>
			<div class="right bg" v-if="detail">
				<div class="right-top">
					<h2>审批详情</h2>
				</div>
				<div class="right-1 flex">
					<div>
						<img src="./img/jml.png" alt="" />
					</div>
					<div style="margin-left: 15px">
						<div class="flex">
							<h2>{{ xiangqing.startUserName }}的{{ xiangqing.name }}</h2>
							<span class="right-1-span">{{ getStatusText(xiangqing.status, xiangqing.name, xiangqing.statusStr) }}</span>
						</div>
						<div class="mt-1">
							<span>{{ xiangqing.startUserRole }}</span>
						</div>
					</div>
				</div>
				<div class="right-2">
					<div v-if="xiangqing.name == '投放申请'">
						<el-card>
							<template #header>
								<div class="title">基础信息</div>
							</template>
							<div class="top-content">
								<div class="top-content-item-f">
									<label>投放申请单号:</label>
									{{ xiangqing.serialNumber }}
								</div>
								<div class="top-content-item-f">
									<label>收押模式:</label>
									{{ xiangqing.depositType == 0 ? '全押' : xiangqing.depositType == 1 ? '减押' : xiangqing.depositType == 2 ? '免减押' : '' }}
								</div>
								<div class="top-content-item-f">
									<label>营业所:</label>
									{{ xiangqing.officeName }}
								</div>
								<div class="top-content-item">
									<label>单据状态:</label>
									{{ xiangqing.status === 0 ? '新建' : adverDocumentStatusEnum.Status[xiangqing.status] }}
								</div>
								<div class="top-content-item">
									<label>战区:</label>
									{{ xiangqing.regionName }}
								</div>
								<div class="top-content-item">
									<label>申请人:</label>
									{{ xiangqing.applyName }}
								</div>
								<div class="top-content-item">
									<label>申请来源:</label>
									<span v-if="xiangqing.sourceType == 0">今麦郎-管理版</span>
									<span v-else-if="xiangqing.sourceType == 1">勤策</span>
									<span v-else-if="xiangqing.sourceType == 2">网点通</span>
								</div>
								<div class="top-content-item">
									<label>营业部:</label>
									{{ xiangqing.departmentName }}
								</div>
								<div class="top-content-item">
									<label>申请时间:</label>
									{{ xiangqing.createAt }}
								</div>
							</div>
						</el-card>
						<el-card class="mt-20px">
							<template #header>
								<div class="title">客户信息</div>
							</template>
							<div class="top-content">
								<div class="top-content-item">
									<label>客户编号:</label>
									{{ xiangqing.customerCode }}
								</div>
								<div class="top-content-item">
									<label>签约人:</label>
									{{ xiangqing.contractName }}
								</div>
								<div class="top-content-item">
									<label>联系人:</label>
									{{ xiangqing.contactName }}
								</div>

								<div class="top-content-item">
									<label>客户名称:</label>
									{{ xiangqing.customerName }}
									<span style="margin-left: 5px; color: #bb1b1b; cursor: pointer" @click="toImgDetail(1)" v-if="xiangqing.businessLicense">查看</span>
								</div>
								<div class="top-content-item">
									<label>签约人电话:</label>
									{{ xiangqing.contractPhone }}
								</div>
								<div class="top-content-item">
									<label>联系人电话:</label>
									{{ xiangqing.contactPhone }}
								</div>

								<div class="top-content-item">
									<label>客户地址:</label>
									{{ xiangqing.customerAddress }}
								</div>
								<div class="top-content-item">
									<label>身份证:</label>
									{{ xiangqing.identNo }}
									<span style="margin-left: 5px; color: #bb1b1b; cursor: pointer" @click="toImgDetail(2)" v-if="xiangqing.idCardFront">查看</span>
								</div>
								<div class="top-content-item">
									<label>银行卡号:</label>
									{{ xiangqing.bankAccountNo }}
								</div>
								<div class="top-content-item">
									<label>省市区:</label>
									<text v-if="xiangqing.province">{{ xiangqing.province + '/' + xiangqing.city + '/' + xiangqing.district }}</text>
								</div>
								<!--        <div class="top-content-item">-->
								<!--          <label>客户资质:</label>-->
								<!--          <span style="margin-left: 5px;color: #bb1b1b;cursor: pointer" @click="toImgDetail(3)" v-if="xiangqing.photoUrl">查看</span>-->
								<!--        </div>-->
								<div class="top-content-item">
									<label>经度:</label>
									{{ xiangqing.lon }}
								</div>
								<div class="top-content-item">
									<label>纬度:</label>
									{{ xiangqing.lat }}
								</div>
								<div class="w100 m15">
									<label>备注:</label>
									{{ xiangqing.photoNote }}
								</div>
							</div>
						</el-card>
						<el-card class="mt-20px">
							<template #header>
								<div class="title">设备信息</div>
							</template>
							<div class="top-content">
								<div class="top-content-item">
									<label>品牌:</label>
									{{ xiangqing.deviceBrand }}
								</div>
								<div class="top-content-item">
									<label>设备属性:</label>
									{{ xiangqing.deviceType == 0 ? '全新机' : xiangqing.deviceType == 1 ? '次新机' : '' }}
								</div>
								<!-- <div class="top-content-item">
								<label>设备条码:</label>
								{{xiangqing.assetCode}}
							</div> -->
								<div class="top-content-item">
									<label>设备规格:</label>
									{{ xiangqing.deviceModel }}
								</div>
								<!--          <div class="top-content-item">-->
								<!--            <label>厂商:</label>-->
								<!--            {{xiangqing.manufacturerName}}-->
								<!--          </div>-->
								<div class="top-content-item">
									<label>仓库名称:</label>
									{{ xiangqing.warehouseVirtuallyName }}
								</div>
								<div class="top-content-item">
									<label>仓库编码:</label>
									{{ xiangqing.warehouseVirtuallyCode }}
								</div>
								<div class="top-content-item">
									<label>服务商名称:</label>
									{{ xiangqing.wmName }}
								</div>
							</div>
						</el-card>
						<el-card class="mt-20px">
							<template #header>
								<div class="title">合约信息</div>
							</template>
							<div class="top-content">
								<div class="top-content-item">
									<label>合同号:</label>
									{{ xiangqing.contractNo }}
								</div>
								<div class="top-content-item" v-if="xiangqing.depositType == 0">
									<label>押金收据号:</label>
									{{ xiangqing.depositNumber }}
								</div>
								<div class="top-content-item">
									<label>押金:</label>
									{{ xiangqing.depositAmount }}
								</div>
								<div class="top-content-item">
									<label>纯度标准:</label>
									{{ xiangqing.objectDisplay }}%
								</div>
								<div class="top-content-item">
									<label>SKU标准:</label>
									{{ xiangqing.objectCategory }}
								</div>
							</div>
						</el-card>
					</div>
					<div v-else-if="xiangqing.name == '退机申请'">
						<el-card>
							<template #header>
								<div class="title">基础信息</div>
							</template>
							<div class="top-content">
								<div class="top-content-item-f">
									<label>退机申请单号:</label>
									{{ xiangqing.serialNumber }}
								</div>
								<div class="top-content-item-f">
									<label>收押模式:</label>
									{{ xiangqing.depositType == 0 ? '全押' : xiangqing.depositType == 1 ? '减押' : xiangqing.depositType == 2 ? '免减押' : '' }}
								</div>

								<div class="top-content-item-f">
									<label>单据状态:</label>
									{{ xiangqing.status === 0 ? '新建' : adverDocumentStatusEnum.tuijiStatus[xiangqing.status] }}
								</div>
								<div class="top-content-item">
									<label>战区:</label>
									{{ xiangqing.regionName }}
								</div>
								<div class="top-content-item">
									<label>大区:</label>
									{{ xiangqing.partitionName }}
								</div>
								<div class="top-content-item">
									<label>营业部:</label>
									{{ xiangqing.departmentName }}
								</div>
								<div class="top-content-item">
									<label>营业所:</label>
									{{ xiangqing.officeName }}
								</div>
								<div class="top-content-item">
									<label>申请人:</label>
									{{ xiangqing.applyName }}
								</div>
								<div class="top-content-item">
									<label>申请来源:</label>
									<span v-if="xiangqing.sourceType == 0">今麦郎-店主版</span>
									<span v-else-if="xiangqing.sourceType == 1">今麦郎-管理版</span>
									<span v-else-if="xiangqing.sourceType == 2">勤策</span>
									<span v-else-if="xiangqing.sourceType == 3">网点通</span>
								</div>

								<div class="top-content-item">
									<label>申请时间:</label>
									{{ xiangqing.createAt }}
								</div>
							</div>
						</el-card>
						<el-card class="mt-20px">
							<template #header>
								<div class="title">客户信息</div>
							</template>
							<div class="top-content">
								<div class="top-content-item">
									<label>客户编号:</label>
									{{ xiangqing.customerCode }}
								</div>
								<div class="top-content-item">
									<label>签约人:</label>
									{{ xiangqing.contractName }}
								</div>
								<div class="top-content-item">
									<label>联系人:</label>
									{{ xiangqing.contactName }}
								</div>

								<div class="top-content-item">
									<label>客户名称:</label>
									{{ xiangqing.customerName }}
									<span style="margin-left: 5px; color: #bb1b1b; cursor: pointer" @click="toImgDetail(1)" v-if="xiangqing.businessLicense">查看</span>
								</div>
								<div class="top-content-item">
									<label>渠道:</label>
									{{ xiangqing.channelName }}
								</div>
								<div class="top-content-item">
									<label>客户阶别:</label>
									{{ xiangqing.customerLevel }}
								</div>
								<div class="top-content-item">
									<label>退机原因:</label>
									{{ xiangqing.reason == 0 ? '冰箱质量问题' : xiangqing.reason == 1 ? '冰箱性能问题' : xiangqing.reason == 2 ? '不想要了' : '' }}
								</div>
								<div class="top-content-item">
									<label>备注:</label>
									{{ xiangqing.note }}
								</div>
							</div>
						</el-card>
						<el-card class="mt-20px">
							<template #header>
								<div class="title">设备信息</div>
							</template>
							<div class="top-content">
								<div class="top-content-item">
									<label>品牌:</label>
									{{ xiangqing.deviceBrand }}
								</div>
								<div class="top-content-item">
									<label>设备属性:</label>
									{{ xiangqing.deviceType == 0 ? '全新机' : xiangqing.deviceType == 1 ? '次新机' : '' }}
								</div>
								<div class="top-content-item">
									<label>设备条码:</label>
									{{ xiangqing.assetCode }}
								</div>
								<div class="top-content-item">
									<label>设备规格:</label>
									{{ xiangqing.deviceModel }}
								</div>

								<div class="top-content-item">
									<label>仓库名称:</label>
									{{ xiangqing.warehouseVirtuallyName }}
								</div>
								<div class="top-content-item">
									<label>仓库编码:</label>
									{{ xiangqing.warehouseVirtuallyCode }}
								</div>
								<div class="top-content-item">
									<label>服务商名称:</label>
									{{ xiangqing.wmName }}
								</div>
								<div class="top-content-item">
									<label>押金:</label>
									{{ xiangqing.depositAmount + '元' }}
								</div>
								<div class="top-content-item">
									<label>投放时间:</label>
									{{ xiangqing.devPosStatusTime }}
								</div>
								<div class="top-content-item">
									<label>在店天数:</label>
									{{ xiangqing.inShopDays + '天' }}
								</div>
							</div>
						</el-card>
					</div>
					<div v-else-if="xiangqing.name == '锁机申请' || xiangqing.name == '解锁申请'">
						<el-row class="margin-10">
							<el-col :span="12">
								<span>申请理由：</span>
								<span>{{ xiangqing.lockReasonShortStr }}</span>
							</el-col>
							<el-col :span="12" v-if="xiangqing.deviceInfo">
								<span v-if="xiangqing.deviceInfo.customerId"
									>门店编码/名称：{{ xiangqing.deviceInfo.customerCode + xiangqing.deviceInfo.customerName }}</span
								>
								<span v-else>E站编码/名称{{ xiangqing.deviceInfo.warehouseVirtuallyCode + xiangqing.deviceInfo.warehouseVirtuallyName }}</span>
							</el-col>
						</el-row>
						<el-row class="margin-10">
							<el-col :span="12">
								<span>设备条码：</span>
								<span>{{ xiangqing.assetCode }}</span>
							</el-col>
							<el-col :span="12" v-if="xiangqing.deviceInfo">
								<span>组织：</span>
								<span v-if="xiangqing.deviceInfo.customerId">{{
									xiangqing.regionName + '-' + xiangqing.partitionName + '-' + xiangqing.departmentName + '-' + xiangqing.officeName
								}}</span>
								<span v-else>{{ xiangqing.regionName + '-' + xiangqing.partitionName + '-' + xiangqing.departmentName }}</span>
							</el-col>
						</el-row>
						<el-row class="margin-10">
							<el-col :span="12">
								<span>详细明细：</span>
								<span>{{ xiangqing.lockReason }}</span>
							</el-col>
						</el-row>
						<el-divider />
						<el-row class="margin-10">
							<el-col :span="18">
								<div class="margin-botton-10">近3天照片：</div>
								<div v-if="xiangqing.recentPhotoList !== null" class="flex row-box">
									<div v-for="item in xiangqing.recentPhotoList" :key="item.id" class="image-box" @click="clickFangDaButton()">
										<el-image :src="item.pic0" fit="fill" class="image-bx"></el-image>
										<el-image :src="fangda" fit="fill" class="image-fangda"></el-image>
										<div class="image-footer flex justify-around">
											<div>{{ item.time }}</div>
											<div>纯度{{ item.iceRoadRatio0 }}%</div>
										</div>
									</div>
								</div>
								<div v-else class="zanwutupian-box">
									<div><el-image :src="zanwutupian"></el-image></div>
									<div>近3天无冰箱照片</div>
								</div>
							</el-col>
							<el-col :span="6">
								<div v-if="xiangqing.photoUrl" class="margin-botton-10">冰箱陈列照片：</div>
								<div v-if="xiangqing.photoUrl" class="flex justify-between row-box">
									<div v-if="xiangqing.photoUrl" class="image-box">
										<el-image :src="xiangqing.photoUrl" fit="fill" class="image-bx"></el-image>
									</div>
								</div>
							</el-col>
						</el-row>
					</div>
					<div v-else-if="xiangqing.name == '系统交接申请'">
						<el-row class="margin-10">
							<span>所属分部：</span>{{ xiangqing.data.partitionName }} {{ xiangqing.data.handoverUserDepartmentName }}
						</el-row>
						<el-row class="margin-10"> <span>系统交接人：</span>{{ xiangqing.data.handoverUserName }} </el-row>
						<el-row class="margin-10"> <span>系统被交接人：</span>{{ xiangqing.data.receiveUserName }} </el-row>
						<el-row class="margin-10"> <span>交接内容：</span>{{ xiangqing.data.content }} </el-row>
					</div>
					<div v-else-if="xiangqing.name == '设备借用'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">经销商：{{ xiangqing.data.dealerAccount + ' ' + xiangqing.data.dealerCorpName }}</el-col>
								<el-col :span="12">法人：{{ xiangqing.data.dealerArtificialName }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">星级：{{ xiangqing.data.dealerStar }}</el-col>
								<el-col :span="12"
									>组织：{{
										xiangqing.data.regionName +
										'-' +
										xiangqing.data.partitionName +
										'-' +
										xiangqing.data.departmentName +
										'-' +
										xiangqing.data.officeName
									}}</el-col
								>
							</el-row>
						</div>
						<el-divider />
						<div>
							<el-row class="margin-10">
								<el-col :span="12">申请单号: {{ xiangqing.data.serialNumber }}</el-col>
								<el-col :span="12"
									>借用类型:
									{{ xiangqing.data.type == 1 ? '24年冰箱' : xiangqing.data.type == 2 ? '在库冰箱' : xiangqing.data.type == 3 ? '预约' : '' }}</el-col
								>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">申请数量: {{ utils.toThousands(xiangqing.data.borrowNum) }}台</el-col>
								<el-col :span="12">50%押金总额: {{ utils.toThousands(xiangqing.data.depositTotal) }}元</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">门店已付押金: {{ utils.toThousands(xiangqing.data.depositPaid) }}元</el-col>
								<el-col :span="12">经销商需支付押金: {{ utils.toThousands(xiangqing.data.depositDealer) }}元</el-col>
							</el-row>
						</div>
						<div class="table-box">
							<el-table
								border
								:data="xiangqing.data.totalDetailList"
								:cell-style="{ borderBottomColor: '#E1E1D8' }"
								:row-style="{ backgroundColor: '#F3F3E5' }"
								:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
								style="width: 100%"
							>
								<el-table-column prop="specification" label="规格型号" align="center" />
								<el-table-column show-overflow-tooltip prop="num" label="数量(台)" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.num == undefined" style="width: 20%; margin-left: 40%" />
										<span>{{ utils.toThousands(scope.row.num) }}</span>
									</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip prop="depositTotal" label="总押金(元)" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.depositTotal == undefined" style="width: 20%; margin-left: 40%" />
										<span>{{ utils.toThousands(scope.row.depositTotal) }}</span>
									</template>
								</el-table-column>
							</el-table>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '设备交接申请'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">申请单号：{{ xiangqing.serialNumber }}</el-col>
								<el-col :span="12">交接数量(台)：{{ xiangqing.data.handoverNum }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12"
									>原组织：{{
										xiangqing.data.oldRegionName +
										' ' +
										(xiangqing.data.oldPartitionName ? xiangqing.data.oldPartitionName : '') +
										' ' +
										(xiangqing.data.oldDepartmentName ? xiangqing.data.oldDepartmentName : '') +
										' ' +
										(xiangqing.data.oldOfficeName ? xiangqing.data.oldOfficeName : '')
									}}</el-col
								>
							</el-row>
						</div>
						<el-divider />

						<div>
							<el-row class="margin-10">
								<h4>交接后经销商</h4>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">经销商账号：{{ xiangqing.data.newDealerAccount || '--' }}</el-col>
								<el-col :span="12">经销商名称：{{ xiangqing.data.newDealerNcName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">押金：{{ xiangqing.data.newDepositAmount ? xiangqing.data.newDepositAmount + '元' : '--' }}</el-col>
								<el-col :span="12">营业部E站编号：{{ xiangqing.data.newWarehouseCode || '--' }}</el-col>
							</el-row>
						</div>
						<el-divider />
						<div>
							<el-row class="margin-10">
								<h4>交接前经销商</h4>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">经销商账号：{{ xiangqing.data.oldDealerAccount || '--' }}</el-col>
								<el-col :span="12">经销商名称：{{ xiangqing.data.oldDealerNcName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">押金：{{ xiangqing.data.oldDepositAmount ? xiangqing.data.oldDepositAmount + '元' : '--' }}</el-col>
								<el-col :span="12">营业部E站编号：{{ xiangqing.data.oldWarehouseCode || '--' }}</el-col>
							</el-row>
						</div>

						<el-divider />
						<div class="table-box">
							<el-table
								border
								:data="detailList"
								:cell-style="{ borderBottomColor: '#E1E1D8'}" 	
								:row-style="{ backgroundColor: '#F3F3E5' }" 
								:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
								style="width: 100%"
							>
								<el-table-column show-overflow-tooltip fixed prop="assetCode" label="设备条码" min-width="160" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />

										{{ scope.row.assetCode }}
									</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />

										{{ scope.row.brand }}
									</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="140" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.specification == undefined" style="width: 20%; margin-left: 40%" />
										{{ scope.row.specification }}
									</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip prop="newOldLevelName" label="设备属性" min-width="140" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.newOldLevelName == undefined" style="width: 20%; margin-left: 40%" />

										{{ scope.row.newOldLevelName }}
									</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip prop="isFaultName" label="是否异常" min-width="100" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.isFaultName == undefined" style="width: 20%; margin-left: 40%" />
										{{ scope.row.isFaultName }}
									</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip prop="faultPhoto" label="异常照片" min-width="120" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.faultPhoto == undefined" style="width: 20%; margin-left: 40%" />
										<span class="blue-link" @click="clickFaultPhoto(scope.row.faultPhoto)">{{ scope.row.faultPhoto }}</span>
									</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip prop="faultRemark" label="异常描述" min-width="100" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.faultRemark == undefined" style="width: 20%; margin-left: 40%" />

										{{ scope.row.faultRemark }}
									</template>
								</el-table-column>
								
								<el-table-column show-overflow-tooltip prop="confirmByName" label="交接确认人" min-width="180" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.confirmByName == undefined" style="width: 20%; margin-left: 40%" />

										{{ scope.row.confirmByName }}
									</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip prop="confirmAt" label="交接确认时间" min-width="200" align="center">
									<template #default="scope">
										<el-divider v-if="scope.row.confirmAt == undefined" style="width: 20%; margin-left: 40%" />

										{{ scope.row.confirmAt }}
									</template>
								</el-table-column>
								
								
							</el-table>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '备用金提取申请'">
						<el-row class="margin-10"> <span>申请单号：</span>{{ xiangqing.data.serialNumber }} </el-row>
						<el-row class="margin-10">
							<span>组织：</span
							>{{
								xiangqing.data.regionName + '-' + xiangqing.data.partitionName + '-' + xiangqing.data.departmentName + '-' + xiangqing.data.officeName
							}}
						</el-row>
						<el-row class="margin-10"> <span>经销商账号：</span>{{ xiangqing.data.dealerAccount }} </el-row>
						<el-row class="margin-10"> <span>经销商名称：</span>{{ xiangqing.data.ncDealerName }} </el-row>
						<el-row class="margin-10">
							<span>提取类型：</span>{{ xiangqing.data.type == 1 ? '备用金账余' : xiangqing.data.type == 2 ? '备用金返利' : '' }}
						</el-row>
						<el-row class="margin-10"> <span>提取金额：</span>{{ xiangqing.data.money }}元 </el-row>
						<el-row class="margin-10"> <span>提取原因：</span>{{ xiangqing.data.reason }} </el-row>
					</div>
					<div v-else-if="xiangqing.name == '月度需求计划-申请'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">计划年月：{{ xiangqing.data.year + '年' + xiangqing.data.month + '月' }}</el-col>
								<el-col :span="12">申请数量：{{ xiangqing.data.totalDemandNum }}台</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">组织：{{ xiangqing.data.regionName }}</el-col>
							</el-row>
						</div>
						<div class="table-card-box">
							<div class="table-card" v-for="(item, index) in xiangqing.data.detailVirtuallyPo" :key="index">
								<div>{{ item.virtuallyCode + item.virtuallyName }}</div>
								<div class="fuTishi-table">{{ item.warehouseAddress }}</div>
								<el-table
									border
									:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
									:row-style="{ backgroundColor: '#F3F3E5' }"
									:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
									v-loading="loading"
									:data="item.detailPo"
									:key="index"
									style="width: 100%"
									max-height="35vh"
								>
									<el-table-column show-overflow-tooltip type="index" label="序号" min-width="80" align="center"> </el-table-column>
									<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="180" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.brand }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="180" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.specification == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.specification }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="demandNum" label="需求数量" min-width="180" align="center">
										<template #default="scope">
											{{ scope.row.demandNum }}
										</template>
									</el-table-column>
								</el-table>
							</div>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '月度需求计划-作废'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">计划年月：{{ xiangqing.data.year + '年' + xiangqing.data.month + '年' }}</el-col>
								<el-col :span="12">申请数量：{{ xiangqing.data.demandNum }}台</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">组织：{{ xiangqing.data.regionName }}</el-col>
							</el-row>
						</div>
						<div class="table-card-box">
							<div class="table-card">
								<div>{{ xiangqing.data.virtuallyCode + xiangqing.data.virtuallyName }}</div>
								<div class="fuTishi-table">{{ xiangqing.data.warehouseAddress }}</div>
								<el-table
									border
									:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
									:row-style="{ backgroundColor: '#F3F3E5' }"
									:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
									v-loading="loading"
									:data="xiangqing.data.detailPo"
									style="width: 100%"
									max-height="35vh"
								>
									<el-table-column show-overflow-tooltip type="index" label="序号" min-width="80" align="center"> </el-table-column>
									<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="180" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.brand }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="180" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.specification == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.specification }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="demandNum" label="需求数量" min-width="180" align="center">
										<template #default="scope">
											{{ scope.row.demandNum }}
										</template>
									</el-table-column>
								</el-table>
							</div>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '采购需求提报'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">申请单号：{{ xiangqing.data?.code || '--' }}</el-col>
								<el-col :span="12">规格型号：{{ xiangqing.data?.devSpecification || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">组织：{{ xiangqing.data?.partitionName || '--' }}</el-col>
								<el-col :span="12">品牌：{{ xiangqing.data?.brand || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">年度：{{ xiangqing.data?.year || '--' }}</el-col>
								<el-col :span="12">数量：{{ xiangqing.data?.num || '--' }}台</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">版本：{{ xiangqing.data?.version || '--' }}</el-col>
								<el-col :span="12">申请时间：{{ xiangqing.data?.createAt || '--' }}</el-col>
							</el-row>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '采购需求转化'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">申请单号：{{ xiangqing.data?.code || '--' }}</el-col>
								<el-col :span="12">年度：{{ xiangqing.data?.year || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">组织：{{ '营销中心' }}</el-col>
								<el-col :span="12">到货月度：{{ xiangqing.data?.arrivalMonth || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">申请时间：{{ xiangqing.data?.createAt || '--' }}</el-col>
								<el-col :span="12">需求数量：{{ xiangqing.data?.num || '--' }}台</el-col>
							</el-row>
						</div>
						<div class="table-card-box">
							<div class="table-card">
								<el-table
									border
									:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
									:row-style="{ backgroundColor: '#F3F3E5' }"
									:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
									v-loading="loading"
									:data="xiangqing.data?.details"
									style="width: 100%"
									max-height="35vh"
								>
									<el-table-column show-overflow-tooltip type="index" label="序号" min-width="70" align="center"> </el-table-column>
									<el-table-column show-overflow-tooltip prop="devSpecification" label="规格型号" min-width="160" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.devSpecification }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="version" label="版本" min-width="80" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.version == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.version }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.brand }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="manufacturer" label="冰箱厂商" min-width="100" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.manufacturer == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.manufacturer }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="num" label="备产数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.num }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="demandNum" label="分配比例(%)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.allocationRatio }}
										</template>
									</el-table-column>
								</el-table>
							</div>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '采购发货申请' || xiangqing.name == '采购取消发货申请'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">申请单号：{{ xiangqing.data?.code || '--' }}</el-col>
								<el-col :span="12"
									>组织：{{ xiangqing.data?.regionName + '-' + xiangqing.data?.partitionName + '-' + xiangqing.data?.departmentName }}</el-col
								>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">申请时间：{{ xiangqing.data?.createAt || '--' }}</el-col>
								<el-col :span="12">营业部E站编号：{{ xiangqing.data?.virtuallyCode || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">年度：{{ xiangqing.data?.year || '--' }}</el-col>
								<el-col :span="12">营业部E站名称：{{ xiangqing.data?.virtuallyName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">到货月度：{{ xiangqing.data?.arrivalMonth || '--' }}</el-col>
								<el-col :span="12">E站类型： {{ xiangqing.data?.warehouseType || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">申请数量：{{ xiangqing.data?.num || '--' }}台</el-col>
								<el-col :span="12">E站地址: {{ xiangqing.data?.address || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">经销商编号(ERP): {{ xiangqing.data?.dealerCode || '--' }}</el-col>
								<el-col :span="12">经销商名称：{{ xiangqing.data?.dealerName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10" v-if="xiangqing.name == '采购取消发货申请'">
								<el-col :span="12">取消原因：{{ xiangqing.data?.cancelReason || '--' }}</el-col>
								<el-col :span="12"
									>取消附件：
									<span
										style="margin-left: 5px; color: #bb1b1b; cursor: pointer"
										@click="toImgDetail('cgqxfhsq')"
										v-if="xiangqing.data?.cancelFileUrl"
										>查看</span
									></el-col
								>
							</el-row>
						</div>
						<div class="table-card-box" v-for="(item, index) in xiangqing.data?.allocationDetailBos" :key="index">
							<div class="table-card">
								<div class="f-j-c-s-b table-row">
									<div class="title">
										{{ item.brand + item.devSpecification }} {{ ' - ' + item.version }} {{ ' 数量:(' + (item.applyNum || '--') + ')' }}
									</div>
									<div class="name">
										总计：<span style="color: red">{{ item.num }}</span
										>台
									</div>
								</div>
								<el-table
									border
									:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
									:row-style="{ backgroundColor: '#F3F3E5' }"
									:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
									v-loading="loading"
									:data="item.allocationManufacturerBos"
									style="width: 100%"
									max-height="35vh"
								>
									<el-table-column show-overflow-tooltip prop="manufacturer" label="冰箱厂商" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.manufacturer }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="deliverNum" label="可发货数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.deliverNum }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="allocationNum" label="当前分配数量(台)" min-width="140" align="center">
										<template #default="scope">
											<el-input-number
												v-if="xiangqing.name == '采购发货申请' && scsbzgShow"
												v-model="scope.row.allocationNum"
												:precision="0"
												:step="1"
												step-strictly
												:min="0"
												:max="50000"
												@change="clickAllocationNumRow(scope.row, scope.$index, index, item)"
											>
											</el-input-number>
											<span v-else>{{ scope.row.allocationNum }}</span>
										</template>
									</el-table-column>
								</el-table>
							</div>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '采购订单取消申请'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">申请单号：{{ xiangqing.data?.orderNum }}</el-col>
								<el-col :span="12"
									>组织：{{ xiangqing.data?.regionName + '-' + xiangqing.data?.partitionName + '-' + xiangqing.data?.departmentName }}</el-col
								>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">申请时间：{{ xiangqing.data?.createAt || '--' }}</el-col>
								<el-col :span="12">E站类型：{{ xiangqing.data?.warehouseType || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">购买模式：{{ xiangqing.data?.buyingPattern || '--' }}</el-col>
								<el-col :span="12">E站归属：{{ xiangqing.data?.warehouseBelong || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">规格型号：{{ xiangqing.data?.devSpecification || '--' }}</el-col>
								<el-col :span="12">营业部E站编号：{{ xiangqing.data?.virtuallyCode || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">品牌：{{ xiangqing.data?.brand || '--' }}</el-col>
								<el-col :span="12">营业部E站名称：{{ xiangqing.data?.virtuallyName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">冰箱厂商：{{ xiangqing.data?.manufacturer || '--' }}</el-col>
								<el-col :span="12">E站地址: {{ xiangqing.data?.warehouseAddress || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">最晚到货日期: : {{ xiangqing.data?.latestArrival || '--' }}</el-col>
								<el-col :span="12">备注: {{ xiangqing.data?.remark || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">版本：{{ xiangqing.data?.version || '--' }}</el-col>
								<el-col :span="12">取消原因：{{ xiangqing.name.includes('采购') ? xiangqing?.data.cancelReason : xiangqing.cancelReason }}</el-col>
							</el-row>

							<el-row class="margin-10">
								<el-col :span="12"
									>取消附件：
									<span
										style="margin-left: 5px; color: #bb1b1b; cursor: pointer"
										@click="toImgDetail(xiangqing.name.includes('采购') ? 'PURCHASE' : 'cgddqxsq')"
										v-if="xiangqing.name.includes('采购') ? xiangqing?.data.cancelAttachment : xiangqing.cancelAttachment"
										>查看</span
									></el-col
								>
							</el-row>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '设备借用(在用冰箱)申请'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">申请单号：{{ xiangqing.data?.serialNumber || '--' }}</el-col>
								<el-col :span="12"
									>组织：{{
										xiangqing.data?.regionName + xiangqing.data?.partitionName + xiangqing.data?.departmentName + xiangqing.data?.officeName
									}}</el-col
								>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">申请时间：{{ xiangqing.data?.createAt || '--' }}</el-col>
							</el-row>
						</div>
						<div class="table-card-box">
							<div class="table-card">
								<el-table
									border
									:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
									:row-style="{ backgroundColor: '#F3F3E5' }"
									:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
									v-loading="loading"
									:data="xiangqing.data?.typeCountList"
									style="width: 100%"
									max-height="35vh"
								>
									<el-table-column show-overflow-tooltip prop="typeName" label="借用类型" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.typeName }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="total" label="冰箱总数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.total }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="completed" label="已借用数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.completed }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="unCompleted" label="未借用数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.unCompleted }}
										</template>
									</el-table-column>
								</el-table>
							</div>
						</div>
						<div>
							<el-row class="margin-10">
								<el-col :span="12">经销商账号：{{ xiangqing.data?.dealerAccount || '--' }}</el-col>
								<el-col :span="12">借用类型：{{ xiangqing.data?.typeName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">经销商名称: {{ xiangqing.data?.ncDealerName || '--' }}</el-col>
								<el-col :span="12">冰箱数量： {{ xiangqing.data?.borrowNum || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">报单系统账号: {{ xiangqing.data?.ncDealerCode || '--' }}</el-col>
								<el-col :span="12">押金金额： {{ xiangqing.data?.depositDealerPaid || '--' }}元</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">借用信息: </el-col>
							</el-row>
						</div>
						<div class="table-card-box">
							<div class="table-card">
								<el-table
									border
									:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
									:row-style="{ backgroundColor: '#F3F3E5' }"
									:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
									v-loading="loading"
									:data="xiangqing.data?.totalDetailList"
									style="width: 100%"
									max-height="35vh"
								>
									<el-table-column show-overflow-tooltip type="index" label="序号" min-width="80" align="center"> </el-table-column>
									<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.specification }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="num" label="数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.num }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="depositTotal" label="总押金(元)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.depositTotal }}
										</template>
									</el-table-column>
								</el-table>
							</div>
						</div>
						<div class="table-card-box">
							<div class="table-card">
								<el-table
									border
									:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
									:row-style="{ backgroundColor: '#F3F3E5' }"
									:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
									v-loading="loading"
									:data="xiangqing.data?.deviceList"
									style="width: 100%"
									max-height="35vh"
								>
									<el-table-column show-overflow-tooltip type="index" label="序号" min-width="70" align="center"> </el-table-column>
									<el-table-column show-overflow-tooltip prop="devPosStatusName" label="状态" min-width="100" align="center">
										<template #default="scope">
											{{ scope.row.devPosStatusName }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="shopCode" label="编号" min-width="100" align="center">
										<template #default="scope">
											{{ scope.row.shopCode }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="shopName" label="名称" min-width="100" align="center">
										<template #default="scope">
											{{ scope.row.shopName }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="devSpecification" label="规格型号" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.devSpecification }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.brand }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="assetCode" label="设备编号" min-width="160" align="center">
										<template #default="scope">
											{{ scope.row.assetCode }}
										</template>
									</el-table-column>
								</el-table>
							</div>
						</div>
					</div>
					<div
						v-else-if="
							xiangqing.name == '设备借用(预约冰箱)申请' ||
							xiangqing.name == '设备借用(预约冰箱)取消申请' ||
							xiangqing.name == '设备借用(全款购买)申请' ||
							xiangqing.name == '设备借用(全款购买)取消申请'
						"
					>
						<div>
							<el-row class="margin-10">
								<el-col :span="12">申请单号：{{ xiangqing.serialNumber || '--' }}</el-col>
								<el-col :span="12"
									>组织：{{
										xiangqing.data?.regionName + xiangqing.data?.partitionName + xiangqing.data?.departmentName + xiangqing.data?.officeName
									}}</el-col
								>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">申请时间：{{ xiangqing.data?.createAt || '--' }}</el-col>
							</el-row>
						</div>
						<div class="table-card-box">
							<div class="table-card">
								<el-table
									border
									:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
									:row-style="{ backgroundColor: '#F3F3E5' }"
									:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
									v-loading="loading"
									:data="xiangqing.typeCountList"
									style="width: 100%"
									max-height="35vh"
								>
									<el-table-column show-overflow-tooltip prop="typeName" label="借用类型" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.typeName }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="total" label="冰箱总数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.total }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="completed" label="已借用数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.completed }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="unCompleted" label="未借用数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.unCompleted }}
										</template>
									</el-table-column>
								</el-table>
							</div>
						</div>
						<div>
							<el-row class="margin-10" v-if="xiangqing.name == '设备借用(预约冰箱)取消申请' || xiangqing.name == '设备借用(全款购买)取消申请'">
								<el-col :span="12">取消原因：{{ xiangqing.cancelReason }}</el-col>
								<el-col :span="12"
									>取消附件：
									<span style="margin-left: 5px; color: #bb1b1b; cursor: pointer" @click="toImgDetail('sbjyqxsq')" v-if="xiangqing.cancelAttachment"
										>查看</span
									></el-col
								>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">经销商账号：{{ xiangqing.dealerMobile }}</el-col>
								<el-col :span="12">营业部E站编号：{{ xiangqing.virtuallyCode }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">经销商名称: {{ xiangqing.dealerCorpName }}</el-col>
								<el-col :span="12">营业部E站名称：{{ xiangqing.virtuallyName }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">报单系统账号: {{ xiangqing.ncDealerCode }}</el-col>
								<el-col :span="12">E站地址: {{ xiangqing.virtuallyAddress }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">冰箱数量: {{ xiangqing.borrowNum || '--' }}台</el-col>
								<el-col :span="12">借用类型: {{ xiangqing.typeName }}</el-col>
							</el-row>
							<el-row class="margin-10" v-if="xiangqing.name == '设备借用(预约冰箱)申请' || xiangqing.name == '设备借用(预约冰箱)取消申请'">
								<el-col :span="12">押金金额: {{ xiangqing.depositTotal || '--' }}元</el-col>
							</el-row>
							<el-row class="margin-10" v-if="xiangqing.name == '设备借用(全款购买)申请' || xiangqing.name == '设备借用(全款购买)取消申请'">
								<el-col :span="12">应付金额: {{ xiangqing.depositTotal || '--' }}元</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">借用信息: </el-col>
							</el-row>
						</div>
						<div class="table-card-box">
							<div class="table-card">
								<el-table
									border
									:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
									:row-style="{ backgroundColor: '#F3F3E5' }"
									:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
									v-loading="loading"
									:data="xiangqing.totalDetailList"
									style="width: 100%"
									max-height="35vh"
								>
									<el-table-column show-overflow-tooltip type="index" label="序号" min-width="80" align="center"> </el-table-column>
									<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="140" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.specification == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.specification }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="140" align="center">
										<template #default="scope">
											<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />
											{{ scope.row.brand }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="num" label="数量(台)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.num }}
										</template>
									</el-table-column>
									<el-table-column show-overflow-tooltip prop="depositTotal" label="金额(元)" min-width="140" align="center">
										<template #default="scope">
											{{ scope.row.depositTotal }}
										</template>
									</el-table-column>
								</el-table>
							</div>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '重新退押申请'">
						<div>
							<el-row class="margin-10">
								<h4>1.申请信息</h4>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">押金收据单号：{{ xiangqing.data.receiptNumber || '--' }}</el-col>
								<el-col :span="12">退押方式：{{ xiangqing.data.refundWay || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">门店编号：{{ xiangqing.data.customerCode || '--' }}</el-col>
								<el-col :span="12">门店名称：{{ xiangqing.data.customerName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">设备编号：{{ xiangqing.data.assetCode || '--' }}</el-col>
								<el-col :span="12">押金金额：{{ xiangqing.data.depositAmount ? xiangqing.data.depositAmount + '元' : '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">签约人姓名：{{ xiangqing.data.signUserName || '--' }}</el-col>
								<el-col :span="12">签约人身份证号：{{ xiangqing.data.signIdentNo || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">收押日期：{{ xiangqing.data.detainTime || '--' }}</el-col>
								<el-col :span="12">组织：{{ xiangqing.data.officeName ?  xiangqing.data.officeName + '-' : ''
									}}{{  xiangqing.data.departmentName ?  xiangqing.data.departmentName + '-' : ''
									}}{{  xiangqing.data.partitionName ?  xiangqing.data.partitionName + '-' : ''
									}}{{  xiangqing.data.regionName ?  xiangqing.data.regionName : '' }}</el-col>
							</el-row>
						</div>
						<el-divider />
						<div>
							<el-row class="margin-10">
								<h4>2.退押银行信息</h4>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">退押银行卡号：{{ xiangqing.data.creditCardNo || '--' }}</el-col>
								<el-col :span="12">银行：{{ xiangqing.data.bankCompany || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">银行卡开户行：{{ xiangqing.data.bank || '--' }}</el-col>
								<el-col :span="12">持卡人姓名：{{ xiangqing.data.name || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">持卡人身份证号：{{ xiangqing.data.idCardNo || '--' }}</el-col>
								<el-col :span="12">退押签约文件：
									<span style="margin-left: 5px; color: #bb1b1b; cursor: pointer" @click="clickLookFileList(xiangqing.data.fileUrls)" 
										>查看</span>
								</el-col>
							</el-row>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '计次翻新申请'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">计次翻新单号：{{ xiangqing.data.orderNo || '--'}}</el-col>
								<el-col :span="12">申请时间：{{ xiangqing.data.createAt || '--'}}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">营业部E站编号：{{ xiangqing.data.virtuallyCode || '--' }}</el-col>
								<el-col :span="12">营业部E站名称：{{ xiangqing.data.virtuallyName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">设备编号：{{ xiangqing.data.assetCode || '--' }}</el-col>
								<el-col :span="12">翻新原因：{{ xiangqing.data.renovateReason || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">翻新前照片：</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="24">
									<template v-for="(url,index) of xiangqing.data.beforeRenovatePhotos" :key="index">
										<el-image  :src="url" fit="fill" class="image-bx-fanxin" @click="toImgDetail('jcfxsq')"></el-image>
									</template>
									
								</el-col>
							</el-row>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '计次翻新延期申请'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">计次翻新单号：{{ xiangqing.data.orderNo || '--' }}</el-col>
								<el-col :span="12">申请时间：{{ xiangqing.data.createAt || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">营业部E站编号：{{ xiangqing.data.virtuallyCode || '--' }}</el-col>
								<el-col :span="12">营业部E站名称：{{ xiangqing.data.virtuallyName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10"> 
								<el-col :span="12">设备编号：{{ xiangqing.data.assetCode || '--' }}</el-col>
								<el-col :span="12">翻新原因：{{ xiangqing.data.renovateReason || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">翻新前照片：</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="24">
									<template v-for="(url,index) of xiangqing.data.beforeRenovatePhotos" :key="index">
										<el-image  :src="url" fit="fill" class="image-bx-fanxin" @click="toImgDetail('jcfxsq')"></el-image>
									</template>
									
								</el-col>
							</el-row>
							<el-row class="margin-10"> 
								<el-col :span="12">需完工时间：{{ xiangqing.data.requireCompleteTime || '--' }}</el-col>
								<el-col :span="12">延期申请时间：{{ xiangqing.data.delayApplyTime || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10"> 
								<el-col :span="12">延期申请原因：{{ xiangqing.data.delayReason  }}</el-col>
								<el-col :span="12">延期申请人：{{ xiangqing.data.approveHistory ? xiangqing.data.approveHistory[0].approveUserName : '--'}}</el-col>
							</el-row>
						</div>
					</div>
					<div v-else-if="xiangqing.name == '清洁包装延期申请'">
						<div>
							<el-row class="margin-10">
								<el-col :span="12">清洁包装单号：{{ xiangqing.data.orderNo || '--' }}</el-col>
								<el-col :span="12">申请时间：{{ xiangqing.data.createAt || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">营业部E站编号：{{ xiangqing.data.virtuallyCode || '--' }}</el-col>
								<el-col :span="12">营业部E站名称：{{ xiangqing.data.virtuallyName || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10"> 
								<el-col :span="12">设备编号：{{ xiangqing.data.assetCode || '--' }}</el-col>
								<el-col :span="12">翻新原因：{{ xiangqing.data.renovateReason || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10">
								<el-col :span="12">翻新前照片：</el-col>
							</el-row>
							<el-row class="margin-10"> 
								<el-col :span="12">需完工时间：{{ xiangqing.data.requireCompleteTime || '--' }}</el-col>
								<el-col :span="12">延期申请时间：{{ xiangqing.data.delayApplyTime || '--' }}</el-col>
							</el-row>
							<el-row class="margin-10"> 
								<el-col :span="12">延期申请原因：{{ xiangqing.data.delayReason || '--' }}</el-col>
								<el-col :span="12">延期申请人：{{ xiangqing.data.approveHistory[0].approveUserName }}</el-col>
							</el-row>
						</div>
					</div>
					
					<div v-else>
						<p v-if="xiangqing.data.exportPartitionName">
							<span>调出大区：</span>
							<span>{{ xiangqing.data.exportPartitionName }}</span>
							<span class="ml-8">调出营业部：</span>
							<span>{{ xiangqing.data.exportDepartmentName }}</span>
							<span class="ml-8">调出仓库：</span>
							<span>{{ xiangqing.data.exportWarehouseName }}</span>
						</p>
						<p v-if="xiangqing.data.importDepartmentName">
							<span>划入大区：</span>
							<span>{{ xiangqing.data.importPartitionName }}</span>
							<span class="ml-8">划入营业部：</span>
							<span>{{ xiangqing.data.importDepartmentName }}</span>
							<span class="ml-8">调入仓库：</span>
							<span>{{ xiangqing.data.importWarehouseName }}</span>
						</p>
						<p v-if="xiangqing.data.fromDeptName">
							<span>划出营业部：</span>
							<span>{{ xiangqing.data.fromDeptName }}</span>
						</p>
						<p v-if="xiangqing.data.toDeptName">
							<span>划入营业部：</span>
							<span>{{ xiangqing.data.toDeptName }}</span>
						</p>
						<p v-if="tableData">
							<el-table :data="tableData" style="width: 370px" border>
								<el-table-column show-overflow-tooltip label="品牌型号" align="center" width="150">
									<template #default="scope"> {{ scope.row.brand }} {{ scope.row.devSpecification }} </template>
								</el-table-column>
								<el-table-column show-overflow-tooltip prop="abrasion" label="设备属性" width="110" />
								<el-table-column show-overflow-tooltip prop="needNum" label="数量" width="110" />
							</el-table>
						</p>

						<p>
							<!-- 划拨数量字段 -->
							<span>申请数量：</span>
							<span v-if="xiangqing.data.applicationsNum">{{ xiangqing.data.applicationsNum }}</span>
							<span v-if="xiangqing.data.count">{{ xiangqing.data.count }}</span>
						</p>
						<p>
							<span>申请理由：</span>
							<span>{{ xiangqing.data.reason }}</span>
						</p>
					</div>
				</div>
				<div class="right-3">
					<div class="right-3-main" v-for="(item, index) in spls" :key="index">
						<div class="flex right-3-left">
							<div>
								<img src="./img/jml.png" alt="" />
							</div>
							<div class="ml-4 approveUserName-status">
								<p>{{ item.approveUserName }}</p>
								<p class="mt-2 xiao">{{ getStatusText1(item.status) }}</p>
							</div>
							<div v-if="item.remark && item.status !== 1" class="remark">审批意见：{{ item.remark }}</div>
						</div>
						<div class="right-3-right">
							<!-- <p class="xiao">{{ item.arrivalTime }}</p> -->
							<p v-if="item.time" :class="item.duration > 86400 ? 'time-color' : ''">
								{{ item.time }} <span v-if="item.step !== 1">{{ '(审批时长: ' + getTime(item.duration) + ')' }}</span>
							</p>
						</div>
					</div>
				</div>
				<div v-if="anniu == true" class="right-foot">
					<template v-if="xiangqing.name == '计次翻新申请' " >
						<button @click="jicifanxinButton(1)">清洁包装</button>
						<button @click="jicifanxinButton(2)">重新举证</button>
						<button @click="jicifanxinButton(3)">同意翻新</button>
					</template>
					<template v-else>
						<button @click="jujueanniu">拒绝</button>
						<button v-show="xiangqing.name == '投放申请' || xiangqing.name == '系统交接申请'" @click="bohuianniu">驳回</button>
						<button @click="tongyi">同意</button>
					</template>
					
				</div>
			</div>
			<!-- 驳回对话框 -->
			<div>
				<el-dialog v-model="dialogFormVisible" title="">
					<el-form :model="tongyicanshu" :rules="rules" ref="ruleFormRef" label-position="top">
						<el-form-item v-if="tongyicanshu.buttonName === '同意'" label="审批意见">
							<el-input
								v-model="tongyicanshu.comment"
								autocomplete="off"
								maxlength="50"
								:autosize="{ minRows: 4 }"
								type="textarea"
								placeholder="请填写审批意见"
							/>
						</el-form-item>
						<el-form-item v-else label="审批意见">
							<el-input
								v-model="tongyicanshu.comment"
								autocomplete="off"
								maxlength="50"
								:autosize="{ minRows: 4 }"
								type="textarea"
								placeholder="请填写审批意见"
							/>
						</el-form-item>
						<el-form-item v-if="tongyicanshu.buttonName === '驳回'" label="指定驳回角色" prop="userId">
							<el-select v-model="tongyicanshu.userId" placeholder="请选择指定驳回角色" size="large" style="width: 240px" @change="userIdChange">
								<el-option v-for="item in returnOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
					</el-form>
					<el-dialog v-model="innerVisible" width="500" title="修改E站" append-to-body>
						<el-select v-model="warehouseVirtuallyId" placeholder="请选择E站" size="large" class="mb-2">
							<el-option v-for="item in warehouseVirtuallyIdOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
						<el-select v-model="deviceBrand" placeholder="请选择品牌" size="large">
							<el-option v-for="item in deviceBrandOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
						<template #footer>
							<span class="dialog-footer">
								<el-button @click="innerVisible = false">取消</el-button>
								<el-button type="primary" @click="clickInnerVisiblequeren()"> 确认 </el-button>
							</span>
						</template>
					</el-dialog>
					<template #footer>
						<span class="dialog-footer">
							<el-button @click="dialogFormVisible = false">取消</el-button>
							<el-button type="primary" @click="bohuiqueren(ruleFormRef)"> 确认 </el-button>
						</span>
					</template>
				</el-dialog>
			</div>
		</div>
		<el-image-viewer
			v-if="showImagePreview"
			:url-list="showsrcListref"
			hide-on-click-modal
			teleported
			@close="showImagePreview = false"
			style="z-index: 3000"
		>
		</el-image-viewer>

		<el-dialog v-model="dialogFangDaShow" width="400" style="height: 680px">
			<div class="dialog-box">
				<el-carousel indicator-position="outside" height="auto" :initial-index="current">
					<el-carousel-item v-for="(item, index) in imageList" :key="index" style="height: 583px">
						<el-image :src="item.url" fit="fill" class="image-bx"></el-image>
						<div class="image-footer flex justify-around">
							<div>{{ item.time }}</div>
							<div>纯度{{ item.iceRoadRatio }}%</div>
						</div>
					</el-carousel-item>
				</el-carousel>
			</div>
		</el-dialog>
		<el-dialog
			v-model="fileInnerVisible"
			width="700"
			title="退押签约文件"
			>
			<div>
				<div v-for="(item,index) of lookFileList" :key="index" class="look-row">
					<div>{{ item }}</div>
					<el-button  default="trigger" size="small" type="primary" plain @click="clickLookFile(item)">查看</el-button>
				</div>
			</div>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="审批中心">
import { demandMonthFetchDetailByPid } from '../../api/PurchasingManagement';
import utils from '/@/utils/index';
import type { TabsPaneContext } from 'element-plus';
import {
	Approved,
	Initiated,
	Pendingapproval,
	shenpitongyi,
	shenpilishi,
	bohui,
	jujue,
	approvalReturnNodeList,
	fetchDetailByPid,
	returnInApplyFetchDetailByPid,
	approvalFetchLockDetailByPid,
} from '/@/api/cgsq';
import {
	DeviceCleanRenovateApprove
} from '/@/api/MaintenanceRenovation';
import AdverDocumentStatusEnum from '/@/dictionaries/AdverDocumentStatusEnum';
import { getbrand, shipmentSavePurchasingShipment } from '/@/api/equipment_procurement';
import {
	putInApplyFetchWarehouseList,
	putInApplyChangeWarehouseVirtually,
	purchasingRequisitionApplyFetchDetailByPid,
	purchasingTransQueryDetailByProcessId,
	purchasingTransQueryOneByProcessId,
	purchasingTransQueryOneByCancelProcessId,
	purchasingOrderQueryOrderInfoByProcessId,
	deviceCountRenovateDetailsByApplyProcessId,
	deviceCountRenovateDetailsByDelayProcessId,
	deviceCleanPackingDetailsByProcessId
} from '/@/api/common';
import { 
	dealerImprestExtractFetchDetailByPid, 
	deviceHandoverApplyFetchApplyDetailList, 
	deviceHandoverApplyHandoverSignOrder,
	deviceBorrowApplyFetchDetailByPid, 
	deviceHandoverApplyFetchDetailByPid
} from '/@/api/distributorManagement';
import {
	restartApproveInfo
} from '/@/api/deposit'
import { handoverpplyFetchDetailByPid } from '/@/api/PersonnelHandover';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import { Session, Local } from '../../utils/storage';
import { configControllerGetSubdivision } from '../../api/assetList';
import zanwutupian from '/@/assets/zanwutupian.png';
import fangda from '/@/assets/fangda.png';

dayjs.extend(duration);
const userInfo = Local.get('userInfo');
const adverDocumentStatusEnum = AdverDocumentStatusEnum;
const badges = computed(() => {
	let count = 0;
	if (organization1Show.value && organization1.value) count++;
	if (organization2Show.value && organization2.value) count++;
	if (organization3Show.value && organization3.value) count++;
	if (organization4Show.value && organization4.value) count++;
	if (organization5Show.value && organization5.value) count++;

	return count ? count : '';
});
const detailList = ref<any>([])
const loading = ref(false);
const drawerShow = ref(false);
const dialogFangDaShow = ref(false);
const fileInnerVisible = ref(false)
const lookFileList = ref([])
const imageList = ref<any>([]);
const current = ref(0);
let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const roles = Local.get('userInfo').roleIds;
const scsbzgShow = [14].some((item) => roles.includes(item)) ? true : false;
const list = ref([]);
const listQuery = ref({
	deptId: deptId,
	level: deptLevel,
});
interface options {
	value: number | string | null;
	label: number | string | null;
	level: number | string | null;
}
const organization1Show = ref(false);
const organization2Show = ref(false);
const organization3Show = ref(false);
const organization4Show = ref(false);
const organization5Show = ref(false);
const organization1 = ref();
const organization2 = ref();
const organization3 = ref();
const organization4 = ref();
const organization5 = ref();
const deptLevel1 = ref();
const deptLevel2 = ref();
const deptLevel3 = ref();
const deptLevel4 = ref();
const deptLevel5 = ref();
const organization1Name = ref<number | string | null>('');
const organization2Name = ref<number | string | null>('');
const organization3Name = ref<number | string | null>('');
const organization4Name = ref<number | string | null>('');
const organization5Name = ref<number | string | null>('');
const organization1Options = ref<options[]>([]);
const organization2Options = ref<options[]>([]);
const organization3Options = ref<options[]>([]);
const organization4Options = ref<options[]>([]);
const organization5Options = ref<options[]>([]);
// 同意和驳回的参数
interface RuleForm {
	comment: string;
	userId: string | number;
}
const innerVisible = ref(false);
const warehouseVirtuallyId = ref(null);
const warehouseVirtuallyIdOptions = ref<options[]>([]);
const deviceBrand = ref(null);
const deviceBrandOptions = ref<options[]>([]);
// 驳回
const tongyicanshu = ref({
	procInsId: '',
	taskId: '',
	type: '',
	comment: '',
	buttonName: '',
	userId: '',
	userIdObg: <any>{},
});
const ruleFormRef = ref<FormInstance>();
const rules = reactive<FormRules<RuleForm>>({
	comment: [
		{ required: true, message: '请填写审批意见', trigger: 'blur' },
		{ min: 0, max: 50, message: '最多50字符', trigger: 'blur' },
	],
	userId: [{ required: true, message: '请选择指定驳回角色', trigger: 'blur' }],
});
const returnOptions = ref<Array<any>>([]);
const actionIndex = ref(0);
// 详情显示
const detail = ref(false);
// 点击
const tableData = ref([]);
// const xiangqing = ref<any>({ data: {} });
const xiangqing = ref<any>({
	applicationsNum: '',
	data: {
		applicationsNum: '',
	},
});
const spls = ref<any>([]);
const getTime = (val: any) => {
	// return dayjs.duration(val, 'seconds').format('HH:mm:ss');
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
const detailPo = ref<any>([]);

const handledetail = async (val: any, index: any) => {
	actionIndex.value = index;
	detail.value = true;
	console.log('qqqqqqqq', val);
	xiangqing.value = val;
	tableData.value = val.data.pos;
	tongyicanshu.value.taskId = val.taskId;
	tongyicanshu.value.procInsId = val.procInsId;
	tongyicanshu.value.type = val.type;
	const parmas = {
		processId: val.procInsId,
	};
	if (xiangqing.value.name == '投放申请') {
		fetchDetailByPid(val.procInsId).then((res) => {
			if (res.data) {
				xiangqing.value = Object.assign(xiangqing.value, res.data);

				getPutInApplyFetchWarehouseList(xiangqing.value.customerId);
			}
		});
	}
	if (xiangqing.value.name == '退机申请') {
		returnInApplyFetchDetailByPid(val.procInsId).then((res) => {
			if (res.data) {
				xiangqing.value = Object.assign(xiangqing.value, res.data);
			}
		});
	}

	if (xiangqing.value.name == '锁机申请' || xiangqing.value.name == '解锁申请') {
		approvalFetchLockDetailByPid(val.procInsId).then((res) => {
			if (res.data) {
				xiangqing.value = Object.assign(xiangqing.value, res.data);
			}
		});
	}
	if (xiangqing.value.name == '系统交接申请') {
		handoverpplyFetchDetailByPid(val.procInsId).then((res) => {
			if (res.data) {
				xiangqing.value = Object.assign(xiangqing.value, res.data);
			}
		});
	}
	if (
		xiangqing.value.name == '设备借用(在用冰箱)申请' ||
		xiangqing.value.name == '设备借用(预约冰箱)申请' ||
		xiangqing.value.name == '设备借用(全款购买)申请' ||
		xiangqing.value.name == '设备借用(预约冰箱)取消申请' ||
		xiangqing.value.name == '设备借用(全款购买)取消申请'
	) {
		deviceBorrowApplyFetchDetailByPid({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				const obg = res.data;
				delete obg.type;
				xiangqing.value = Object.assign(xiangqing.value, obg);
			}
		});
	}
	if (xiangqing.value.name == '设备交接申请') {
		deviceHandoverApplyFetchDetailByPid({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value = Object.assign(xiangqing.value, res.data);
				getdeviceHandoverApplyFetchApplyDetailList()
			}
		});
	}
	if (xiangqing.value.name == '备用金提取申请') {
		dealerImprestExtractFetchDetailByPid({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
			}
		});
	}

	if (xiangqing.value.name == '月度需求计划-申请') {
		demandMonthFetchDetailByPid({ processId: val.procInsId, type: val.type }).then((res) => {
			if (res.data) {
				xiangqing.value.data.status = res.data.status;
				xiangqing.value.data.statusName = res.data.statusName;
			}
		});
	}
	if (xiangqing.value.name == '月度需求计划-作废') {
		demandMonthFetchDetailByPid({ processId: val.procInsId, type: val.type }).then((res) => {
			if (res.data) {
				xiangqing.value.data.status = res.data.status;
				xiangqing.value.data.statusName = res.data.statusName;
			}
		});
		xiangqing.value.data.detailPo = [
			{
				brand: xiangqing.value.data.brand,
				specification: xiangqing.value.data.specification,
				demandNum: xiangqing.value.data.demandNum,
			},
		];
	}
	if (xiangqing.value.name == '采购需求提报') {
		purchasingRequisitionApplyFetchDetailByPid({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
			}
		});
	}
	if (xiangqing.value.name == '采购需求转化') {
		purchasingTransQueryDetailByProcessId({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
			}
		});
	}
	if (xiangqing.value.name == '采购发货申请') {
		purchasingTransQueryOneByProcessId({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
			}
		});
	}
	if (xiangqing.value.name == '采购取消发货申请') {
		purchasingTransQueryOneByCancelProcessId({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
			}
		});
	}
	if (xiangqing.value.name == '采购订单取消申请') {
		purchasingOrderQueryOrderInfoByProcessId({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
			}
		});
	}
	if(xiangqing.value.name == '重新退押申请') {
		restartApproveInfo({ id: val.data.id }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data?.detail);
			}
		})
	}
	if (xiangqing.value.name == '计次翻新申请') {
		deviceCountRenovateDetailsByApplyProcessId({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				xiangqing.value.data.beforeRenovatePhotos = xiangqing.value.data.beforeRenovatePhoto.split(',')
			}
		});
	}
	if (xiangqing.value.name == '计次翻新延期申请') {
		deviceCountRenovateDetailsByDelayProcessId({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				xiangqing.value.data.beforeRenovatePhotos = xiangqing.value.data.beforeRenovatePhoto.split(',')
			}
		});
	}
	if (xiangqing.value.name == '清洁包装延期申请') {
		deviceCleanPackingDetailsByProcessId({ processId: val.procInsId }).then((res) => {
			if (res.data) {
				xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
			}
		});
	}
	
	const data = await shenpilishi(parmas);
	spls.value = data.data;
};
//展示图片
const showsrcListref = ref<Array<any>>([]);
const showImagePreview = ref(false);
const toImgDetail = (type: any) => {
	console.log('wwwwwwwwwwwwwwwwwwwww', xiangqing.value.fileUrls)
	showsrcListref.value = [];
	if (type == 1) {
		showsrcListref.value.push(xiangqing.value.businessLicense);
	} else if (type == 2) {
		showsrcListref.value.push(xiangqing.value.idCardFront);
		showsrcListref.value.push(xiangqing.value.idCardBack);
	} else if (type == 3) {
		showsrcListref.value.push(xiangqing.value.photoUrl);
	} else if (type == 'cgqxfhsq') {
		showsrcListref.value = xiangqing.value.data?.cancelFileUrl.split(';');
	} else if (type == 'sbjyqxsq') {
		showsrcListref.value = xiangqing.value.cancelAttachment.split(',');
	} else if (type == 'cgddqxsq') {
		showsrcListref.value = xiangqing.value.cancelAttachment.split(',');
	} else if (type == 'PURCHASE') {
		showsrcListref.value = xiangqing.value.data.cancelAttachment;
	} else if (type == "cxtysq") {
		// if (xiangqing.value.data.fileUrls.includes('pdf')) {
		// 	window.open(xiangqing.value.data.fileUrls);
		// } else  {
		// 	showsrcListref.value =  xiangqing.value.data.fileUrls.split(',')
		// }
		
	} else if (type == 'jcfxsq') {
		showsrcListref.value = xiangqing.value.data.beforeRenovatePhotos
	}
	showImagePreview.value = true;
};
// 审批状态判断
const getStatusText1 = (serialNumber: any) => {
	// 根据不同的 serialNumber 返回相应的文本
	if (serialNumber == 0) {
		return '待审批';
	} else if (serialNumber == -1) {
		return '已取消';
	} else if (serialNumber == 1) {
		return '审批中';
	} else if (serialNumber == 2) {
		return '审批通过';
	} else if (serialNumber == 3) {
		return '审批不通过';
	} else {
		return '未知状态';
	}
};

// 状态判断
const getStatusText = (serialNumber: any, name: string, statusStr: any) => {
	console.log('wwwwwwwwwwwwww', xiangqing.value);
	if (name == '投放申请') {
		return adverDocumentStatusEnum.Status[serialNumber];
	} else if (name == '退机申请') {
		return adverDocumentStatusEnum.tuijiStatus[serialNumber];
	} else if (name == '锁机申请' || name == '解锁申请') {
		return statusStr;
	} else if (name == '系统交接申请') {
		return statusStr;
	} else if (name == '设备借用(在用冰箱)申请') {
		return adverDocumentStatusEnum.shebeijieyongStatus[xiangqing.value.status];
	} else if (name == '设备交接申请') {
		return adverDocumentStatusEnum.zaidianshebeijiaojieStatus[xiangqing.value.status];
	} else if (name == '备用金提取申请') {
		return adverDocumentStatusEnum.beiyongjintiquStatus[xiangqing.value.data.status];
	} else if (name == '月度需求计划-申请') {
		return xiangqing.value.data.statusName;
	} else if (name == '月度需求计划-作废' || name == '采购需求提报') {
		return xiangqing.value.data.statusName;
	} else if (
		name == '设备借用(预约冰箱)申请' ||
		name == '设备借用(全款购买)申请' ||
		name == '设备借用(预约冰箱)取消申请' ||
		name == '设备借用(全款购买)取消申请'
	) {
		return xiangqing.value.statusName;
	} else if (name == '采购需求转化') {
		return xiangqing.value.data.statusStr;
	} else if (name == '采购订单取消申请') {
		return xiangqing.value.data.documentStateStr;
	} else if (name == '采购发货申请') {
		return xiangqing.value.data.statusStr;
	} else if (name == '重新退押申请') {
		return xiangqing.value.data.documentStatusName;
	} else if (name == '计次翻新申请' || name == '计次翻新延期申请' || name == '清洁包装延期申请') {
		return xiangqing.value.data.statusName;
	} else if (serialNumber === 0) { 
		return '审批中';
	} else if (serialNumber === 1) {
		return '调拨中';
	} else if (serialNumber === 2) {
		return '已完工';
	} else if (serialNumber === 3) {
		return '已结案';
	} else {
		return '未知状态';
	}
};

const jujueanniu = () => {
	dialogFormVisible.value = true;
	tongyicanshu.value.comment = '';
	tongyicanshu.value.buttonName = '拒绝';
};
const bohuianniu = () => {
	dialogFormVisible.value = true;
	getApprovalReturnNodeList();
	tongyicanshu.value.comment = '';
	tongyicanshu.value.userIdObg = {};
	tongyicanshu.value.userId = '';
	returnOptions.value = [];
	tongyicanshu.value.buttonName = '驳回';
};
const jicifanxinButton = (num:any) => {
	tongyicanshu.value.comment = '';
	if(num == 1) {
		tongyicanshu.value.buttonName = '清洁包装';
	} else if(num == 2) {
		tongyicanshu.value.buttonName = '重新举证';
	} else if(num == 3) {
		tongyicanshu.value.buttonName = '同意翻新';
	}
	dialogFormVisible.value = true;
	
	console.log('xxxxxxxxxxxxxxxxxxxxxxx', num)
}
const getApprovalReturnNodeList = async () => {
	const params = {
		procInsId: tongyicanshu.value.procInsId,
	};
	const data = await approvalReturnNodeList(params);

	let List = null;
	List = data.data.map((item: any) => {
		return {
			label: item.approveUserName + '(' + item.approveRoleName + ')',
			value: item.approveUserId,
			step: item.step,
		};
	});

	tongyicanshu.value.userIdObg = List[List.length - 1];
	tongyicanshu.value.userId = List[List.length - 1].value;
	returnOptions.value = List;
};
const userIdChange = (val: any) => {
	tongyicanshu.value.userId = val;
	tongyicanshu.value.userIdObg = returnOptions.value.filter((item: any) => val == item.value)[0];
};
const dialogFormVisible = ref(false);
const bohuiqueren = async (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	await formEl.validate(async (valid, fields) => {
		if (valid) {
			const params = {
				procInsId: tongyicanshu.value.procInsId,
				taskId: tongyicanshu.value.taskId,
				type: tongyicanshu.value.type,
				comment: tongyicanshu.value.comment ? tongyicanshu.value.comment : '拒绝',
			};
			if (tongyicanshu.value.buttonName === '拒绝') {
				const data = await jujue(params);
				dialogFormVisible.value = false;
				detail.value = false;
				ElMessage.success(data.message);
				await handleSearch();
				await handleSearch2();
				await handleSearch1();
			} else if (tongyicanshu.value.buttonName === '驳回') {
				const params1 = {
					procInsId: tongyicanshu.value.procInsId,
					taskId: tongyicanshu.value.taskId,
					type: tongyicanshu.value.type,
					reason: tongyicanshu.value.comment,
					userId: tongyicanshu.value.userId,
					step: tongyicanshu.value.userIdObg.step,
				};
				const data = await bohui(params1);
				dialogFormVisible.value = false;
				detail.value = false;
				ElMessage.success(data.message);
				await handleSearch();
				await handleSearch2();
				await handleSearch1();
			} else if (tongyicanshu.value.buttonName === '同意') {
				tongyicanshu.value.comment = tongyicanshu.value.comment ? tongyicanshu.value.comment : '同意';
				shenpitongyi(tongyicanshu.value)
					.then(async (res) => {
						if (res.success) {
							dialogFormVisible.value = false;
							detail.value = false;
							ElMessage.success(res.message);
							await handleSearch();
							await handleSearch2();
							await handleSearch1();
						}
					})
					.catch((error) => {
						console.log('errrrrrr', error);
						if (error.message == '当前E站无效，请重新选择服务E站') {
							getPutInApplyFetchWarehouseList(xiangqing.value.customerId);
							innerVisible.value = true;
						} else {
							innerVisible.value = false;
						}
					});
			} else if (tongyicanshu.value.buttonName === '清洁包装') {
				tongyicanshu.value.comment = tongyicanshu.value.comment ? tongyicanshu.value.comment : '清洁包装'
				const params1 = {
					procInsId: tongyicanshu.value.procInsId,
					taskId: tongyicanshu.value.taskId,
					type: tongyicanshu.value.type,
					comment: tongyicanshu.value.comment 
				};
				const data = await jujue(params1);
				dialogFormVisible.value = false;
				detail.value = false;
				ElMessage.success(data.message);
				await handleSearch();
				await handleSearch2();
				await handleSearch1();
			} else if (tongyicanshu.value.buttonName === '重新举证') {
				tongyicanshu.value.comment = tongyicanshu.value.comment ? tongyicanshu.value.comment : '重新举证';
				const params1 = {
					processId: tongyicanshu.value.procInsId,
					approveOpinion: tongyicanshu.value.comment,
					approveResult: 3
				};
				const data = await DeviceCleanRenovateApprove(params1);
				dialogFormVisible.value = false;
				detail.value = false;
				ElMessage.success(data.message);
				await handleSearch();
				await handleSearch2();
				await handleSearch1();
			} else if (tongyicanshu.value.buttonName === '同意翻新') {
				tongyicanshu.value.comment = tongyicanshu.value.comment ? tongyicanshu.value.comment : '同意翻新';
				const params1 = {
					procInsId: tongyicanshu.value.procInsId,
					taskId: tongyicanshu.value.taskId,
					type: tongyicanshu.value.type,
					comment: tongyicanshu.value.comment 
				};
				shenpitongyi(params1)
					.then(async (res) => {
						if (res.success) {
							dialogFormVisible.value = false;
							detail.value = false;
							ElMessage.success(res.message);
							await handleSearch();
							await handleSearch2();
							await handleSearch1();
						}
					})
					.catch((error) => {
						console.log('errrrrrr', error);
						if (error.message == '当前E站无效，请重新选择服务E站') {
							getPutInApplyFetchWarehouseList(xiangqing.value.customerId);
							innerVisible.value = true;
						} else {
							innerVisible.value = false;
						}
					});
			}
		} else {
		}
	});
};
const clickInnerVisiblequeren = () => {
	const params = {
		deviceBrand: deviceBrand.value,
		warehouseVirtuallyId: warehouseVirtuallyId.value,
		id: xiangqing.value.id,
	};
	putInApplyChangeWarehouseVirtually(params).then((res) => {
		innerVisible.value = false;
		ElMessage.success('修改成功');
	});
};
// const bohuiqueren = async () => {
// 	const data = await bohui(tongyicanshu.value);
// 	// console.log(data);
// 	ElMessage.success(data.message);
// 	await handleSearch();
// 	await handleSearch2();
// 	handleSearch1();
// 	dialogFormVisible.value = false
// 	detail.value=false
// };
//

const clickAllocationNumRow = (row: any, index: any, index1: any, item: any) => {
	console.log('111', row);
	console.log('222', index);
	console.log('333', index1);
	console.log('444', item);
	let table = 0;
	xiangqing.value.data.allocationDetailBos.map((respp: any) => {
		respp.allocationManufacturerBos.map((itemp: any) => {
			table = table + itemp.allocationNum;
		});
		// table = table + respp.num
	});
	console.log('wwwwwwwxxxxsssss', table);
	if (table > xiangqing.value.data.num) {
		// if(table >= xiangqing.value.data.num) {

		// }
		if (table == xiangqing.value.data.num) {
			ElMessage({
				message: '不能超出申请数量',
				type: 'warning',
			});
			if (row.deliverNum < row.allocationNum) {
				ElMessage({
					message: '可发货数量不足',
					type: 'warning',
				});
				return;
			} else {
				item.num = 0;
				item.allocationManufacturerBos.map((resp: any) => {
					item.num = item.num + resp.allocationNum;
				});
			}
		}

		return;
	}

	if (row.deliverNum < row.allocationNum) {
		ElMessage({
			message: '可发货数量不足',
			type: 'warning',
		});
		return;
	} else {
		item.num = 0;
		item.allocationManufacturerBos.map((resp: any) => {
			item.num = item.num + resp.allocationNum;
		});
	}
};
// 同意
const tongyi = async () => {
	console.log('wwwwwwwwwxxxxxxxxxxxxxxx', xiangqing.value.data);
	if (xiangqing.value.name == '采购发货申请' && scsbzgShow) {
		
		const params = {
			procInsId: tongyicanshu.value.procInsId,
		};
		shipmentSavePurchasingShipment(params, xiangqing.value.data).then((res) => {
			dialogFormVisible.value = true;
			tongyicanshu.value.comment = '同意';
			tongyicanshu.value.buttonName = '同意';
		});
	} else if(xiangqing.value.name == '设备交接申请') {
		const params = {
			applyId: xiangqing.value.id
		}
		deviceHandoverApplyHandoverSignOrder(params).then(res => {
			if(res.success) {
				if(res.data.flag == 0) {
					dialogFormVisible.value = true;
					tongyicanshu.value.comment = '同意';
					tongyicanshu.value.buttonName = '同意';
				} else {
					window.open(res.data.url, 'blank')
				}
			}
		})
	} else {
		dialogFormVisible.value = true;
		tongyicanshu.value.comment = '同意';
		tongyicanshu.value.buttonName = '同意';
	}
};
// 时间筛选
const value = ref(1);
const options = [
	{
		value: 0,
		label: '申请时间',
	},
	{
		value: 1,
		label: '送达时间',
	},
];

// 数据滚动加载
// const isLoading = ref(false);
// const load = () => { if (!isLoading.value) { isLoading.value = true;
// 	// 模拟异步加载更多数据
// 	 setTimeout(() => {
// 		const newData = handleSearch1;
// 		list.value = list.value.concat(newData);
// 		isLoading.value = false;
// 	}, 1000);
//  }
// };
const activeName = ref(0);

const parmas = ref({
	sort: value,
	deptId: listQuery.value.deptId,
	level: listQuery.value.level,
});
const pageNum = ref(1);
const pageSize = ref(20);
const yiban = ref('');
const label2 = ref('已办');
const total = ref(); // 已办数
const noMore = () => {
	return list.value.length === total.value;
};

const handleSearch = async (x = true) => {
	const params_yi = {
		sort: value.value,
		deptId: listQuery.value.deptId,
		level: listQuery.value.level,
		pageNum: pageNum.value,
		pageSize: pageSize.value,
	};
	const data = await Approved(params_yi);
	console.log('data.data', data.data);
	if (activeName.value == 1) {
		list.value = data.data.records;
	}

	if (list.value.length == 0 && x) {
		detail.value = false;
	}
	total.value = data.data.total;
	label2.value = '已办' + total.value;
	if (data.data.records.length > 0) {
		if (x) {
			detail.value = true;
		}
		let val = data.data.records[0];
		tableData.value = val.data.pos;
		tongyicanshu.value.taskId = val.taskId;
		tongyicanshu.value.procInsId = val.procInsId;
		tongyicanshu.value.type = val.type;
		xiangqing.value = val;
		if (val.name == '投放申请') {
			fetchDetailByPid(val.procInsId).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
				}
			});
		}
		if (xiangqing.value.name == '退机申请') {
			returnInApplyFetchDetailByPid(val.procInsId).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
				}
			});
		}
		if (xiangqing.value.name == '锁机申请' || xiangqing.value.name == '解锁申请') {
			approvalFetchLockDetailByPid(val.procInsId).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
				}
			});
		}
		if (xiangqing.value.name == '系统交接申请') {
			handoverpplyFetchDetailByPid(val.procInsId).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
				}
			});
		}
		if (
			xiangqing.value.name == '设备借用(在用冰箱)申请' ||
			xiangqing.value.name == '设备借用(预约冰箱)申请' ||
			xiangqing.value.name == '设备借用(全款购买)申请' ||
			xiangqing.value.name == '设备借用(预约冰箱)取消申请' ||
			xiangqing.value.name == '设备借用(全款购买)取消申请'
		) {
			deviceBorrowApplyFetchDetailByPid({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					const obg = res.data;
					delete obg.type;
					xiangqing.value = Object.assign(xiangqing.value, obg);
					console.log('xiangqing.value', xiangqing.value);
				}
			});
		}
		if (xiangqing.value.name == '设备交接申请') {
			deviceHandoverApplyFetchDetailByPid({ processId: val.procInsId }).then((res) => {
				console.log('设备交接申请', res.data);
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
					getdeviceHandoverApplyFetchApplyDetailList()
				}
			});
		}
		if (xiangqing.value.name == '备用金提取申请') {
			dealerImprestExtractFetchDetailByPid({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
					console.log('xiangqing.value', xiangqing.value);
				}
			});
		}
		if (xiangqing.value.name == '月度需求计划-申请') {
			demandMonthFetchDetailByPid({ processId: val.procInsId, type: val.type }).then((res) => {
				if (res.data) {
					xiangqing.value.data.status = res.data.status;
					xiangqing.value.data.statusName = res.data.statusName;
				}
			});
		}
		if (xiangqing.value.name == '月度需求计划-作废') {
			demandMonthFetchDetailByPid({ processId: val.procInsId, type: val.type }).then((res) => {
				if (res.data) {
					xiangqing.value.data.status = res.data.status;
					xiangqing.value.data.statusName = res.data.statusName;
				}
			});
			xiangqing.value.data.detailPo = [
				{
					brand: xiangqing.value.data.brand,
					specification: xiangqing.value.data.specification,
					demandNum: xiangqing.value.data.demandNum,
				},
			];
		}
		if (xiangqing.value.name == '采购需求提报') {
			purchasingRequisitionApplyFetchDetailByPid({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if (xiangqing.value.name == '采购需求转化') {
			purchasingTransQueryDetailByProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if (xiangqing.value.name == '采购发货申请') {
			purchasingTransQueryOneByProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if (xiangqing.value.name == '采购取消发货申请') {
			purchasingTransQueryOneByCancelProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if (xiangqing.value.name == '采购订单取消申请') {
			purchasingOrderQueryOrderInfoByProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if(xiangqing.value.name == '重新退押申请') {
			restartApproveInfo({ id: val.data.id }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data?.detail);
				}
			})
		}
		if (xiangqing.value.name == '计次翻新申请') {
			deviceCountRenovateDetailsByApplyProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
					xiangqing.value.data.beforeRenovatePhotos = xiangqing.value.data.beforeRenovatePhoto.split(',')
				}
			});
		}
		if (xiangqing.value.name == '计次翻新延期申请') {
			deviceCountRenovateDetailsByDelayProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
					xiangqing.value.data.beforeRenovatePhotos = xiangqing.value.data.beforeRenovatePhoto.split(',')
				}
			});
		}
		if (xiangqing.value.name == '清洁包装延期申请') {
			deviceCleanPackingDetailsByProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		const parmas1 = {
			processId: val.procInsId,
		};
		const datas = await shenpilishi(parmas1);
		spls.value = datas.data;
	}
};
const daiban = ref('');
const handleSearch1 = async (x = true) => {
	const data = await Pendingapproval(parmas.value);

	console.log('wwwwwwwwwwww111', data.data);
	if (activeName.value == 0) {
		list.value = data.data;
		console.log('wwwwvvvvvvvvvvvvvvvvvvvv', list.value);
	}
	if (list.value.length == 0 && x) {
		detail.value = false;
	}
	daiban.value = data.data.length;
	label1.value = '待办' + daiban.value;

	if (data.data.length > 0) {
		if (x) {
			detail.value = true;
		}
		let val = data.data[0];
		tableData.value = val.data.pos;
		tongyicanshu.value.taskId = val.taskId;
		tongyicanshu.value.procInsId = val.procInsId;
		tongyicanshu.value.type = val.type;
		xiangqing.value = val;
		if (val.name == '投放申请') {
			fetchDetailByPid(val.procInsId).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
					getPutInApplyFetchWarehouseList(xiangqing.value.customerId);
				}
			});
		}
		if (xiangqing.value.name == '退机申请') {
			returnInApplyFetchDetailByPid(val.procInsId).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
				}
			});
		}
		if (xiangqing.value.name == '锁机申请' || xiangqing.value.name == '解锁申请') {
			approvalFetchLockDetailByPid(val.procInsId).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
				}
			});
		}
		if (xiangqing.value.name == '系统交接申请') {
			handoverpplyFetchDetailByPid(val.procInsId).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
				}
			});
		}
		if (
			xiangqing.value.name == '设备借用(在用冰箱)申请' ||
			xiangqing.value.name == '设备借用(预约冰箱)申请' ||
			xiangqing.value.name == '设备借用(全款购买)申请' ||
			xiangqing.value.name == '设备借用(预约冰箱)取消申请' ||
			xiangqing.value.name == '设备借用(全款购买)取消申请'
		) {
			deviceBorrowApplyFetchDetailByPid({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					const obg = res.data;
					delete obg.type;
					xiangqing.value = Object.assign(xiangqing.value, obg);
					console.log('xiangqing.value', xiangqing.value);
				}
			});
		}
		if (xiangqing.value.name == '设备交接申请') {
			deviceHandoverApplyFetchDetailByPid({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
					getdeviceHandoverApplyFetchApplyDetailList()
				}
			});
		}
		if (xiangqing.value.name == '备用金提取申请') {
			dealerImprestExtractFetchDetailByPid({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
					console.log('xiangqing.value', xiangqing.value);
				}
			});
		}
		if (xiangqing.value.name == '月度需求计划-申请') {
			demandMonthFetchDetailByPid({ processId: val.procInsId, type: val.type }).then((res) => {
				if (res.data) {
					xiangqing.value.data.status = res.data.status;
					xiangqing.value.data.statusName = res.data.statusName;
				}
			});
		}
		if (xiangqing.value.name == '月度需求计划-作废') {
			demandMonthFetchDetailByPid({ processId: val.procInsId, type: val.type }).then((res) => {
				if (res.data) {
					xiangqing.value.data.status = res.data.status;
					xiangqing.value.data.statusName = res.data.statusName;
				}
			});
			xiangqing.value.data.detailPo = [
				{
					brand: xiangqing.value.data.brand,
					specification: xiangqing.value.data.specification,
					demandNum: xiangqing.value.data.demandNum,
				},
			];
		}
		if (xiangqing.value.name == '采购需求提报') {
			purchasingRequisitionApplyFetchDetailByPid({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if (xiangqing.value.name == '采购需求转化') {
			purchasingTransQueryDetailByProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if (xiangqing.value.name == '采购发货申请') {
			purchasingTransQueryOneByProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if (xiangqing.value.name == '采购取消发货申请') {
			purchasingTransQueryOneByCancelProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if (xiangqing.value.name == '采购订单取消申请') {
			purchasingOrderQueryOrderInfoByProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		if(xiangqing.value.name == '重新退押申请') {
			restartApproveInfo({ id: val.data.id }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data?.detail);
				}
			})
		}
		if (xiangqing.value.name == '计次翻新申请') {
			deviceCountRenovateDetailsByApplyProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
					xiangqing.value.data.beforeRenovatePhotos = xiangqing.value.data.beforeRenovatePhoto.split(',')
				}
			});
		}
		if (xiangqing.value.name == '计次翻新延期申请') {
			deviceCountRenovateDetailsByDelayProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
					xiangqing.value.data.beforeRenovatePhotos = xiangqing.value.data.beforeRenovatePhoto.split(',')
				}
			});
		}
		if (xiangqing.value.name == '清洁包装延期申请') {
			deviceCleanPackingDetailsByProcessId({ processId: val.procInsId }).then((res) => {
				if (res.data) {
					xiangqing.value.data = Object.assign(xiangqing.value.data, res.data);
				}
			});
		}
		const parmas1 = {
			processId: val.procInsId,
		};
		const datas = await shenpilishi(parmas1);
		spls.value = datas.data;
	}
};
const label1 = ref('待办');
const faqi = ref('');
const label3 = ref('发起');
const handleSearch2 = async (x = true) => {
	const data = await Initiated(parmas.value);

	if (activeName.value == 2) {
		list.value = data.data;
	}
	if (list.value.length == 0 && x) {
		detail.value = false;
	}
	faqi.value = data.data.length;
	label3.value = '发起' + faqi.value;
	if (data.data.length > 0) {
		if (x) {
			detail.value = true;
		}
		let val = data.data[0];
		xiangqing.value = val;
		if (val.name == '投放申请') {
			fetchDetailByPid(val.procInsId).then((res) => {
				if (res.data) {
					xiangqing.value = Object.assign(xiangqing.value, res.data);
				}
			});
		}
		tableData.value = val.data.pos;
		tongyicanshu.value.taskId = val.taskId;
		tongyicanshu.value.procInsId = val.procInsId;
		tongyicanshu.value.type = val.type;
		const parmas1 = {
			processId: val.procInsId,
		};
		const datas = await shenpilishi(parmas1);
		spls.value = datas.data;
	}
};
const tabNum = ref('0');
const anniu = ref(true);
const handleChange = (val: any) => {
	// console.log(val);
	// console.log(tabNum.value);
	if (val === '') {
		value.value = 1;
	}
	if (tabNum.value === '0') {
		handleSearch1();
	} else if (tabNum.value === '1') {
		handleSearch();
	} else if (tabNum.value === '2') {
		handleSearch2();
	}
};
const handleClick = (tab: TabsPaneContext) => {
	// console.log('选择了', activeName.value);
	actionIndex.value = 0;
	pageNum.value = 1;
	list.value = [];
	total.value = 0;
	tabNum.value = tab.index;
	if (tab.index === '0') {
		handleSearch1();
		anniu.value = true;
		// console.log('待办');
	} else if (tab.index === '1') {
		handleSearch();
		anniu.value = false;
		// console.log('已办');
	} else if (tab.index === '2') {
		handleSearch2();
		anniu.value = false;
		// console.log('发起');
	}
};
const getinfo = () => {
	if (deptLevel === 1) {
		organization1Show.value = true;
		getSubdivision('营销中心');
	} else if (deptLevel === 2) {
		organization2Show.value = true;
		organization1.value = userInfo.deptId;
		getSubdivision('战区');
	} else if (deptLevel === 3) {
		organization3Show.value = true;
		organization2.value = userInfo.deptId;
		getSubdivision('大区');
	} else if (deptLevel === 4) {
		organization4Show.value = true;
		organization3.value = userInfo.deptId;
		getSubdivision('营业部');
	} else if (deptLevel === 5) {
		organization5Show.value = true;
		organization4.value = userInfo.deptId;
		getSubdivision('营业所');
	}
};
const getSubdivision = async (name: any) => {
	const params = {
		id: listQuery.value.deptId,
	};
	const data = await configControllerGetSubdivision(params);
	if (name === '营销中心') {
		organization1Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			(res.label = res.deptName), (res.level = res.level);
			return res;
		});
	} else if (name === '战区') {
		organization2Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	} else if (name === '大区') {
		organization3Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	} else if (name === '营业部') {
		organization4Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	} else if (name === '营业所') {
		organization5Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			res.level = res.level;
			return res;
		});
	}
};
const organization1Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization2Show.value = true;
		getSubdivision('战区');
		deptLevel1.value = organization1Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization1Options.value.filter((item: any) => item.value === e)[0].level;
		organization1Name.value = organization1Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.level = deptLevel;
		deptLevel1.value = '';
		organization2Show.value = false;
		organization1Name.value = '';
	}
	deptLevel2.value = '';
	deptLevel3.value = '';
	deptLevel4.value = '';
	deptLevel5.value = '';
	organization2.value = '';
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization2Name.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization3Show.value = false;
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization2Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization3Show.value = true;
		getSubdivision('大区');
		deptLevel2.value = organization2Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization2Options.value.filter((item: any) => item.value === e)[0].level;
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization1.value;
		listQuery.value.level = deptLevel1.value;
		organization3Show.value = false;
		organization2Name.value = '';
		deptLevel2.value = '';
	}
	deptLevel3.value = '';
	deptLevel4.value = '';
	deptLevel5.value = '';
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization3Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization4Show.value = true;
		getSubdivision('营业部');
		deptLevel3.value = organization3Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization3Options.value.filter((item: any) => item.value === e)[0].level;
		organization3Name.value = organization3Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization2.value;
		listQuery.value.level = deptLevel2.value;
		organization4Show.value = false;
		organization3Name.value = '';
		deptLevel3.value = '';
	}
	deptLevel4.value = '';
	deptLevel5.value = '';
	organization4.value = '';
	organization5.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization5Show.value = false;
};
const organization4Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization5Show.value = true;
		getSubdivision('营业所');
		deptLevel4.value = organization4Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization4Options.value.filter((item: any) => item.value === e)[0].level;
		organization4Name.value = organization4Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization3.value;
		listQuery.value.level = deptLevel3.value;
		organization5Show.value = false;
		organization4Name.value = '';
		deptLevel4.value = '';
	}
	deptLevel5.value = '';
	organization5.value = '';
	organization5Name.value = '';
};
const organization5Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		deptLevel5.value = organization5Options.value.filter((item: any) => item.value === e)[0].level;
		listQuery.value.level = organization5Options.value.filter((item: any) => item.value === e)[0].level;
		organization5Name.value = organization5Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization4.value;
		listQuery.value.level = deptLevel4.value;
		organization5Name.value = '';
		deptLevel5.value = '';
	}
};
const clickSearch = async () => {
	parmas.value.deptId = listQuery.value.deptId;
	parmas.value.level = listQuery.value.level;
	await handleSearch(false);
	await handleSearch2(false);
	await handleSearch1(true);
	drawerShow.value = false;
};
const clickResetButton = () => {
	if (deptLevel === 1) {
		organization1.value = '';
		organization2.value = '';
		organization3.value = '';
		organization4.value = '';
		organization5.value = '';
		organization1Name.value = '';
		organization2Name.value = '';
		organization3Name.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization1Show.value = true;
		organization2Show.value = false;
		organization3Show.value = false;
		organization4Show.value = false;
		organization5Show.value = false;
	} else if (deptLevel === 2) {
		organization1.value = userInfo.deptId;
		organization2.value = '';
		organization3.value = '';
		organization4.value = '';
		organization5.value = '';
		organization2Name.value = '';
		organization3Name.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization1Show.value = false;
		organization2Show.value = true;
		organization3Show.value = false;
		organization4Show.value = false;
		organization5Show.value = false;
	} else if (deptLevel === 3) {
		organization2.value = userInfo.deptId;
		organization3.value = '';
		organization4.value = '';
		organization5.value = '';
		organization3Name.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization1Show.value = false;
		organization2Show.value = false;
		organization3Show.value = true;
		organization4Show.value = false;
		organization5Show.value = false;
	} else if (deptLevel === 4) {
		organization3.value = userInfo.deptId;
		organization4.value = '';
		organization5.value = '';
		organization4Name.value = '';
		organization5Name.value = '';
		organization1Show.value = false;
		organization2Show.value = false;
		organization3Show.value = false;
		organization4Show.value = true;
		organization5Show.value = false;
	} else if (deptLevel === 5) {
		organization4.value = userInfo.deptId;
		organization5.value = '';
		organization5Name.value = '';
		organization1Show.value = false;
		organization2Show.value = false;
		organization3Show.value = false;
		organization4Show.value = false;
		organization5Show.value = true;
	}
	listQuery.value.deptId = userInfo.deptId;
	listQuery.value.level = deptLevel;
	clickSearch();
};
const clickFangDaButton = () => {
	imageList.value = [];
	xiangqing.value.recentPhotoList.map((item: any) => {
		if (item.pic0 != null) {
			imageList.value.push({
				url: item.pic0,
				time: item.time0,
				iceRoadRatio: item.iceRoadRatio0,
			});
		}
		if (item.pic1 != null) {
			imageList.value.push({
				url: item.pic1,
				time: item.time1,
				iceRoadRatio: item.iceRoadRatio1,
			});
		}
	});
	current.value = 0;
	dialogFangDaShow.value = true;
};
const ulCount = ref(20);
const load = async (e: any) => {
	if (activeName.value == 1) {
		if (total.value > list.value.length) {
			loading.value = true;
			pageNum.value += 1;
			const params_yi = {
				sort: value.value,
				deptId: listQuery.value.deptId,
				level: listQuery.value.level,
				pageNum: pageNum.value,
				pageSize: pageSize.value,
			};
			const data = await Approved(params_yi);
			list.value = [...list.value, ...data.data.records];
			loading.value = false;
			total.value = data.data.total;
		}
	}

	// if (this.countVo.commission > this.applyList.length) {
	//       this.loading = true
	//       this.pageNum += 1
	//       let params = {
	//         pageNum: this.pageNum,
	//         pageSize: this.pageSize,
	//         status: this.activeIndex,
	//         timeType: this.timeType
	//       }
	//       lockTheMachineApprovalCenter(params).then(res => {
	//         if (res.data !== null || res.data == []) {
	//           setTimeout(() => {
	//             this.applyList = [...this.applyList, ...res.data.tableDataInfo.rows]
	//             this.loading = false
	//           }, 1000)
	//         }
	//       }).catch(err => console.log('err', err))
	// ulCount.value += 2
	// console.log('load')
};
const getPutInApplyFetchWarehouseList = (customerId: any) => {
	const params = {
		customerId: customerId,
	};
	putInApplyFetchWarehouseList(params).then((res) => {
		if (res.data.length > 0) {
			let dataList = res.data.map((item: any) => {
				return {
					label: item.warehouseCode + item.warehouseName,
					value: item.warehouseId,
				};
			});
			warehouseVirtuallyIdOptions.value = dataList;
		} else {
			warehouseVirtuallyIdOptions.value = [];
		}
	});
};
const getbrands = () => {
	getbrand().then((res) => {
		deviceBrandOptions.value = res.data.map((item: any) => {
			return {
				label: item.brand,
				value: item.brand,
			};
		});
	});
};
// 设备交接清单
const getdeviceHandoverApplyFetchApplyDetailList = () => {
    const params = {
        applyId: xiangqing.value.id,

    }
    deviceHandoverApplyFetchApplyDetailList(params).then(res => {
        detailList.value = res.data
    })
}
const clickFaultPhoto = (urls:any) => {
	showsrcListref.value = urls.split(',');
	showImagePreview.value = true;
}

const clickLookFileList = (item:any) => {
	fileInnerVisible.value = true
	lookFileList.value = item.split(';')
}
const clickLookFile = (item:any) => {
	if(item.includes('pdf')) {
		window.open(item);
	} else {
		showsrcListref.value = [item]
		showImagePreview.value = true;
	}
}

onMounted(async () => {
	console.log('dwwww', xiangqing.value);
	getinfo();
	await handleSearch(false);
	await handleSearch2(false);
	await handleSearch1(true);
	getbrands();
});

// 步骤图标
</script>

<style lang="scss" scoped>
:deep(.el-link__inner) {
	color: #409eff;
}
:deep .table-box .el-table--fit {
	border: 1px solid #e1e1d8 !important;
}
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
:deep .el-divider--horizontal {
	margin: 10px 0 !important;
}
.look-row {
	display: flex;
	justify-content: space-between;
	padding: 10px 0;
	border-bottom: 1px #999999 solid;
}
.loading {
	text-align: center;
	margin: 20px 0;
}
.margin-botton-10 {
	margin-bottom: 10px;
}
.margin-10 {
	margin: 10px;
}
.boder-right-action {
	border-right: 6px solid #ff5757;
}
.justify-content-space-between {
	display: flex;
	justify-content: space-between;
}
.time-color {
	color: #ff5757;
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
.box {
	display: flex;
	padding: 20px;
	align-items: flex-start;
}
.flex {
	display: flex;
}
.left {
	width: 40%;
}
.left-main {
	margin-top: 20px;

	height: 650px;
	overflow: auto;
}
.infinite-list {
	height: 650px;
	padding: 0;
	margin: 0;
	list-style: none;
}
.left-main > div:nth-child(1) {
	margin-top: 0;
}
.header-box {
	display: flex;
	justify-content: space-between;
	.header-title {
		font-size: 24px;
		font-weight: bold;
	}
}
.right {
	width: 60%;
	height: calc(100vh - 130px);
	margin-left: 20px;
	overflow-y: scroll;
}
.bg {
	padding: 20px;
	box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.1);
	border-radius: 10px;
}
.xxk {
	margin-left: 10px;
	width: 60%;
	display: flex;
	justify-content: center;
}
.shaixuan {
	width: 40%;
}
.shenqing {
	margin-top: 20px;
	content-visibility: auto;
}
.shenqing-main {
	display: flex;
	align-items: center;
	margin-top: 15px;
}
.shenqing-main1 {
	display: flex;
	align-items: center;
	margin-top: 15px;
	.left-name {
	}
	.right-name {
		width: calc(100% - 80px);

		word-wrap: break-word;
	}
}
.shenqing-main span {
	margin-left: 10px;
}
.shenqing-main img {
	width: 30px;
	height: 30px;
	border-radius: 50%;
}
.right-top h2 {
	border-left: 4px solid #be0a0a;
	padding-left: 5px;
}
.right-top {
	padding-bottom: 10px;
	border-bottom: 1px solid #dcdfe6;
}
.right-1 {
	padding: 40px 0;
	border-bottom: 1px solid #dcdfe6;
	img {
		width: 48px;
		height: 48px;
		border-radius: 50%;
	}
}
.right-1-span {
	padding: 4px 12px;
	background-color: #ff9747;
	color: white;
	border-radius: 4px;
	margin-left: 20px;
}
.right-2 {
	padding: 15px 0;
	border-bottom: 1px solid #dcdfe6;
}
.right-2 p:nth-child(1) {
	margin-top: 0px;
}
.right-2 p {
	margin-top: 15px;
}
.right-3 {
	padding-bottom: 50px;
	border-bottom: 1px solid #dcdfe6;
}
.right-3-main {
	display: flex;
	justify-content: space-between;
	padding-top: 15px;
}
.right-3-left img {
	width: 48px;
	height: 48px;
	border-radius: 50%;
}
.xiao {
	font-size: 11px;
}
.right-3-right {
	text-align: right;
}
.right-foot {
	text-align: right;
	padding: 20px;
	padding-bottom: 0;
}
.right-foot button:nth-child(1) {
	background-color: #efefef;
	padding: 10px 50px;
	border: none;
	border-radius: 5px;
	cursor: pointer;
}

.right-foot button:nth-child(2) {
	background-color: #333333;
	padding: 10px 50px;
	border: none;
	border-radius: 5px;
	margin-left: 50px;
	color: white;
	cursor: pointer;
}
.right-foot button:nth-child(3) {
	background-color: #be0a0a;
	padding: 10px 50px;
	border: none;
	border-radius: 5px;
	margin-left: 50px;
	color: white;
	cursor: pointer;
}
:deep(.el-table--large .cell) {
	text-align: center;
}
:deep(.el-tabs__nav-wrap::after) {
	content: none;
}
.w150 {
	width: 150px;
}
.top-content {
	border-radius: 7px;
	flex-wrap: wrap;
	display: flex;
	align-items: center;
	&-item {
		min-width: 30%;
		font-size: 14px;
		margin: 15px 10px;
		display: inline-block;
	}
	&-item-f {
		min-width: 30%;
		font-size: 14px;
		margin: 0px 10px 15px 10px;
		display: inline-block;
	}
}
.title {
	font-size: 18px;
	font-weight: bold;
}
:deep(.el-card) {
	box-shadow: none;
}
.m15 {
	margin: 15px 10px;
}
.approveUserName-status {
	width: 160px;
}
.remark {
	width: 300px;
	padding: 6px 10px;
	text-align: left;
	background: #efefef;
	color: #333333;
}
.row-box {
	// width: 500px;
	position: relative;
	color: #333333;

	.left {
		// width: 132px;
		margin-right: 30px;

		.image {
			width: 132px;
			// height: 212px;
		}
	}

	.right {
		width: 100%;
		font-size: 24px;
		color: #666666;

		.title {
			font-weight: bold;
			font-size: 30px;
			color: #333333;
			text-align: left;
			font-style: normal;
			margin-bottom: 10px;
		}

		line-height: 50px;
	}

	.image-box {
		position: relative;
		width: 202px;
		height: 360px;
		margin-right: 20px;
	}

	.image-bx {
		width: 202px;
		height: 360px;
		border-radius: 8px;
		overflow: hidden;
	}
	

	.image-footer {
		width: 100%;
		position: absolute;
		bottom: 0px;
		height: 32px;
		line-height: 32px;
		border-radius: 0 0 8px 8px;
		background: rgba(0, 0, 0, 0.5);
		color: #ffffff;
		font-size: 16px;
	}

	.image-fangda {
		width: 24px;
		position: absolute;
		top: 8px;
		right: 8px;
	}

	.col-box {
		padding: 16px 20px;
		background: #f8f8f8;
		border-radius: 4px;
		font-size: 28px;
	}

	.col-box-c {
		padding: 16px 20px;
		background: #fef4f4;
		border-radius: 4px;
		font-size: 28px;
		color: #be0a0a;
	}
}
.zanwutupian-box {
	display: flex;
	align-items: center;
	flex-direction: column;
	justify-content: center;
	height: 360px;
	text-align: center;
}
.dialog-box {
	position: relative;
	color: #333333;
	.image-bx {
		// width: 202px;
		height: 583px;
		border-radius: 8px;
		overflow: hidden;
	}
	.image-footer {
		width: 100%;
		position: absolute;
		bottom: 0px;
		height: 32px;
		line-height: 32px;
		border-radius: 0 0 8px 8px;
		background: rgba(0, 0, 0, 0.5);
		color: #ffffff;
		font-size: 16px;
	}
}
.table-card-box {
	max-height: 1000px;
	overflow-y: auto;
	.table-card {
		margin-bottom: 15px;
		padding: 15px 25px;
		background: #fafaef;
		border: 1px solid #ffffff;
		.fuTishi-table {
			color: #838383;
			margin: 10px 0 15px;
			font-weight: 400;
			font-size: 14px;
		}
		.table-row {
			margin-bottom: 10px;
			font-weight: bold;
			.title {
				font-size: 20px;
			}
			.num {
				font-size: 16px;
			}
		}
	}
	.table-card1 {
		margin-bottom: 15px;
		// padding: 15px 25px;
		// background: #FAFAEF;
		// border: 1px solid #FFFFFF;
		.fuTishi-table {
			color: #838383;
			margin: 10px 0 15px;
			font-weight: 400;
			font-size: 14px;
		}
	}
}
.image-bx-fanxin {
	width: 100px;
	height: 100px;
	border-radius: 8px;
	cursor: pointer;
}
</style>
