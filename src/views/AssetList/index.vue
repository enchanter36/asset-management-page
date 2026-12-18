<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">设备列表</div>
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
					<el-badge :value="badges" :offset="[-8, 5]">
						<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
					</el-badge>
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
				<el-drawer
					z-index="10"
					v-model="drawerShow"
					title="查询条件"
					:with-header="true"
					size="15%"
					class="drawer-box"
					:modal="false"
					@close="drawerShow = false"
				>
					<div class="drawer-body">
						<el-form class="form-box" label-position="top" label-width="auto">
							<!-- <el-form-item v-if="organization1Show" label="选择营销中心">
								<el-select v-model="organization1" clearable placeholder="选择营销中心" @change="organization1Change">
									<el-option v-for="item in organization1Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization2Show" label="选择战区">
								<el-select v-model="organization2" clearable placeholder="选择战区" @change="organization2Change" filterable>
									<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization3Show" label="选择大区">
								<el-select v-model="organization3" clearable placeholder="选择大区" @change="organization3Change" filterable>
									<el-option v-for="item in organization3Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization4Show" label="选择营业部">
								<el-select v-model="organization4" clearable placeholder="选择营业部" @change="organization4Change"  filterable>
									<el-option v-for="item in organization4Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item v-if="organization5Show" label="选择营业所">
								<el-select v-model="organization5" clearable placeholder="选择营业所" @change="organization5Change" filterable>
									<el-option v-for="item in organization5Options" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item> -->
							<el-form-item label="组织">
								<el-cascader :options="options" :props="props" :show-all-levels="false" v-model="orgId" filterable clearable />
							</el-form-item>
							<el-form-item label="E站类型">
								<el-select v-model="warehouseType" clearable placeholder="请选择E站类型">
									<el-option v-for="item in warehouseTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="经销商">
								<el-input v-model="dealerSearchKey" :suffix-icon="Search" class="w100" placeholder="请输入经销商账号/NC名称" />
							</el-form-item>
							<el-form-item label="门店">
								<el-input v-model="customerSearchKey" :suffix-icon="Search" class="w100" placeholder="请输入门店编号/名称" />
							</el-form-item>
							<el-form-item label="仓库">
								<el-input v-model="warehouseSearchKey" :suffix-icon="Search" class="w100" placeholder="请输入营业部E站编号/名称" />
							</el-form-item>
							<el-form-item label="门店渠道">
								<el-select v-model="channelKey" clearable placeholder="请选择门店渠道" filterable>
									<el-option v-for="item in channelKeyOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="门店押金类型">
								<el-select v-model="depositType" clearable placeholder="请选择门店押金类型">
									<el-option v-for="item in depositTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="是否借用">
								<el-select v-model="isBorrow" clearable placeholder="请选择设备借用状态">
									<el-option v-for="item in isBorrowOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="采购年份">
								<el-select v-model="purchasingYear" clearable placeholder="请选择冰箱采购年份">
									<el-option v-for="item in purchasingYearOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="资产归属">
								<el-select v-model="belongTo" clearable placeholder="请选择设备归属">
									<el-option v-for="item in belongToOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="结算中心">
								<el-select v-model="settlementCenterId" clearable placeholder="请选择结算中心">
									<el-option v-for="item in settlementCenterIdOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="设备状态">
								<el-select filterable v-model="devPosStatus" clearable placeholder="请选择设备状态">
									<el-option v-for="item in devPosStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="冰箱类型">
								<el-select v-model="deviceType" clearable placeholder="请选择冰箱类型">
									<el-option v-for="item in deviceTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="品牌">
								<el-select v-model="brand" clearable placeholder="品牌" filterable>
									<el-option v-for="item in brandOptions" :key="item" :label="item" :value="item" />
								</el-select>
							</el-form-item>
							<el-form-item label="型号">
								<el-select v-model="deviceModel" clearable placeholder="型号" filterable>
									<el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
								</el-select>
							</el-form-item>
							<el-form-item label="锁机">
								<el-select v-model="lockFlag" clearable placeholder="请选择冰箱锁机状态">
									<el-option v-for="item in lockFlagOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="是否报修">
								<el-select v-model="repairFlag" clearable placeholder="请选择冰箱是否报修">
									<el-option v-for="item in repairFlagOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="在线状态">
								<el-select v-model="onlineFlag" clearable placeholder="请选择冰箱在线状态">
									<el-option v-for="item in onlineFlagOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
							<el-form-item label="供电类型">
								<el-select v-model="powerType" clearable placeholder="请选择供电类型">
									<el-option v-for="item in powerTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
								</el-select>
							</el-form-item>
						</el-form>
						<div class="drawer-footer">
							<el-button type="primary" @click="clickSearch()">查询</el-button>
							<el-button type="info" @click="clickResetButton('重置')">重置</el-button>
						</div>
					</div>
				</el-drawer>
			</el-row>
		</PageMain>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-class-name="getHeaderCellClassName"
				:data="tableData"
				v-loading="loading"
				style="width: 100%"
				max-height="calc(100vh - 260px)"
				@header-click="headerClick"
			>
				<!-- <el-table-column
				show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center">
                

                </el-table-column> -->
				<el-table-column label="设备信息" align="center">
					<template #header>
						<span>设备信息</span>
						<el-icon v-if="tableheaderShow1" size="16" style="float: right; cursor: pointer">
							<Expand />
						</el-icon>
						<el-icon v-else size="16" style="float: right; cursor: pointer">
							<Fold />
						</el-icon>
					</template>
					<el-table-column show-overflow-tooltip prop="assetCode" label="设备编号" width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.assetCode }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="devPosStatus" label="设备状态" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.devPosStatus == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.devPosStatus }}
						</template>
					</el-table-column>

					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="onlineStatus" label="在线状态" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.onlineStatus == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.onlineStatus }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="posUpdateAt" label="定位更新时间" min-width="220" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.posUpdateAt == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.posUpdateAt }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="address" label="冰箱定位" min-width="250" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.address == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.address }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="powerTypeName" label="供电类型" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.powerTypeName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.powerTypeName }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="lockStatus" label="锁机" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.lockStatus == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.lockStatus }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="devAttribute" label="设备属性" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.devAttribute == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.devAttribute }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.brand }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="brand" label="规格型号" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.devSpecification }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="deviceType" label="冰箱类型" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.deviceType == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.deviceType }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="purchasingYear" label="采购年份" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.purchasingYear == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.purchasingYear }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="deviceAge" label="设备年限" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.deviceAge == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.deviceAge }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="manufacturer" label="厂商" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.manufacturer == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.manufacturer }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="checkTime" label="验收日期" min-width="220" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.checkTime == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.checkTime }}
						</template>
					</el-table-column>
					<el-table-column
						v-if="tableheaderShow1"
						show-overflow-tooltip
						prop="firstArriveShopTime"
						label="首次到店日期"
						min-width="220"
						align="center"
					>
						<template #default="scope">
							<el-divider v-if="scope.row.firstArriveShopTime == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.firstArriveShopTime }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="assetNo" label="财务资产号" min-width="200" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.assetNo == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.assetNo }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="fixTime" label="转固日期" min-width="220" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.fixTime == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.fixTime }}
						</template>
					</el-table-column>
					<el-table-column
						v-if="tableheaderShow1"
						show-overflow-tooltip
						prop="assetOriginalValue"
						label="资产原值(含税)"
						min-width="180"
						align="center"
					>
						<template #default="scope">
							<el-divider v-if="scope.row.assetOriginalValue == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.assetOriginalValue }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow1" show-overflow-tooltip prop="assetNetValue" label="资产净值(含税)" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.assetNetValue == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.assetNetValue }}
						</template>
					</el-table-column>
					<el-table-column
						v-if="tableheaderShow1"
						show-overflow-tooltip
						prop="assetNetValueNoTax"
						label="资产净值(未税)"
						min-width="180"
						align="center"
					>
						<template #default="scope">
							<el-divider v-if="scope.row.assetNetValueNoTax == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.assetNetValueNoTax }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column label="门店信息" align="center">
					<template #header>
						<span>门店信息</span>
						<el-icon v-if="tableheaderShow2" size="16" style="float: right; cursor: pointer">
							<Expand />
						</el-icon>
						<el-icon v-else size="16" style="float: right; cursor: pointer">
							<Fold />
						</el-icon>
					</template>
					<el-table-column show-overflow-tooltip prop="customerCode" label="门店编号" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.customerCode == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.customerCode }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="customerName" label="门店名称" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.customerName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.customerName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="customerChannel" label="门店渠道" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.customerChannel == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.customerChannel }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="customerPaidDepositAmount" label="门店押金(银联)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.customerPaidDepositAmount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.customerPaidDepositAmount }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow2" show-overflow-tooltip prop="depositType" label="押金类型" min-width="100" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.depositType == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.depositType }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow2" show-overflow-tooltip prop="merOrderId" label="押金收据单号" min-width="340" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.merOrderId == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.merOrderId }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow2" show-overflow-tooltip prop="contractNo" label="合同编号" min-width="250" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.contractNo == undefined" style="width: 20%; margin-left: 40%" />
							<span class="blue-link" @click="clickContractNo(scope.row.contractFileUrl)">{{ scope.row.contractNo }}</span>
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow2" show-overflow-tooltip prop="onShopTime" label="在店时间" min-width="220" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.onShopTime == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.onShopTime }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column label="负责人信息" align="center">
					<el-table-column show-overflow-tooltip prop="staffCode" label="员工编号(一级)" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.staffCode == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.staffCode }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="staffName" label="员工姓名(一级)" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.staffName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.staffName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="staffPhone" label="员工电话(一级)" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.staffPhone == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.staffPhone }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="staffCode2" label="员工编号(二级)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.staffCode2 == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.staffCode2 }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="staffName2" label="员工姓名(二级)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.staffName2 == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.staffName2 }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="staffPhone2" label="员工电话(二级)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.staffPhone2 == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.staffPhone2 }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column label="仓库信息" align="center">
					<template #header>
						<span>仓库信息</span>
						<el-icon v-if="tableheaderShow3" size="16" style="float: right; cursor: pointer">
							<Expand />
						</el-icon>
						<el-icon v-else size="16" style="float: right; cursor: pointer">
							<Fold />
						</el-icon>
					</template>
					<el-table-column show-overflow-tooltip prop="invCode" label="仓库编号" min-width="220" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.invCode == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.invCode }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow3" show-overflow-tooltip prop="invName" label="仓库名称" min-width="320" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.invName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.invName }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow3" show-overflow-tooltip prop="invType" label="E站类型" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.invType == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.invType }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow3" show-overflow-tooltip prop="invBelong" label="E站归属" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.invBelong == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.invBelong }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column label="经销商信息" align="center">
					<template #header>
						<span>经销商信息</span>
						<el-icon v-if="tableheaderShow4" size="16" style="float: right; cursor: pointer">
							<Expand />
						</el-icon>
						<el-icon v-else size="16" style="float: right; cursor: pointer">
							<Fold />
						</el-icon>
					</template>
					<el-table-column show-overflow-tooltip prop="dealerAccount" label="经销商账号" min-width="220" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.dealerAccount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.dealerAccount }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow4" show-overflow-tooltip prop="invName" label="经销商名称" min-width="320" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.dealerName == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.dealerName }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow4" show-overflow-tooltip prop="dealerType" label="经销商模式" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.dealerType == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.dealerType }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow4" show-overflow-tooltip prop="dealerLevel" label="经销商等级" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.dealerLevel == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.dealerLevel }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow4" show-overflow-tooltip prop="isBorrow" label="是否借用" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.isBorrow == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.isBorrow }}
						</template>
					</el-table-column>
					<el-table-column
						v-if="tableheaderShow4"
						show-overflow-tooltip
						prop="returningDealerPassFlag"
						label="退机经销商审批通过"
						min-width="140"
						align="center"
					>
						<template #default="scope">
							<el-divider v-if="scope.row.returningDealerPassFlag == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.returningDealerPassFlag }}
						</template>
					</el-table-column>
					<el-table-column
						v-if="tableheaderShow4"
						show-overflow-tooltip
						prop="dealerBorrowDepositAmount"
						label="借用应缴押金"
						min-width="140"
						align="center"
					>
						<template #default="scope">
							<el-divider v-if="scope.row.dealerBorrowDepositAmount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.dealerBorrowDepositAmount }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow4" show-overflow-tooltip prop="depositBalance" label="实缴押金(账余)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.depositBalance == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.depositBalance }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow4" show-overflow-tooltip prop="depositRebate" label="实缴押金(返利)" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.depositRebate == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.depositRebate }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow4" show-overflow-tooltip prop="clearAmount" label="清算金额" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.clearAmount == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.clearAmount }}
						</template>
					</el-table-column>
					<el-table-column
						v-if="tableheaderShow4"
						show-overflow-tooltip
						prop="clearBalanceAmount"
						label="清算金额(账余)"
						min-width="140"
						align="center"
					>
						<template #default="scope">
							<el-divider v-if="scope.row.clearBalanceAmount == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.clearBalanceAmount }}
						</template>
					</el-table-column>
					<el-table-column
						v-if="tableheaderShow4"
						show-overflow-tooltip
						prop="clearRebateAmount"
						label="清算金额(返利)"
						min-width="140"
						align="center"
					>
						<template #default="scope">
							<el-divider v-if="scope.row.clearRebateAmount == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.clearRebateAmount }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column label="押金信息" align="center">
					<el-table-column show-overflow-tooltip prop="needDepositAmount" label="应收押金" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.needDepositAmount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.needDepositAmount }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="paidDepositAmount" label="实收押金" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.paidDepositAmount == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.paidDepositAmount }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column label="维修信息" align="center">
					<template #header>
						<span>维修信息</span>
						<el-icon v-if="tableheaderShow5" size="16" style="float: right; cursor: pointer">
							<Expand />
						</el-icon>
						<el-icon v-else size="16" style="float: right; cursor: pointer">
							<Fold />
						</el-icon>
					</template>
					<el-table-column show-overflow-tooltip prop="hasRepair" label="是否报修" min-width="160" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.hasRepair == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.hasRepair }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow5" show-overflow-tooltip prop="totalRepairTimes" label="总计维修次数" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.totalRepairTimes == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.totalRepairTimes }}
						</template>
					</el-table-column>
					<el-table-column
						v-if="tableheaderShow5"
						show-overflow-tooltip
						prop="thisYearRepairTimes"
						label="本年度已维修次数"
						min-width="150"
						align="center"
					>
						<template #default="scope">
							<el-divider v-if="scope.row.thisYearRepairTimes == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.thisYearRepairTimes }}
						</template>
					</el-table-column>
					<el-table-column v-if="tableheaderShow5" show-overflow-tooltip prop="lastRepairTime" label="上次维修日期" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.lastRepairTime == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.lastRepairTime }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column label="组织" align="center">
					<el-table-column show-overflow-tooltip prop="officeName" label="营业所" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.officeName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.officeName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="180" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.deptName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.deptName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.partitionName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="areaDeptName" label="战区" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.areaDeptName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.areaDeptName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="settlementCenterName" label="结算中心" min-width="280" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.settlementCenterName == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.settlementCenterName }}
						</template>
					</el-table-column>
					<el-table-column show-overflow-tooltip prop="belongsTo" label="资产归属" min-width="120" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.belongsTo == undefined" style="width: 20%; margin-left: 40%" />
							{{ scope.row.belongsTo }}
						</template>
					</el-table-column>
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
			:query="query"
			:exportFuc="listEchoAssetListExportNews"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script lang="ts" setup name="设备列表">
