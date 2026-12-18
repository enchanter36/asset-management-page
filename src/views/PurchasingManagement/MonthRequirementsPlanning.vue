<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title flex align-content">
				<div>月度需求计划</div>
				<div>
					<el-button
						v-if="[1, 13].some((item) => userInfo.roleIds.includes(item)) ? true : false"
						type="primary"
						class="m-1"
						size="small"
						@click="clickAddDialogVisible"
						>新建</el-button
					>
				</div>
			</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item>
							<el-input :suffix-icon="Search" v-model="listQuery.serialNumber" class="w100" placeholder="请输入月度需求单号" clearable />
						</el-form-item>
						<el-form-item>
							<el-cascader :options="options" :props="props" :show-all-levels="false" v-model="orgId" placeholder="请选择组织" filterable clearable />
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.yearList" :loading="loadingSelect" clearable placeholder="请选择需求年份" multiple collapse-tags>
								<el-option v-for="item in yearListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.monthList" :loading="loadingSelect" clearable placeholder="请选择需求月份" multiple collapse-tags>
								<el-option v-for="item in monthListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.brandList" :loading="loadingSelect" clearable placeholder="请选择品牌" multiple collapse-tags>
								<el-option v-for="item in brandListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>

						<el-form-item>
							<el-select v-model="listQuery.specificationList" :loading="loadingSelect" clearable placeholder="请选择规格型号" multiple collapse-tags>
								<el-option v-for="item in specificationListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-input :suffix-icon="Search" v-model="listQuery.warehouseCode" class="w100" placeholder="请输入实体E站编号" clearable />
						</el-form-item>
						<el-form-item>
							<el-input :suffix-icon="Search" v-model="listQuery.virtuallyCode" class="w100" placeholder="请输入营业部E站编号" clearable />
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.warehouseType" :loading="loadingSelect" clearable placeholder="请选择E站类型">
								<el-option v-for="item in warehouseTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.warehouseBelongTo" :loading="loadingSelect" clearable placeholder="请选择E站归属" multiple collapse-tags>
								<el-option v-for="item in warehouseBelongToOptions" :key="item" :label="item" :value="item" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.isPurchase" :loading="loadingSelect" clearable placeholder="请选择采购是否下单">
								<el-option v-for="item in isPurchaseOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-select v-model="listQuery.statusList" :loading="loadingSelect" clearable placeholder="请选择状态" multiple collapse-tags>
								<el-option v-for="item in statusListOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-input :suffix-icon="Search" v-model="listQuery.yearNumber" class="w100" placeholder="请输入年度需求单号" clearable />
						</el-form-item>
						<el-form-item>
							<el-input :suffix-icon="Search" v-model="listQuery.applyProcessId" class="w100" placeholder="请输入需求审批流程号" clearable />
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="clickSearch()">查询</el-button>
						<el-button type="info" @click="clickResetButton()">重置</el-button>
					</div>
				</div>
			</el-drawer>
		</div>
		<PageMain class="page-centent">
			<el-table
				border
				:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
				:row-style="{ backgroundColor: '#F3F3E5' }"
				:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
				v-loading="loading"
				:data="tableData"
				style="width: 100%"
				:header-cell-class-name="tableHeaderClassName"
				max-height="75vh"
			>
				<el-table-column show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>

				<el-table-column show-overflow-tooltip prop="regionName" label="战区" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.regionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.regionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.partitionName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.partitionName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" label="营业部" min-width="150" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.departmentName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.departmentName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="year" label="需求年份" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.year == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.year }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="month" label="需求月份" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.month == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.month }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="120" align="center">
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
				<el-table-column show-overflow-tooltip prop="demandNum" label="需求数量(台)" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.demandNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.demandNum }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseCode" label="E站编码" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseCode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.warehouseCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编码" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.virtuallyCode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.virtuallyCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="virtuallyName" label="营业部E站名称" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.virtuallyName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.virtuallyName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseAddress" label="E站地址" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseAddress == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.warehouseAddress }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseType" label="E站类型" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseType == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.warehouseType }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="warehouseBelongTo" label="E站归属" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.warehouseBelongTo == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.warehouseBelongTo }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="isPurchaseName" label="采购是否下单" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.isPurchaseName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.isPurchaseName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="sendOutNum" label="已发货数量(台)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.sendOutNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.sendOutNum }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="acceptanceNum" label="已验收数量(台)" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.acceptanceNum == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.acceptanceNum }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="serialNumber" label="月度需求单号" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.serialNumber == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.serialNumber }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="yearNumber" label="年度需求单号" min-width="240" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.yearNumber == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.yearNumber }}
					</template>
				</el-table-column>

				<el-table-column show-overflow-tooltip prop="statusName" label="状态" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.statusName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.statusName }}
					</template>
				</el-table-column>

				<el-table-column show-overflow-tooltip prop="purchaseMode" label="购买模式" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.purchaseMode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.purchaseMode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="paymentMode" label="付款方式" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.paymentMode == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.paymentMode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyProcessId" label="需求审批记录" min-width="380" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyProcessId == undefined" style="width: 20%; margin-left: 40%" />
						<span class="el-link-style" @click="clickLookApprovalDetails(scope.row, '需求审批记录')">{{ scope.row.applyProcessId }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="applyCompleteTime" label="审批完成时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.applyCompleteTime == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.applyCompleteTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="cancelProcessId" label="作废审批记录" min-width="380" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.cancelProcessId == undefined" style="width: 20%; margin-left: 40%" />
						<span class="el-link-style" @click="clickLookApprovalDetails(scope.row, '作废审批记录')">{{ scope.row.cancelProcessId }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="cancelCompleteTime" label="审批完成时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.cancelCompleteTime == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.cancelCompleteTime }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createByName" label="创建人" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createByName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createByName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.createAt == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.createAt }}
					</template>
				</el-table-column>

				<el-table-column
					v-if="[1, 13].some((item) => userInfo.roleIds.includes(item)) ? true : false"
					fixed="right"
					label="操作"
					min-width="150"
					align="center"
				>
					<template #default="scope">
						<div>
							<el-button v-if="scope.row.statusName == '审批中'" class="edit-button" type="primary" link @click="clickChbzfButton(scope.row)"
								>撤回并作废
							</el-button>
							<el-button
								v-if="scope.row.statusName == '已生效' && scope.row.warehouseType == 'E站A' && scope.row.isPurchaseName == '否'"
								class="edit-button"
								type="primary"
								link
								@click="clickZfButton(scope.row)"
								>作废
							</el-button>
							<el-button v-if="scope.row.statusName == '作废审批中'" class="edit-button" type="primary" link @click="clickZhButton(scope.row)"
								>撤回
							</el-button>
						</div>
					</template>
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
			:query="listQuery"
			:exportFuc="demandMonthExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<el-dialog
			v-model="addDialogVisible"
			title="新建月度需求计划"
			width="1200"
			align-center
			class="dialog-add"
			:before-close="handleAddDialogVisibleClose"
		>
			<div class="content-box">
				<div>
					<span>1、请选择需求计划年度：</span>
					<el-select v-model="addYear" class="select-width mr-2" :loading="loadingSelect" placeholder="请选择" @change="changeAddYear()">
						<el-option v-for="item in addYearOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select v-model="addMonth" class="select-width mr-2" :loading="loadingSelect" placeholder="请选择">
						<el-option v-for="item in addMonthOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select v-model="regionId" :loading="loadingSelect" clearable class="input-w" placeholder="请选择战区">
						<el-option v-for="item in regionIdOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
				</div>
				<div>
					<div class="flex justify-content-space-between">
						<span>2、请维护详细计划内容：(总计{{ demandNumSum }}台)</span>
						<span style="color: #ff4c50; cursor: pointer" @click="clickAddEStandInnerVisible()">添加收货E站</span>
					</div>
					<div class="fuTishi">默认展示年度需求计划中存在剩余量的品牌&规格型号，需求数量为0的不生成需求单，单型号最低采购量为5台</div>
				</div>
				<div class="table-card-box">
					<div class="table-card" v-for="(item, index) in selectedRowsTable" :key="index">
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
							:header-cell-class-name="tableHeaderClassName"
							max-height="35vh"
						>
							<el-table-column show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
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
									<el-input-number
										v-model="scope.row.demandNum"
										:min="0"
										:precision="0"
										:step="1"
										:key="item.id"
										@change="handleDemandNumChange(item)"
									/>
								</template>
							</el-table-column>
						</el-table>
					</div>
				</div>
				<!-- <div>总计台数: <span style="color:#ff4c50 ;">{{ demandNumSum }}</span> 台</div> -->
			</div>
			<el-dialog
				v-model="addEStandInnerVisible"
				width="1100"
				title="添加收货仓库"
				append-to-body
				class="dialog-add-nei"
				:before-close="handleAddEStandInnerVisibleClose"
			>
				<div class="content-box">
					<div class="row-box mb-3">
						<el-input v-model="listCangKuQuery.warehouseCode" class="input-w" placeholder="请输入E站编号" clearable />
						<el-input v-model="listCangKuQuery.virtuallyCode" class="input-w" placeholder="请输入营业部E站编号" clearable />
						<el-select
							v-model="listCangKuQuery.departmentIdList"
							:loading="loadingSelect"
							clearable
							class="input-w"
							placeholder="请选择营业部"
							filterable
						>
							<el-option v-for="item in departmentIdListOptions" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
						<el-input v-model="listCangKuQuery.wmUserPhone" class="input-w" placeholder="请输入服务商手机号" clearable />
						<el-input v-model="listCangKuQuery.wmUserName" class="input-w" placeholder="请输入服务商名称" clearable />
						<el-button type="primary" @click="clickAddEStandInnerVisibleScreen"> 查询 </el-button>
					</div>
					<div>
						<el-table
							border
							:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
							:row-style="{ backgroundColor: '#F3F3E5' }"
							:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
							v-loading="loading"
							:data="addWarehouseTable"
							row-key="virtuallyId"
							style="width: 100%"
							ref="taskTanleRef"
							:header-cell-class-name="tableHeaderClassName"
							@select-all="addWarehouSeselectAll"
							@selection-change="addWarehouseSelectionChange"
							max-height="35vh"
						>
							<el-table-column type="selection" label="全选" :selectable="selectable" width="80" align="center" :reserve-selection="true" />
							<el-table-column show-overflow-tooltip prop="virtuallyCode" min-width="180" align="center">
								<template #default="scope">
									<el-divider v-if="scope.row.virtuallyCode == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.virtuallyCode }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="virtuallyName" min-width="180" align="center">
								<template #default="scope">
									<el-divider v-if="scope.row.virtuallyName == undefined" style="width: 20%; margin-left: 40%" />
									{{ scope.row.virtuallyName }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="warehouseAddress" min-width="180" align="center">
								<template #header>
									<div style="text-align: right">已选({{ selectedRows.length }})</div>
								</template>
								<template #default="scope">
									{{ scope.row.warehouseAddress }}
								</template>
							</el-table-column>
						</el-table>
					</div>
				</div>
				<template #footer>
					<span class="dialog-footer">
						<el-button @click="handleAddEStandInnerVisibleClose()">取消</el-button>
						<el-button type="primary" @click="clickaddEStandInnerVisibleConfirm()"> 提交审批 </el-button>
					</span>
				</template>
			</el-dialog>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="handleAddDialogVisibleClose()">取消</el-button>
					<el-button type="primary" @click="clickAddConfirm('提交审批')"> 提交审批 </el-button>
					<el-button type="primary" @click="clickAddConfirm('提交审批(继续添加)')"> 提交审批(继续添加) </el-button>
				</span>
			</template>
		</el-dialog>
		<el-dialog v-model="zhbzfVisible" width="600" title="撤回并作废月度需求计划" append-to-body class="dialog-chbzf">
			<div class="dialog-chbzf-cen">
				<div>当前操作共计撤回{{ zhbzfData.applyNum }}条月度需求计划，总计{{ zhbzfData.demandNum }}台冰箱。</div>
				<div>您可以根据审批流程号查询当前作废影响的其他月度需求计划</div>
			</div>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="zhbzfVisible = false">取消</el-button>
					<el-button type="primary" @click="clickZhbzfVisibleConfirm()"> 确定作废 </el-button>
				</span>
			</template>
		</el-dialog>
		<el-dialog v-model="shenpiDialogVisible" :title="shenpiDialogVisibleName" min-width="1000" align-center class="dialog-liucheng">
			<div class="row-box">
				<div class="text">月度需求单号:{{ selectRow.serialNumber }}</div>
				<div class="text">年度需求单号:{{ selectRow.yearNumber }}</div>
				<div class="text mb-2">组织:{{ selectRow.regionName + '-' + selectRow.partitionName + '-' + selectRow.departmentName }}</div>
				<el-timeline style="max-width: 1000px">
					<el-timeline-item
						v-for="(activity, index) in shenpiliuchengList"
						:key="index"
						:class="activity.status != '2' ? 'timeline-item' : 'timeline-item-succeed'"
					>
						{{ activity.approveUserName }}
						<div style="display: flex; justify-content: space-between">
							<div>
								<div class="mt-2 status">{{ getStatusText1(activity.status) }}</div>
							</div>
							<div v-if="activity.time" :class="activity.duration > 86400 ? 'time-color' : ''">
								{{ activity.time }} <span v-if="activity.step !== 1">{{ '(审批时长: ' + getTime(activity.duration) + ')' }}</span>
							</div>
						</div>
						<div v-if="activity.remark && activity.status !== 1" class="remark">审批意见：{{ activity.remark }}</div>
						<template #dot>
							<img class="img" src="../ApprovalCenter/img/jml.png" />
							<img v-if="activity.status == '2'" src="../ApprovalCenter/img/icon_pass.png" class="icon" />
						</template>
					</el-timeline-item>
				</el-timeline>
			</div>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="月度需求计划">
import { shenpilishi } from '../../api/cgsq';
import {
	demandMonthFetchPageList,
	demandMonthExport,
	demandMonthGetYearList,
	demandMonthFetchVirtuallyPageList,
	demandMonthGetUserDepartmentList,
	configControllerAmsConfigSpecification,
	configControllerAmsConfigBrand,
	demandMonthGetDemandMonthDetailList,
	demandYearUpdateDemandNum,
	demandMonthGetDetailYearList,
	demandMonthGetDetailMonthList,
	demandMonthSaveMonthDemand,
	demandMonthGetCancelInfoByApplyProcessId,
	demandMonthCancelByApplyProcessId,
	demandMonthCancelById,
	demandMonthRetractById,
	demandMonthFetchDetailByPid,
} from '../../api/PurchasingManagement';

import { getBelongToDic } from '/@/api/WareHouse';
import { configControllerGetDeptTree, getCurrentUserRegion } from '../../api/common';
import { dayjs, ElMessage, ElMessageBox, CascaderProps } from 'element-plus';
import { Local } from '../../utils/storage';
import { Search } from '@element-plus/icons-vue';
const router = useRouter();
const route = useRoute();
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos',
};
const orgId = ref<Array<number>>([]);
interface options {
	value: number | string | null;
	label: number | string | null;
	level: number | string | null;
}
const addYear = ref(dayjs().format('YYYY'));
const addMonth = ref(dayjs().month() + 1);
const addYearOptions = ref<options[]>([]);
const addMonthOptions = ref<options[]>([]);
const badges = computed(() => {
	let count = 0;

	if (listQuery.value.serialNumber) count++;
	if (listQuery.value.yearList.length > 0) count++;
	if (listQuery.value.monthList.length > 0) count++;
	if (listQuery.value.brandList.length > 0) count++;
	if (listQuery.value.specificationList.length > 0) count++;
	if (listQuery.value.warehouseType) count++;
	if (listQuery.value.warehouseBelongTo.length > 0) count++;
	if (listQuery.value.warehouseCode) count++;
	if (listQuery.value.virtuallyCode) count++;
	if (listQuery.value.isPurchase) count++;
	if (listQuery.value.yearNumber) count++;
	if (listQuery.value.applyProcessId) count++;
	if (listQuery.value.statusList.length > 0) count++;
	if (orgId.value.length > 0) count++;

	return count ? count : '';
});
const addDialogVisible = ref(false);
const addEStandInnerVisible = ref(false);
const zhbzfVisible = ref(false);
const zhbzfData = ref({
	applyNum: 0,
	demandNum: 0,
	applyProcessId: null,
});
const demandNumSum = ref(0);
const drawerShow = ref(false);
const editableRowData = ref({
	demandNum: 0,
});
const selectable = ref();
const editStatus = ref(false);
const editRowIndex = ref();
const userInfo = Local.get('userInfo');
const loading = ref(false);
const yearListOptions = ref<options[]>([]); // 需求年份
const monthListOptions = ref([
	{
		value: 1,
		label: 1,
	},
	{
		value: 2,
		label: 2,
	},
	{
		value: 3,
		label: 3,
	},
	{
		value: 4,
		label: 4,
	},
	{
		value: 5,
		label: 5,
	},
	{
		value: 6,
		label: 6,
	},
	{
		value: 7,
		label: 7,
	},
	{
		value: 8,
		label: 8,
	},
	{
		value: 9,
		label: 9,
	},
	{
		value: 10,
		label: 10,
	},
	{
		value: 11,
		label: 11,
	},
	{
		value: 12,
		label: 12,
	},
]); // 需求月份
const addWarehouseTable = ref([]);
const selectedRows = ref<any>([]);
const selectedRowsLinShi = ref<any>([]);
const selectedRowsTable = ref<any>([]);
const taskTanleRef = ref();
const brandListOptions = ref<options[]>([]); // 品牌
const specificationListOptions = ref<options[]>([]); // 规格型号
const statusListOptions = ref([
	{
		value: 10,
		label: '审批中',
	},
	{
		value: 20,
		label: '已作废(审批拒绝',
	},
	{
		value: 30,
		label: '已生效',
	},
	{
		value: 40,
		label: '作废审批中',
	},
	{
		value: 50,
		label: '已作废',
	},
]); // 状态
const warehouseTypeOptions = ref([
	{
		value: 'E站A',
		label: 'E站A',
	},
	{
		value: 'E站B',
		label: 'E站B',
	},
]);
const warehouseBelongToOptions = ref([]);
const isPurchaseOptions = ref([
	{
		value: 0,
		label: '否',
	},
	{
		value: 1,
		label: '是',
	},
]);
const regionIdOptions = ref<options[]>([]); // 战区
const departmentIdListOptions = ref<options[]>([]); // 营业部
const addXuQiuList = ref([]);
const options = ref([]);
const regionId = ref();
let deptId = userInfo.deptId;