import {
	listEchoAssetListNews,
	listEchoAssetListExportNews,
	listEchoPurchaseOrderYear,
	configControllerGetSubdivision,
	listEchoSettlementCenterList,
} from '../../api/assetList';
import { configControllerGetShopChannel, configControllerGetDeptTree } from '../../api/common';
import { getDeptTree } from '/@/api/relocation';
import { ElMessageBox, CascaderProps } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Local } from '../../utils/storage';
import { Search, Expand, Fold } from '@element-plus/icons-vue';
import { fetchBrandListApi, fetchSpecificationListApi } from '/@/api/fridgeConfig';
const selectType = ref('1');
const drawerShow = ref(false);
const userInfo = Local.get('userInfo');
const loading = ref(false);

const badges = computed(() => {
	let count = 0;
	if (organization1Show.value && organization1.value) count++;
	if (organization2Show.value && organization2.value) count++;
	if (organization3Show.value && organization3.value) count++;
	if (organization4Show.value && organization4.value) count++;
	if (organization5Show.value && organization5.value) count++;
	if (purchasingYear.value) count++;
	if (belongTo.value) count++;
	if (customerSearchKey.value) count++;
	if (dealerSearchKey.value) count++;
	if (devPosStatus.value) count++;
	if (deviceType.value) count++;
	if (isBorrow.value) count++;
	if (settlementCenterId.value) count++;
	if (warehouseSearchKey.value) count++;
	if (warehouseType.value) count++;
	if (depositType.value) count++;
	if (channelKey.value) count++;
	if (lockFlag.value) count++;
	if (repairFlag.value) count++;
	if (onlineFlag.value) count++;
	if (orgId.value.length > 0) count++;
	if (brand.value) count++;
	if (deviceModel.value) count++;
	if (powerType.value) count++;
	return count ? count : '';
});
const tableheaderShow1 = ref(false);
const tableheaderShow2 = ref(false);
const tableheaderShow3 = ref(false);
const tableheaderShow4 = ref(false);
const tableheaderShow5 = ref(false);
interface options {
	value: number | string | null;
	label: number | string | null;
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
const purchasingYear = ref('');
const purchasingYearOptions = ref<options[]>([]);
const assetCode = ref('');
const deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const options = ref([]);
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos',
};
const orgId = ref<Array<number>>([]);
const settlementCenterId = ref();
const settlementCenterIdOptions = ref<options[]>([]);
const warehouseType = ref();
const warehouseTypeOptions = ref<options[]>([
	{
		label: 'E站A',
		value: 'E站A',
	},
	{
		label: 'E站B',
		value: 'E站B',
	},
]);
const dealerSearchKey = ref();
const customerSearchKey = ref();
const warehouseSearchKey = ref();
const depositType = ref();
const depositTypeOptions = ref<options[]>([
	{
		label: '全押',
		value: '0',
	},
	{
		label: '免减押',
		value: '2',
	},
]);
const channelKey = ref();
const channelKeyOptions = ref<options[]>([]);
const isBorrow = ref();

const isBorrowOptions = ref<options[]>([
	{
		label: '否',
		value: '0',
	},
	{
		label: '是',
		value: '1',
	},
]);
const belongTo = ref('0');
const belongToOptions = ref<options[]>([
	{
		label: '今麦郎',
		value: '0',
	},
	{
		label: '经销商',
		value: '1',
	},
]);
const devPosStatus = ref();
const devPosStatusOptions = ref<options[]>([
	{
		label: '在库',
		value: '1',
	},
	{
		label: '在店',
		value: '2',
	},
	{
		label: '装机在途',
		value: '5',
	},
	{
		label: '生产',
		value: '0',
	},
	{
		label: '采购在途',
		value: '3',
	},
	{
		label: '退机在途',
		value: '4',
	},
	{
		label: '调拨在途',
		value: '6',
	},
]);
const deviceType = ref();
const brand = ref();
const deviceModel = ref();
const deviceTypeOptions = ref<options[]>([
	{
		label: 'AI冰箱',
		value: '1',
	},
	{
		label: '智能冰箱',
		value: '2',
	},
	{
		label: '自贩型',
		value: '3',
	},
]);
const lockFlag = ref();
const lockFlagOptions = ref<options[]>([
	{
		label: '锁机',
		value: '1',
	},
	{
		label: '解锁',
		value: '0',
	},
]);
const repairFlag = ref();
const repairFlagOptions = ref<options[]>([
	{
		label: '是',
		value: '1',
	},
	{
		label: '否',
		value: '0',
	},
]);
const onlineFlag = ref();
const onlineFlagOptions = ref<options[]>([
	{
		label: '在线',
		value: '1',
	},
	{
		label: '离线',
		value: '0',
	},
]);
const powerType = ref();
const powerTypeOptions = ref<options[]>([
	{
		label: '电池',
		value: '1',
	},
	{
		label: '市电',
		value: '0',
	},
]);