const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const query = ref({});

const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	serialNumber: null,
	yearList: [dayjs().format('YYYY')],
	monthList: [dayjs().month() + 1],
	brandList: [],
	specificationList: [],
	statusList: [10, 30, 40],
	virtuallyCode: null,
	warehouseCode: null,
	warehouseType: null,
	warehouseBelongTo: [],
	isPurchase: null,
	yearNumber: null,
	applyProcessId: null,
	deptId: deptId,
});
const listCangKuQuery = ref({
	month: null,
	year: null,
	departmentIdList: null,
	virtuallyCode: null,
	warehouseCode: null,
	wmUserName: null,
	wmUserPhone: null,
});
const getDemandMonthGetDetailYearList = () => {
	demandMonthGetDetailYearList().then((res) => {
		addYearOptions.value = res.data.map((item: any) => {
			return {
				value: item,
				lable: item,
			};
		});
	});
	getDemandMonthGetDetailMonthList();
};
const getDemandMonthGetDetailMonthList = () => {
	const params = {
		year: addYear.value,
	};
	demandMonthGetDetailMonthList(params).then((res) => {
		addMonthOptions.value = res.data.map((item: any) => {
			return {
				value: item,
				lable: item,
			};
		});
	});
};
const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: '',
	};
	configControllerGetDeptTree(params).then((res) => {
		options.value = removeLastLayer(res.data);
	});
};
const removeLastLayer = (data: any) => {
	data.forEach((item: any) => {
		if (item.childrenVos && item.childrenVos.length > 0) {
			// 递归处理 childrenVos
			if (item.level !== 5) {
				removeLastLayer(item.childrenVos);
			} else {
				delete item.childrenVos;
			}
		}
	});
	return data;
};
const getBelongToDics = () => {
	getBelongToDic().then((res) => {
		warehouseBelongToOptions.value = res.data;
	});
};
const getPageYearList = () => {
	demandMonthGetYearList().then((res) => {
		yearListOptions.value = res.data.map((item: any) => {
			return {
				lable: item.toString(),
				value: item.toString(),
			};
		});
	});
};
const getConfigControllerAmsConfigBrand = () => {
	configControllerAmsConfigBrand().then((res) => {
		brandListOptions.value = res.data.map((item: any) => {
			return {
				lable: item,
				value: item,
			};
		});
	});
};
const getConfigControllerAmsConfigSpecification = () => {
	configControllerAmsConfigSpecification().then((res) => {
		specificationListOptions.value = res.data.map((item: any) => {
			return {
				lable: item,
				value: item,
			};
		});
	});
};
const getCurrentUserRegions = () => {
	getCurrentUserRegion().then((res) => {
		regionIdOptions.value = res.data.map((item: any) => {
			return {
				label: item.deptName,
				value: item.id,
			};
		});
	});
};
// 获取仓库
const getDemandMonthFetchVirtuallyPageList = () => {
	const params = {
		month: addMonth.value,
		year: addYear.value,
		virtuallyCode: listCangKuQuery.value.virtuallyCode,
		warehouseCode: listCangKuQuery.value.warehouseCode,
		wmUserName: listCangKuQuery.value.wmUserName,
		wmUserPhone: listCangKuQuery.value.wmUserPhone,
		departmentIdList: listCangKuQuery.value.departmentIdList ? [listCangKuQuery.value.departmentIdList] : null,
		regionId: regionId.value,
	};
	demandMonthFetchVirtuallyPageList(params).then((res) => {
		if (selectedRowsTable.value.length > 0) {
			addWarehouseTable.value = res.data.records.filter((v: any) => selectedRowsTable.value.every((val: any) => val.virtuallyId != v.virtuallyId));
		} else {
			addWarehouseTable.value = res.data.records;
		}

		nextTick(() => {
			// console.log('selectedRows.value', selectedRows.value)
			// addWarehouseTable.value.forEach((row:any) => {
			// const exists = selectedRows.value.some((item:any) => item.virtuallyId === row.virtuallyId);
			// if (exists) {
			// 	taskTanleRef.value.toggleRowSelection(row, true);
			// }
			// });
		});
	});
};
// watch(addWarehouseTable, (newData) => {
//   nextTick(() => {
//     selectedRows.value.forEach((row:any) => {
//       const exists = newData.some((item:any) => item.virtuallyId === row.virtuallyId);
//       if (exists) {
//         taskTanleRef.value.toggleRowSelection(row, true);
//       }
//     });
//   });
// });
const addWarehouSeselectAll = (e: any) => {
	// selectedRowsLinShi.value = e
	selectedRows.value = e;
	console.log(e);
};
const addWarehouseSelectionChange = (e: any) => {
	console.log('3333333', e);
	// selectedRowsLinShi.value = e
	selectedRows.value = e;
};
const clickAddEStandInnerVisibleScreen = () => {
	selectedRowsLinShi.value = selectedRows.value;
	getDemandMonthFetchVirtuallyPageList();
};
const clickaddEStandInnerVisibleConfirm = () => {
	getDemandMonthGetDemandMonthDetailList();
};
const getDemandMonthGetUserDepartmentList = () => {
	const params = {
		regionId: regionId.value,
	};
	demandMonthGetUserDepartmentList(params).then((res) => {
		departmentIdListOptions.value = res.data.map((item: any) => {
			return {
				value: item.id,
				label: item.deptName,
			};
		});
	});
};
const clickAddDialogVisible = () => {
	addYear.value = dayjs().format('YYYY');
	demandNumSum.value = 0;
	// changeAddYear()
	addDialogVisible.value = true;
};
const changeAddYear = () => {
	getDemandMonthGetDetailMonthList();
};
const getDemandMonthGetDemandMonthDetailList = () => {
	let list = [];
	const params = {
		year: addYear.value,
	};
	demandMonthGetDemandMonthDetailList(params).then((res) => {
		list = selectedRows.value.map((item) => {
			item.detailPo = useCloned(res.data).cloned.value;
			return item;
		});
		selectedRowsTable.value = [...selectedRowsTable.value, ...list];
		handleAddEStandInnerVisibleClose();
	});
};
const handleDemandNumChange = (row: any) => {
	demandNumSum.value = 0;
	selectedRowsTable.value.map((item) => {
		item.detailPo.map((res) => {
			demandNumSum.value += res.demandNum;
		});
	});
};
const handleAddDialogVisibleClose = () => {
	addYear.value = dayjs().format('YYYY');
	addMonth.value = dayjs().month() + 1;
	regionId.value = '';
	selectedRowsTable.value = [];
	demandNumSum.value = 0;
	addDialogVisible.value = false;
};
const handleAddEStandInnerVisibleClose = () => {
	listCangKuQuery.value.virtuallyCode = null;
	listCangKuQuery.value.warehouseCode = null;
	listCangKuQuery.value.wmUserName = null;
	listCangKuQuery.value.wmUserPhone = null;
	listCangKuQuery.value.departmentIdList = null;
	taskTanleRef.value.clearSelection();
	addEStandInnerVisible.value = false;
};