const brandOptions = ref([]);
const modelList = ref([]);
const query = ref({
	assetCode: assetCode.value,
	purchaseYear: purchasingYear.value,
	regionId: organization2.value,
	partitionId: organization3.value,
	departmentId: organization4.value,
	officeId: organization5.value,
	settlementCenterId: settlementCenterId.value,
	warehouseType: warehouseType.value,
	dealerSearchKey: dealerSearchKey.value,
	customerSearchKey: customerSearchKey.value,
	warehouseSearchKey: warehouseSearchKey.value,
	isBorrow: isBorrow.value,
	belongTo: belongTo.value,
	devPosStatus: devPosStatus.value,
	deviceType: deviceType.value,
	deptId: deptId,
	depositType: depositType.value,
	channelKey: channelKey.value,
	lockFlag: lockFlag.value,
	repairFlag: repairFlag.value,
	onlineFlag: onlineFlag.value,
	brand: brand.value,
	devSpecification: deviceModel.value,
	powerType: powerType.value,
});
const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	assetCode: assetCode.value,
	purchaseYear: purchasingYear.value,
	regionId: organization2.value,
	partitionId: organization3.value,
	departmentId: organization4.value,
	officeId: organization5.value,
	settlementCenterId: settlementCenterId.value,
	warehouseType: warehouseType.value,
	dealerSearchKey: dealerSearchKey.value,
	customerSearchKey: customerSearchKey.value,
	warehouseSearchKey: warehouseSearchKey.value,
	isBorrow: isBorrow.value,
	belongTo: belongTo.value,
	devPosStatus: devPosStatus.value,
	deviceType: deviceType.value,
	deptId: deptId,
	depositType: depositType.value,
	channelKey: channelKey.value,
	lockFlag: lockFlag.value,
	repairFlag: repairFlag.value,
	onlineFlag: onlineFlag.value,
	devSpecification: deviceModel.value,
	brand: brand.value,
	powerType: powerType.value,
});
const getinfo = () => {
	if (deptLevel === 1 || deptLevel === 2) {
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
			res.label = res.deptName;
			return res;
		});
	} else if (name === '战区') {
		organization2Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '大区') {
		organization3Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业部') {
		organization4Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业所') {
		organization5Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	}
};
const organization1Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization2Show.value = true;
		getSubdivision('战区');

		organization1Name.value = organization1Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		organization2Show.value = false;
		organization1Name.value = '';
	}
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
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization1.value;
		organization3Show.value = false;
		organization2Name.value = '';
	}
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
		organization3Name.value = organization3Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization2.value;
		organization4Show.value = false;
		organization3Name.value = '';
	}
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
		organization4Name.value = organization4Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization3.value;
		organization5Show.value = false;
		organization4Name.value = '';
	}
	organization5.value = '';
	organization5Name.value = '';
};
const organization5Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization5Name.value = organization5Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization4.value;
		organization5Name.value = '';
		// organization2Show.value = false
		// organization3Show.value = false
		// organization4Show.value = false
		// organization5Show.value = false
	}
};
const getListEchoAssetList = async () => {
	loading.value = true;
	const data = await listEchoAssetListNews(listQuery.value);
	tableData.value = data.data.rows ? data.data.rows : [];
	total.value = data.data.total;
	loading.value = false;
};

const getPurchasingYear = async () => {
	const currentYear = new Date().getFullYear();
	const endYear = currentYear + 1;
	const startYear = 2024;
	purchasingYearOptions.value = [];
	for (let year = startYear; year <= endYear; year++) {
		purchasingYearOptions.value.push({
			value: year,
			label: year,
		});
	}
	// const data = await listEchoPurchaseOrderYear();
	// console.log('data', data.data);
	// purchasingYearOptions.value = data.data.map((res: any, index: any) => {
	// 	return {
	// 		value: res,
	// 		label: res,
	// 	};
	// });
};
const getListEchoSettlementCenterList = async () => {
	const data = await listEchoSettlementCenterList();
	settlementCenterIdOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res.id,
			label: res.costCenterName,
		};
	});
};
const clickSearch = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.assetCode = assetCode.value;
	listQuery.value.purchaseYear = purchasingYear.value;
	listQuery.value.regionId = organization2.value;
	listQuery.value.partitionId = organization3.value;
	listQuery.value.departmentId = organization4.value;
	listQuery.value.officeId = organization5.value;
	listQuery.value.settlementCenterId = settlementCenterId.value;
	listQuery.value.warehouseType = warehouseType.value;
	listQuery.value.dealerSearchKey = dealerSearchKey.value;
	listQuery.value.customerSearchKey = customerSearchKey.value;
	listQuery.value.warehouseSearchKey = warehouseSearchKey.value;
	listQuery.value.isBorrow = isBorrow.value;
	listQuery.value.belongTo = belongTo.value;
	listQuery.value.devPosStatus = devPosStatus.value;
	listQuery.value.deviceType = deviceType.value;
	listQuery.value.depositType = depositType.value;
	listQuery.value.channelKey = channelKey.value;
	listQuery.value.lockFlag = lockFlag.value;
	listQuery.value.repairFlag = repairFlag.value;
	listQuery.value.onlineFlag = onlineFlag.value;
	listQuery.value.brand = brand.value;
	listQuery.value.devSpecification = deviceModel.value;
	listQuery.value.powerType = powerType.value;

	query.value.assetCode = assetCode.value;
	query.value.purchaseYear = purchasingYear.value;
	query.value.deptId = listQuery.value.deptId;
	query.value.regionId = organization2.value;
	query.value.partitionId = organization3.value;
	query.value.departmentId = organization4.value;
	query.value.officeId = organization5.value;
	query.value.settlementCenterId = settlementCenterId.value;
	query.value.warehouseType = warehouseType.value;
	query.value.dealerSearchKey = dealerSearchKey.value;
	query.value.customerSearchKey = customerSearchKey.value;
	query.value.warehouseSearchKey = warehouseSearchKey.value;
	query.value.isBorrow = isBorrow.value;
	query.value.belongTo = belongTo.value;
	query.value.devPosStatus = devPosStatus.value;
	query.value.deviceType = deviceType.value;
	query.value.depositType = depositType.value;
	query.value.channelKey = channelKey.value;
	query.value.lockFlag = lockFlag.value;
	query.value.repairFlag = repairFlag.value;
	query.value.onlineFlag = onlineFlag.value;
	query.value.brand = brand.value;
	query.value.devSpecification = deviceModel.value;
	query.value.powerType = powerType.value;
	if (orgId.value.length > 0) {
		listQuery.value.deptId = orgId.value[orgId.value.length - 1];
		query.value.deptId = orgId.value[orgId.value.length - 1];
	} else {
		listQuery.value.deptId = null;
		query.value.deptId = null;
	}
	getListEchoAssetList();
	drawerShow.value = false;
};
const clickResetButton = (val: any) => {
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
	orgId.value = [];
	listQuery.value.deptId = userInfo.deptId;
	assetCode.value = '';
	purchasingYear.value = '';
	belongTo.value = '0';
	customerSearchKey.value = '';
	dealerSearchKey.value = '';
	devPosStatus.value = '';
	deviceType.value = '';
	isBorrow.value = '';
	settlementCenterId.value = '';
	warehouseSearchKey.value = '';
	warehouseType.value = '';
	organization2.value = '';
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	depositType.value = '';
	channelKey.value = '';
	lockFlag.value = '';
	repairFlag.value = '';
	onlineFlag.value = '';
	powerType.value = '';
	if (val === '重置') {
		clickSearch();
	}
};
const getShopChannel = () => {
	const params = {};
	configControllerGetShopChannel(params).then((res) => {
		channelKeyOptions.value = res.data.map((item: any) => {
			return {
				value: item.channelKey,
				label: item.channelValue,
			};
		});
	});
};
const clickContractNo = (url: any) => {
	window.open(url);
};
const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: '',
	};
	configControllerGetDeptTree(params).then((res) => {
		options.value = res.data;
		console.log('res', res);
	});
};
onMounted(() => {
	getinfo();
	// getListEchoAssetList();
	getPurchasingYear();
	getListEchoSettlementCenterList();
	getShopChannel();
	getConfigControllerGetDeptTree();
	fetchSpecificationList();
	fetchBrandList();
});
const fetchSpecificationList = async () => {
	const { data } = await fetchSpecificationListApi();
	modelList.value = data;
};
const fetchBrandList = async () => {
	const { data } = await fetchBrandListApi();
	brandOptions.value = data;
};
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getListEchoAssetList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getListEchoAssetList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getListEchoAssetList();
};