const clickAddConfirm = (name: any) => {
	if (name == '提交审批') {
		const params = {
			year: addYear.value,
			month: addMonth.value,
			totalDemandNum: demandNumSum.value,
			detailVirtuallyPo: selectedRowsTable.value,
			regionId: regionId.value,
		};
		demandMonthSaveMonthDemand(params).then((res) => {
			ElMessage.success('创建成功');
			regionId.value = '';
			selectedRowsTable.value = [];
			demandNumSum.value = 0;
			addDialogVisible.value = false;
			getDemandMonthFetchPageList();
		});
	} else {
		const params = {
			year: addYear.value,
			month: addMonth.value,
			totalDemandNum: demandNumSum.value,
			detailVirtuallyPo: selectedRowsTable.value,
			regionId: regionId.value,
		};
		demandMonthSaveMonthDemand(params).then((res) => {
			ElMessage.success('创建成功');
			regionId.value = '';
			selectedRowsTable.value = [];
			demandNumSum.value = 0;
			// addDialogVisible.value = false
			// getDemandMonthFetchPageList()
		});
	}
};
const clickChbzfButton = (row: any) => {
	zhbzfData.value.applyProcessId = row.applyProcessId;
	const params = {
		applyProcessId: row.applyProcessId,
	};
	demandMonthGetCancelInfoByApplyProcessId(params).then((res) => {
		zhbzfData.value.applyNum = res.data.applyNum;
		zhbzfData.value.demandNum = res.data.demandNum;
		zhbzfVisible.value = true;
	});
};
const clickZfButton = (row: any) => {
	ElMessageBox.confirm('确定要作废吗?', '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
	}).then(() => {
		demandMonthCancelById({ id: row.id }).then((res) => {
			if (res.success) {
				ElMessage.success('作废成功');
				getDemandMonthFetchPageList();
			} else {
				ElMessage.error(res.message);
			}
		});
	});
};
const clickZhButton = (row: any) => {
	ElMessageBox.confirm('确定要撤回吗?', '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
	}).then(() => {
		demandMonthRetractById({ id: row.id }).then((res) => {
			if (res.success) {
				ElMessage.success('撤回成功');
				getDemandMonthFetchPageList();
			} else {
				ElMessage.error(res.message);
			}
		});
	});
};
const clickZhbzfVisibleConfirm = () => {
	const params = {
		applyProcessId: zhbzfData.value.applyProcessId,
	};
	demandMonthCancelByApplyProcessId(params).then((res) => {
		ElMessage.success('撤回并作废成功');
		zhbzfVisible.value = false;
		zhbzfData.value.applyNum = 0;
		zhbzfData.value.demandNum = 0;
		zhbzfData.value.applyProcessId = null;
		getDemandMonthFetchPageList();
	});
};
const clickAddEStandInnerVisible = () => {
	if (!regionId.value) {
		ElMessage.warning('请选择战区');
		return;
	}

	selectedRows.value = [];
	getDemandMonthFetchVirtuallyPageList();
	getDemandMonthGetUserDepartmentList();
	addEStandInnerVisible.value = true;
};

const getDemandMonthFetchPageList = async () => {
	loading.value = true;
	const data = await demandMonthFetchPageList(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

const clickSearch = () => {
	listQuery.value.pageNum = 1;
	if (orgId.value.length > 0) {
		listQuery.value.deptId = orgId.value[orgId.value.length - 1];
	} else {
		listQuery.value.deptId = deptId;
	}
	getDemandMonthFetchPageList();
	drawerShow.value = false;
};
const isEditRowSave = () => {
	ElMessageBox.confirm('是否放弃当前正在编辑的需求数量?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			editRowIndex.value = -1;
			editStatus.value = false;
			listQuery.value.pageNum = 1;
			getDemandMonthFetchPageList();
		})
		.catch(() => {});
};
const clickResetButton = () => {
	listQuery.value = {
		pageNum: 1,
		pageSize: 20,
		serialNumber: null,
		yearList: [dayjs().format('YYYY')],
		monthList: [dayjs().month() + 1],
		brandList: [],
		specificationList: [],
		statusList: [10, 30, 40],
		virtuallyCode: null,
		warehouseCode: null,
		warehouseType: null,
		warehouseBelongTo: [],
		isPurchase: null,
		yearNumber: null,
		applyProcessId: null,
		deptId: deptId,
	};
	clickSearch();
};
const tableHeaderClassName = ({ row, rowIndex, column }) => {};
const loadingSelect = ref(false);

onBeforeMount(() => {
	if (route.query.id) {
		const editdata = JSON.parse(history.state.id);
		listQuery.value.yearNumber = editdata.serialNumber;
	}

	// orders.value.id = route.query.id;
});
onMounted(() => {
	getCurrentUserRegions();
	getDemandMonthGetDetailYearList();
	getBelongToDics();
	getConfigControllerGetDeptTree();
	getPageYearList();
	getConfigControllerAmsConfigBrand();
	getConfigControllerAmsConfigSpecification();
	getDemandMonthFetchPageList();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	getDemandMonthFetchPageList();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	getDemandMonthFetchPageList();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	getDemandMonthFetchPageList();
};

const clickExport = () => {
	if (total.value > 10000) {
		ElMessageBox.confirm('最大导出数据量为10000条，请筛选后重试', '提示', {
			confirmButtonText: '是',
			cancelButtonText: '否',
			type: 'warning',
		})
			.then(() => {})
			.catch(() => {});
	} else {
		showExport.value = true;
	}
};

const exportModalName = () => {
	let name = '';
	name += 'AMS月度需求计划.xls';
	return name;
};
const selectRow = ref();
const shenpiDialogVisible = ref(false);
const shenpiDialogVisibleName = ref('');
const shenpiliuchengList = ref<any>([]);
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
const clickLookApprovalDetails = async (val: any, name: any) => {
	selectRow.value = val;
	shenpiDialogVisible.value = true;
	shenpiDialogVisibleName.value = name + '-审批详情';
	const params = {
		processId: name == '需求审批记录' ? val.applyProcessId : val.cancelProcessId,
	};
	const data = await shenpilishi(params);
	if (data.data) {
		shenpiliuchengList.value = data.data;
	} else {
		shenpiliuchengList.value = [];
	}
};
</script>
<style lang="scss" scoped>
.timeline-item-succeed {
	:deep(.el-timeline-item__tail) {
		// background: #438e94;
		border-left: 2px solid rgba(190, 10, 10, 1) !important;
	}
	.img {
		width: 100%;
		border-radius: 50%;
		border: 2px solid rgba(190, 10, 10, 1);
	}
}
.timeline-item {
	:deep(.el-timeline-item__tail) {
		// background: #438e94;
		border-left: 2px solid #e8e8e8 !important;
	}
	.img {
		width: 100%;
		border-radius: 50%;
		border: none;
	}
}
:deep(.el-dialog__header.show-close) {
	border-bottom: 1px solid #dcdfe6;
}
:deep .el-tabs__item {
	font-size: 22px !important;
	font-weight: bold;
}
:deep(.el-timeline-item__dot) {
	position: absolute;
	left: -15px;
	height: 40px;
	width: 40px;
}
:deep(.el-timeline-item__dot .icon) {
	position: absolute;
	height: 15px;
	width: 15px;
	left: 26px;
	top: 28px;
}
.el-link-style {
	cursor: pointer;
	color: #0091ff !important;
	text-align: left !important;
	font-size: 18px;
}
:deep .el-timeline-item__wrapper {
	padding-left: 40px !important;
}
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
.justify-content-space-between {
	display: flex;
	justify-content: space-between;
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
.dialog-add {
	.content-box {
		> div {
			margin: 10px;
			font-size: 16px;
			font-weight: 600;
			color: #333333;
			line-height: 22px;
			.fuTishi {
				color: #838383;
				margin-top: 10px;
				font-weight: 400;
			}
		}
		.select-width {
			width: 150px;
		}
		.input-w {
			width: 180px;
		}
		.table-card-box {
			height: 50vh;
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
			}
		}

		> .row-box {
			display: flex;
			.input-w {
				width: 200px !important;
				padding: 0 10px 0 0;
			}
		}
	}
}
.dialog-add-nei {
	.content-box {
		> .row-box {
			display: flex;
			.input-w {
				width: 200px !important;
				padding: 0 10px 0 0;
			}
		}
	}
}
:deep .dialog-add .el-dialog__footer {
	text-align: center;
}

.dialog-chbzf {
	.dialog-chbzf-cen {
		div {
			margin: 10px 0;
			font-size: 16px;
			font-weight: bold;
			color: #333333;
			line-height: 25px;
		}
	}
}
</style>
<style>
.el-dialog__header.show-close {
	border-bottom: 1px solid #dcdfe6;
}
.dialog-add-nei .el-dialog__footer {
	text-align: center !important;
}
.dialog-add .el-dialog__header,
.dialog-add-nei .el-dialog__header,
.dialog-chbzf .el-dialog__header {
	font-weight: bold;
}
.dialog-chbzf .el-dialog__footer {
	text-align: center;
}
.table-header-dongxiao-class-rowIndex1 {
	background: #f9f9f9 !important;
}
.table-header-dongxiao-class-name0 {
	background: #eaf6ff !important;
}
.table-header-dongxiao-class-name1 {
	background: #eaf6ff !important;
}
.table-header-dongxiao-class-name2 {
	background: #f7dddd !important;
}
.table-header-dongxiao-class-name3 {
	background: #fcecd6 !important;
}
.table-header-dongxiao-class-name4 {
	background: #e9f2f5 !important;
}
.table-header-dongxiao-class-name5 {
	background: #e2efda !important;
}
.table-header-dongxiao-class-name6 {
	background: #eaeaea !important;
}
.table-header-dongxiao-class-name7 {
	background: #f7fffe !important;
}
.success-row {
	background: #fff7f7 !important;
}
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
</style>