const clickExport = () => {
	// if (total.value > 10000) {
	// 	ElMessageBox.confirm('最大导出数据量为10000条,请筛选后重试', '提示', {
	// 		confirmButtonText: '是',
	// 		cancelButtonText: '否',
	// 		type: 'warning',
	// 	})
	// 		.then(() => {})
	// 		.catch(() => {});
	// } else {
	showExport.value = true;
	// }
};

const exportModalName = () => {
	let name = '';
	name += 'AMS今麦郎冰箱设备列表.xls';
	return name;
};
const headerClick = (column: any) => {
	if (column.label == '设备信息') {
		tableheaderShow1.value = !tableheaderShow1.value;
	} else if (column.label == '门店信息') {
		tableheaderShow2.value = !tableheaderShow2.value;
	} else if (column.label == '仓库信息') {
		tableheaderShow3.value = !tableheaderShow3.value;
	} else if (column.label == '经销商信息') {
		tableheaderShow4.value = !tableheaderShow4.value;
	} else if (column.label == '维修信息') {
		tableheaderShow5.value = !tableheaderShow5.value;
	}
	console.log('column', column);
	// tableheaderShow2
};
const getHeaderCellClassName = ({ row, column, rowIndex, columnIndex }) => {
	if (column.label == '设备信息') {
		return 'header-row header-row-background-1';
	} else if (column.label == '门店信息') {
		return 'header-row header-row-background-2';
	} else if (column.label == '负责人信息') {
		return 'header-row header-row-background-3';
	} else if (column.label == '仓库信息') {
		return 'header-row header-row-background-4';
	} else if (column.label == '经销商信息') {
		return 'header-row header-row-background-5';
	} else if (column.label == '押金信息') {
		return 'header-row header-row-background-6';
	} else if (column.label == '维修信息') {
		return 'header-row header-row-background-7';
	} else if (column.label == '组织') {
		return 'header-row header-row-background-8';
	} else if (rowIndex === 1) {
		return 'table-header-class-rowIndex1';
	}
	// 仓库信息
	console.log('row', row);
	console.log('column', column.label);
	console.log('rowIndex', rowIndex);
	console.log('columnIndex', columnIndex);
	// return 'header-row'
};
</script>
<style lang="scss" scoped>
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
.header-row {
	background-color: #f4e7d9;
	font-size: 18px;
	font-weight: bold;
	color: #333333;
	// backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333'
}
</style>
<style lang="scss">
.header-row {
	font-size: 18px;
	font-weight: bold;
	color: #333333;
	// backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333'
}
.header-row-background-1 {
	background-color: #ededed !important;
}
.header-row-background-2 {
	background-color: #fce4d6 !important;
}
.header-row-background-3 {
	background-color: #e2efda !important;
}
.header-row-background-4 {
	background-color: #f2f2f2 !important;
}
.header-row-background-5 {
	background-color: #e2efda !important;
}
.header-row-background-6 {
	background-color: #ffffff !important;
}
.header-row-background-7 {
	background-color: #ddebf7 !important;
}
.header-row-background-8 {
	background-color: #f2f2f2 !important;
}
.table-header-class-rowIndex1 {
	color: #333333;
	background: #f2e7db !important;
}
</style>
