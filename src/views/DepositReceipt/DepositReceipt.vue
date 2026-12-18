<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="title">押金收据</div>
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="ml-5px" @click="clickExport()">导出</el-button>
				<el-button
					type="primary"
					v-if="userInfo.roleIds.includes(1) || userInfo.roleIds.includes(14) || userInfo.roleIds.includes(17)"
					@click="
						importData.openImport();
						importTable = [];
						importShowTable = [];
						haveFile = false;
					"
					>导入</el-button
				>
			</div>
		</div>
		<PageMain>
			<!-- <el-row>
				<el-col :span="18">
					<el-input style="max-width: 400px" class="input-with-select" v-model="listQuery.keyStr" clearable>
						<template #prepend>
							<el-select placeholder="搜索类型" v-model="listQuery.type" class="prepend-select">
								<el-option label="押金收据号" :value="0" />
								<el-option label="设备条码" :value="1" />
								<el-option label="合同编号" :value="2" />
								<el-option label="客户编码" :value="3" />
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
			</el-row> -->
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<!-- <el-form-item v-if="organization1Show" label="选择营销中心">
							<el-select v-model="organization1" clearable placeholder="选择营销中心" @change="organization1Change">
								<el-option v-for="item in organization1Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization2Show" label="选择战区">
							<el-select v-model="organization2" clearable placeholder="选择战区" @change="organization2Change">
								<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization3Show" label="选择大区">
							<el-select v-model="organization3" clearable placeholder="选择大区" @change="organization3Change">
								<el-option v-for="item in organization3Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization4Show" label="选择营业部">
							<el-select v-model="organization4" clearable placeholder="选择营业部" @change="organization4Change">
								<el-option v-for="item in organization4Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item v-if="organization5Show" label="选择营业所">
							<el-select v-model="organization5" clearable placeholder="选择营业所" @change="organization5Change">
								<el-option v-for="item in organization5Options" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item> -->
						<el-form-item label="组织">
							<el-cascader
								:options="options"
								:props="props"
								:show-all-levels="false"
								v-model="orgId"
								filterable
								clearable
								ref="orgIdCascaderRef"
								@change="cascaderHandleChange"
								placeholder="请选择组织"
							/>
						</el-form-item>
						<el-form-item label="单据状态">
							<el-select v-model="listQuery.documentStatus" class="w100" clearable placeholder="单据状态">
								<el-option v-for="item in documentStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="结算中心">
							<el-select v-model="listQuery.costCenterId" class="w100" clearable placeholder="结算中心">
								<el-option v-for="item in costCenterIdOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item label="退押方式">
							<el-select v-model="listQuery.refundWay" class="w100" clearable placeholder="退押方式">
								<el-option label="原路退还" :value="1" />
								<el-option label="银行卡退还" :value="2" />
							</el-select>
						</el-form-item>
						<el-form-item label="设备条码">
							<el-input v-model="listQuery.assetCode" :suffix-icon="Search" class="w100" placeholder="设备条码" />
						</el-form-item>
						<el-form-item label="资产号">
							<el-input v-model="listQuery.assetCodeNc" :suffix-icon="Search" class="w100" placeholder="资产号" />
						</el-form-item>
						<el-form-item label="客户编号">
							<el-input v-model="listQuery.customerCode" :suffix-icon="Search" class="w100" placeholder="客户编号" />
						</el-form-item>
						<el-form-item label="客户名称">
							<el-input v-model="listQuery.shopName" :suffix-icon="Search" class="w100" placeholder="客户名称" />
						</el-form-item>
						<el-form-item label="收押申请单号">
							<el-input v-model="listQuery.serialNumber" :suffix-icon="Search" class="w100" placeholder="收押申请单号" />
						</el-form-item>
						<el-form-item label="退押申请单号">
							<el-input v-model="listQuery.returnSerialNumber" :suffix-icon="Search" class="w100" placeholder="退押申请单号" />
						</el-form-item>
						<el-form-item label="押金收据">
							<el-input v-model="listQuery.receiptNumber" :suffix-icon="Search" class="w100" placeholder="押金收据" />
						</el-form-item>
						<el-form-item label="合同编号">
							<el-input v-model="listQuery.contractNo" :suffix-icon="Search" class="w100" placeholder="合同编号" />
						</el-form-item>
						<el-form-item label="收押日期">
							<el-date-picker
								v-model="shouyaTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
						</el-form-item>
						<el-form-item label="退押日期">
							<el-date-picker
								v-model="tuiyaTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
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
				style="width: 100%; overflow-x: auto; text-align: center"
				v-loading="loading"
				max-height="75vh"
			>
				<el-table-column show-overflow-tooltip fixed label="序号">
					<template #default="{ $index }">
						{{ (listQuery.pageNum - 1) * listQuery.pageSize + $index + 1 }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="receiptNumber" width="280" label="押金收据" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="documentStatusName" width="120" label="单据状态" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.documentStatusName == undefined" style="width: 20%; margin-left: 40%" />
						<span v-if="scope.row.documentStatusName == '待退押'" class="blue-link" @click="handleClickDocumentStatusName(scope.row)">{{
							scope.row.documentStatusName
						}}</span>
						<span v-else>{{ scope.row.documentStatusName }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="refundWay" width="160" label="退押方式" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="assetCode" width="180" label="设备条码" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="customerCode" width="130" label="客户编码" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="customerName" width="130" label="客户名称" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="depositTypeName" width="120" label="押金类型" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="depositAmount" width="110" label="押金金额" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="serialNumber" width="240" label="收押申请单号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="paymentProvider" width="140" label="支付服务商" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="targetSys" width="130" label="支付方式" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="buyerUsername" width="130" label="支付账号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="contractNo" width="230" label="合同编号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="signUserName" width="160" label="签约人姓名" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="signIdentNo" width="220" label="签约人身份证" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="detainTime" width="220" label="收押日期" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="returnSerialNumber" width="240" label="退押申请单号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="returnDepositTime" width="220" label="退押日期" align="center"></el-table-column>

				<el-table-column show-overflow-tooltip prop="returnDeposit" width="140" label="退押金额" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="returnDepositFine" width="140" label="罚款金额" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="creditCardNo" width="160" label="退押银行卡号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="bank" width="160" label="银行卡开户行" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="name" width="160" label="持卡人姓名" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="idCardNo" width="160" label="持卡人身份证号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="refundSignFlag" width="160" label="退押签约" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="refundSignFileUrl" width="160" label="退押签约文件" align="center">
					<template #default="{ row }">
						<div v-if="row.refundSignFileUrl" class="link" @click="clickLookFileList(row.refundSignFileUrl)">查看</div>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip  prop="approveStatus" width="160" label="重新退押审批流" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.approveStatus !== 0" style="width: 20%; margin-left: 40%" />
						<span v-if="scope.row.approveStatus === 0" class="blue-link" @click="clickChongXinTuiYaShenpiLiu(scope.row)">{{
							'查看'
						}}</span>
					
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="regionName" width="150" label="战区" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="partitionName" width="150" label="大区" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="departmentName" width="150" label="营业部" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="officeName" width="150" label="营业所" align="center"></el-table-column>

				<el-table-column show-overflow-tooltip prop="costCenterName" width="250" label="结算中心" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="assetCodeNc" width="200" label="NC资产号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="businessAgentName" width="150" label="业代" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip prop="merOrderId" width="320" label="银联商户订单号" align="center"></el-table-column>
				<el-table-column show-overflow-tooltip fixed="right" prop="" label="操作" min-width="180" align="center">
					<template #default="scope">
						<el-button v-if="scope.row.documentStatusName == '待退押' && (userInfo.roleIds.includes(13) || userInfo.roleIds.includes(1))" type="primary" plain size="small" @click="clickEdit(scope.row)">修改</el-button>
					</template>
				</el-table-column>

				<!--				<el-table-column show-overflow-tooltip prop="NCSKD" width="140" label="NC收款单" align="center"></el-table-column>-->
				<!--				<el-table-column show-overflow-tooltip prop="NCSKDRQ" width="220" label="NC收款单日期" align="center"></el-table-column>-->
				<!--				<el-table-column show-overflow-tooltip prop="NCYSZZKD" width="220" label="NC应收转暂扣单" align="center"></el-table-column>-->
				<!--				<el-table-column show-overflow-tooltip prop="NCYSZZKDRQ" width="220" label="NC应收转暂扣单日期" align="center"></el-table-column>-->
				<!--				<el-table-column show-overflow-tooltip prop="NCZKZYSD" width="220" label="NC暂扣转应收单" align="center"></el-table-column>-->
				<!--				<el-table-column show-overflow-tooltip prop="NCSKDTK" width="220" label="NC收款单-退款" align="center"></el-table-column>-->
				<!--				<el-table-column show-overflow-tooltip prop="NCSKDTKRQ" width="220" label="NC收款单-退款日期" align="center"></el-table-column>-->
				<!--				<el-table-column show-overflow-tooltip prop="NCYSDFK" width="220" label="NC应收单-罚款" align="center"></el-table-column>-->
				<!--				<el-table-column show-overflow-tooltip prop="NCYSDFKRQ" width="220" label="NC应收单-罚款日期" align="center"></el-table-column>-->

				<!--				<el-table-column show-overflow-tooltip prop="refundAmount" width="160" label="退押金额" align="center"></el-table-column>-->
				<!--				<el-table-column show-overflow-tooltip prop="fineAmount" width="160" label="罚款金额" align="center"></el-table-column>-->

				<!-- <el-table-column show-overflow-tooltip prop="paymentResult" width="140" label="收押支付结果" align="center"></el-table-column> -->
			</el-table>
			<div class="fenye">
				<div class="pagination-container">
					<el-pagination
						:current-page="listQuery.currentPage"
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
			</div>
		</PageMain>

		<ExportModal
			v-if="showExport"
			:name="exportName"
			:query="listQuery"
			:exportFuc="depositReceiptListExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
		<el-dialog v-model="tuiYaJiLuVisible" width="800" :title="tuiYaJiLuTitle" draggable append-to-body class="dialog-tuiYaJiLu">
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
		<ImportData
			ref="importData"
			title="押金收据"
			:fetch-download-url="downloadDepositTemplate"
			api="/deposit-receipt-details/import/check"
			upload-desc="只能根据押金收据号匹配数据，只能导入押金状态为待退押的数据"
			@success="uploadSuccess"
			@close="
				importTable = [];
				importShowTable = [];
			"
		>
			<template #table>
				<el-table
					v-if="importShowTable.length > 0"
					:data="importShowTable"
					class="mt20"
					style="width: 100%"
					:header-cell-style="{ backgroundColor: '#FAFAFA', fontSize: '14px', fontWeight: 'bold', color: '#2B2B2B' }"
				>
					<el-table-column label="押金收据" prop="receiptNumber" show-overflow-tooltip></el-table-column>
					<el-table-column label="退押银行卡号" prop="creditCardNo" show-overflow-tooltip></el-table-column>
					<el-table-column label="银行卡开户行" prop="bank" show-overflow-tooltip></el-table-column>
					<el-table-column label="持卡人姓名" prop="name" show-overflow-tooltip></el-table-column>
					<el-table-column label="退押时间" prop="refundTime" show-overflow-tooltip></el-table-column>
					<el-table-column label="校验结果" prop="errorMsg" min-width="140" fixed="right" show-overflow-tooltip>
						<template #default="{ row }">
							<span class="red">{{ row.errorMsg }}</span>
						</template>
					</el-table-column>
				</el-table>
			</template>
			<template #foot>
				<div class="fs mt-40px">
					<el-button @click="importData.closeImport()">取消</el-button>
					<el-button type="primary" @click="confrimImport">导入</el-button>
				</div>
			</template>
		</ImportData>
		<el-dialog v-model="messageShow" title="提示" width="25%" destroy-on-close draggable append-to-body>
			<div v-for="(item, index) in msg.split('\n')" :key="item" :class="index != 0 ? 'red mt-10px' : 'mt-10px'">
				{{ item }}
			</div>
		</el-dialog>
		<el-dialog v-model="tuiYaEditVisible" width="800" :close-on-click-modal="false" :title="'退押信息修改'" draggable append-to-body center class="dialog-tuiYaEdit"  :before-close="tuiYaEditHandleClose">
			<div class="dialog-box-new">
				<div class="card-box">
					<div class="name">1.申请信息</div>
					<el-row :gutter="20">
						<el-col :span="12">押金收据单号：{{ depositInfoData?.receiptNumber || '--' }}</el-col>
						<el-col :span="12">退押方式：{{ depositInfoData?.refundWay || '--' }}</el-col>
					</el-row>
					<el-row :gutter="20">
						<el-col :span="12">门店编号：{{ depositInfoData?.customerCode || '--' }}</el-col>
						<el-col :span="12">门店名称：{{ depositInfoData?.customerName || '--'}}</el-col>
					</el-row>
					<el-row :gutter="20">
						<el-col :span="12">设备编号：{{ depositInfoData?.assetCode || '--' }}</el-col>
						<el-col :span="12">押金金额：{{ depositInfoData?.depositAmount ? depositInfoData?.depositAmount + '元' : '--' }}</el-col>
					</el-row>
					<el-row :gutter="20">
						<el-col :span="12">签约人姓名：{{ depositInfoData?.signUserName || '--' }}</el-col>
						<el-col :span="12">签约人身份证号：{{ depositInfoData?.signIdentNo || '--' }}</el-col>
					</el-row>
					<el-row :gutter="20">
						<el-col :span="12">收押日期：{{ depositInfoData?.detainTime }}</el-col>
						<el-col :span="12"
							>组织：{{ depositInfoData?.officeName ? depositInfoData?.officeName + '-' : ''
							}}{{ depositInfoData?.departmentName ? depositInfoData?.departmentName + '-' : ''
							}}{{ depositInfoData?.partitionName ? depositInfoData?.partitionName + '-' : ''
							}}{{ depositInfoData?.regionName ? depositInfoData?.regionName : '--' }}</el-col
						>
					</el-row>
					
				</div>
				<div class="card-box">
					<div class="name">2.退押银行信息</div>
					<el-form :model="eidtForm" label-width="auto" style="max-width: 600px">
						<el-form-item label="退押银行卡号:">
							<el-input v-model="eidtForm.creditCardNo" maxlength="50" />
						</el-form-item>
						<el-form-item label="银行:">
							<el-select
								v-model="eidtForm.bankCompany"
								placeholder="请选择"
								:remote-method="bankCompanyRemoteMethod"
								:loading="deptLoading"
								filterable
								remote
								remote-show-suffix
								@end-reached="bankCompanyEndReached"
							>
								<el-option v-for="item in bankCompanyOptions" :key="item.bankName" :label="item.bankName" :value="item.bankName" />
							</el-select>
						</el-form-item>
						<el-form-item label="银行卡开户行:">
							<el-select
								v-model="eidtForm.bank"
								placeholder="请选择"
								:remote-method="bankRemoteMethod"
								:loading="deptLoading"
								filterable
								remote
								remote-show-suffix
								@end-reached="bankEndReached"
							>
								<el-option v-for="item in bankOptions" :key="item.subBankName" :label="item.subBankName" :value="item.subBankName" />
							</el-select>
						</el-form-item>
						<el-form-item label="持卡人姓名:">
							<el-input v-model="eidtForm.name" maxlength="50" />
						</el-form-item>
						<el-form-item label="持卡人身份证号:">
							<el-input v-model="eidtForm.idCardNo" maxlength="50" />
						</el-form-item>
						<el-form-item label="退押签约文件:">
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
								v-model:file-list="fileList"
								:on-success="handleSuccess"
								:before-upload="beforeUpload"
								:on-remove="handleRemove"
								accept=".pdf,.jpg,.jpeg,.png"
							>
								<template #trigger>
									<el-button default="trigger" size="small" type="primary" plain>上传文件</el-button>
								</template>
							</el-upload>
							<div>请上传门店/经销商/营业干部签署的告知函，点击下载模版。</div>
							<div>
								《<span class="link" @click="clickExportDocument(1)">门店签署下载模版</span>》 《<span class="link" @click="clickExportDocument(2)"
									>经销商签署下载模版</span
								>》 《<span class="link" @click="clickExportDocument(3)">营业干部签署下载模版</span>》
							</div>
						</el-form-item>
					</el-form>
				</div>
				<div class="card-box">
					<div class="name">3.退押失败原因</div>
					<el-table 
						:data="depositInfoData?.returnDepositReasonVos" 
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
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="tuiYaEditHandleClose()">取消</el-button>
					<el-button type="primary" plain @click="clickSubmitButton()">提交</el-button>
					<el-button  v-if="depositInfoData?.showRefundRetry" type="primary" @click="clickRetryAfterDepositButton()">退押重试</el-button>
				</div>
			</template>
		</el-dialog>
		<el-dialog v-model="shenPiLiuVisible" width="800" :title="'重新退押审批流'" draggable append-to-body center class="dialog-tuiYaEdit">
			<div class="dialog-box-new">
				<div class="card-box">
					<div class="name">1.申请信息</div>
					<el-row :gutter="20">
						<el-col :span="12">押金收据单号：{{ restartApproveInfoData?.detail.receiptNumber }}</el-col>
						<el-col :span="12">退押方式：{{ restartApproveInfoData?.detail.refundWay }}</el-col>
					</el-row>
					<el-row :gutter="20">
						<el-col :span="12">门店编号：{{ restartApproveInfoData?.detail.customerCode }}</el-col>
						<el-col :span="12">门店名称：{{ restartApproveInfoData?.detail.customerName }}</el-col>
					</el-row>
					<el-row :gutter="20">
						<el-col :span="12">设备编号：{{ restartApproveInfoData?.detail.assetCode }}</el-col>
						<el-col :span="12">押金金额：{{ restartApproveInfoData?.detail.depositAmount ? restartApproveInfoData?.detail.depositAmount + '元' : '--' }}</el-col>
					</el-row>
					<el-row :gutter="20">
						<el-col :span="12">签约人姓名：{{ restartApproveInfoData?.detail.signUserName }}</el-col>
						<el-col :span="12">签约人身份证号：{{ restartApproveInfoData?.detail.signIdentNo }}</el-col>
					</el-row>
					<el-row :gutter="20">
						<el-col :span="12">收押日期：{{ restartApproveInfoData?.detail.detainTime }}</el-col>
						<el-col :span="12"
							>组织：{{ restartApproveInfoData?.detail.officeName ? restartApproveInfoData?.detail.officeName + '-' : ''
							}}{{ restartApproveInfoData?.detail.departmentName ? restartApproveInfoData?.detail.departmentName + '-' : ''
							}}{{ restartApproveInfoData?.detail.partitionName ? restartApproveInfoData?.detail.partitionName + '-' : ''
							}}{{ restartApproveInfoData?.detail.regionName ? restartApproveInfoData?.detail.regionName : '' }}</el-col
						>
					</el-row>
				</div>
				<div class="card-box">
					<div class="name">2.退押银行信息</div>
					<el-form :model="eidtForm" label-width="auto" style="max-width: 600px">
						<el-form-item label="退押银行卡号:">
							<el-input v-model="restartApproveInfoData.detail.creditCardNo" maxlength="50" readonly/>
						</el-form-item>
						<el-form-item label="银行:">
							<el-input v-model="restartApproveInfoData.detail.bankCompany" maxlength="50" readonly/>
						</el-form-item>
						<el-form-item label="银行卡开户行:">
							<el-input v-model="restartApproveInfoData.detail.bank" maxlength="50" readonly/>
						</el-form-item>
						<el-form-item label="持卡人姓名:">
							<el-input v-model="restartApproveInfoData.detail.name" maxlength="50" readonly/>
						</el-form-item>
						<el-form-item label="持卡人身份证号:">
							<el-input v-model="restartApproveInfoData.detail.idCardNo" maxlength="50" readonly/>
						</el-form-item>
						<el-form-item label="退押签约文件:">
							<el-button default="trigger" size="small" type="primary" plain @click="clickLookButton()">查看</el-button>
						</el-form-item>
					</el-form>
				</div>
				<div class="card-box">
					<div class="name">3.审批流</div>
					<el-steps :active="currentActive" align-center>
						<el-step class="tep-sbox" :title="item.status" v-for="(item, index) in restartApproveInfoData.approveHistories" :key="index" :icon="SuccessFilled">
							<template v-slot:description>
								<div>
									{{ item.approveUserName }}
								</div>
								<div v-if="item.time">
									<!--  -->
									{{ item.time }} <span v-if="item.step !== 1">{{ '(用时: ' + getTime(item.duration) + ')' }}</span>
								</div>
								<div v-if="item.remark" class="desc-remark">审批意见：{{ item.remark }}</div>
							</template>
						</el-step>
					</el-steps>
				</div>
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="shenPiLiuVisible = false">取消</el-button>
				</div>
			</template>
			<el-dialog
				v-model="fileInnerVisible"
				width="700"
				title="退押签约文件"
				append-to-body
				>
				<div>
					<div v-for="(item,index) of lookFileList" :key="index" class="look-row">
						<div class="left">{{ item }}</div>
						<el-button class="right" default="trigger" size="small" type="primary" plain @click="clickLookFile(item)">查看</el-button>
					</div>
				</div>
			</el-dialog>
		</el-dialog>
		<el-dialog
			v-model="fileInnerVisibleW"
			width="700"
			title="退押签约文件"
			>
			<div>
				<div v-for="(item,index) of lookFileList" :key="index" class="look-row">
					<div class="left">{{ item }}</div>
					<el-button class="right" default="trigger" size="small" type="primary" plain @click="clickLookFile(item)">查看</el-button>
				</div>
			</div>
		</el-dialog>
		<el-image-viewer @close="() => { showViewer = false }" v-if="showViewer" :url-list="previewList" />
	</div>
</template>

<script setup lang="ts" name="押金收据">
import {
	configControllerGetDeptTree,
	configControllerQueryBankInfoList,
	downloadCommitmentLetter,
	downloadNotificationLetter,
	downloadCommitmentLetterStaff,
} from '../../api/common';
import { useRouter, useRoute } from 'vue-router';
const route = useRoute();
import {
	depositReceiptList,
	depositReceiptListExport,
	depositManagementCostCenterList,
	depositReceiptDetailsRefundReason,
	getInvoiceList,
	invoiceExport,
} from '/@/api/cgsq';
import { Search, SuccessFilled } from '@element-plus/icons-vue';
import { UploadProps, CascaderProps, ElMessage } from 'element-plus';
import { configControllerGetSubdivision } from '../../api/assetList';
import { Local } from '../../utils/storage';
import { depositSave, downloadDepositTemplate, returnDepositInfo,restartApproveSubmit, refundRetry, restartApproveInfo  } from '/@/api/deposit';
import utils from '/@/utils/index';
const currentActive = ref(0)
const showViewer = ref(false)
const previewList = ref([])
const drawerShow = ref(false);
const tuiYaEditVisible = ref(false);
const shenPiLiuVisible = ref(false);
const fileInnerVisible = ref(false)
const fileInnerVisibleW = ref(false)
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

const bankCompanyOptions = ref<any>([]);
const bankOptions = ref<any>([]);
const deptLoading = ref(false);
const header = { 'Access-Token': `${Local.get('token')}` };
const fileType = ref<string | number>('');
const fileList = ref<any>([]);
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/config-controller/upload-attachment'
		: import.meta.env.VITE_API_URL + 'config-controller/upload-attachment';
const yuanyintTableData = ref([]);
const depositInfoData = ref<any>();
const restartApproveInfoData = ref<any>();
const documentStatusOptions = ref([
	{
		value: 0,
		label: '待收押',
	},
	{
		value: 1,
		label: '已收押',
	},
	{
		value: 2,
		label: '已退押',
	},
	{
		value: 3,
		label: '待退押',
	},
	{
		value: 4,
		label: '已退押(手工)',
	},
	{
		value: 5,
		label: '重新退押审批中',
	},
]);
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};
const costCenterIdOptions = ref<options[]>([]);
const options = ref([]);
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos',
};
const orgId = ref<Array<number>>([]);
const orgIdCascaderRef = ref();
const badges = computed(() => {
	let count = 0;
	if (organization1Show.value && organization1.value) count++;
	if (organization2Show.value && organization2.value) count++;
	if (organization3Show.value && organization3.value) count++;
	if (organization4Show.value && organization4.value) count++;
	if (organization5Show.value && organization5.value) count++;
	if (listQuery.value.documentStatus || listQuery.value.documentStatus === 0) count++;
	if (listQuery.value.assetCode) count++;
	if (listQuery.value.costCenterId) count++;
	if (listQuery.value.assetCodeNc) count++;
	if (listQuery.value.customerCode) count++;
	if (listQuery.value.shopName) count++;
	if (listQuery.value.serialNumber) count++;
	if (listQuery.value.returnSerialNumber) count++;
	if (listQuery.value.receiptNumber) count++;
	if (listQuery.value.contractNo) count++;
	if (tuiyaTime.value) count++;
	if (shouyaTime.value) count++;
	if (orgId.value.length > 0) count++;
	return count ? count : '';
});
interface options {
	value: number | string | null;
	label: number | string | null;
	level: number | string | null;
}
const tuiyaTime = ref(null); // 退押时间
const shouyaTime = ref(null); // 收押时间
const userInfo = Local.get('userInfo');
let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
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
const tableData = ref([]);
const tuiYaJiLuVisible = ref(false);
const tuiYaJiLuTableData = ref([]);
const tuiYaJiLuTitle = ref('');
const inp = ref<string>('');
const query = ref({
	deptId: deptId,
	level: deptLevel,
	assetCode: '',
	costCenterId: '',
	assetCodeNc: '',
	documentStatus: '',
	customerCode: '',
	shopName: '',
	serialNumber: '',
	returnSerialNumber: '',
	receiptNumber: '',
	contractNo: '',
});
const listQuery = ref<any>({
	pageSize: 20,
	pageNum: 1,
	deptId: deptId,
	level: deptLevel,
	assetCode: '',
	costCenterId: null,
	assetCodeNc: '',
	documentStatus: '',
	customerCode: '',
	shopName: '',
	serialNumber: '',
	returnSerialNumber: '',
	receiptNumber: '',
	contractNo: '',
	start: '',
	end: '',
	returnStart: '',
	returnEnd: '',
	refundWay: null,
});
const exportName = ref<any>('');
const loading = ref(false);
const total = ref<number>(0);
const showExport = ref<boolean>(false);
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
		// organization2Show.value = false
		// organization3Show.value = false
		// organization4Show.value = false
		// organization5Show.value = false
	}
};
const getConfigControllerGetDeptTree = () => {
	let params = {
		deptName: '',
	};
	configControllerGetDeptTree(params).then((res) => {
		options.value = res.data;
	});
};
const cascaderHandleChange = (val: any) => {
	if (!val) {
		orgId.value = [];
	}
	let obj = orgIdCascaderRef.value.getCheckedNodes()[0];
	if (obj) {
		listQuery.value.deptId = obj.data.id;
		listQuery.value.level = obj.data.level;
	} else {
		listQuery.value.deptId = deptId;
		listQuery.value.level = deptLevel;
	}
};
const handleClickDocumentStatusName = (row: any) => {
	const params = {
		merOrderId: row.merOrderId,
	};
	depositReceiptDetailsRefundReason(params).then((res) => {
		tuiYaJiLuVisible.value = true;
		tuiYaJiLuTableData.value = res.data;
		tuiYaJiLuTitle.value = '退押记录 — ' + row.receiptNumber;
	});
};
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
const clickZhbzfVisibleConfirm = () => {
	tuiYaJiLuVisible.value = false;
	tuiYaJiLuTableData.value = [];
	tuiYaJiLuTitle.value = '';
};
const getDepositManagementCostCenterList = async () => {
	const data = await depositManagementCostCenterList();
	costCenterIdOptions.value = data.data.map((item: any) => {
		return {
			label: item.costCenterName,
			value: item.id,
		};
	});
};
const selectApi = async () => {
	loading.value = true;
	const { data } = await depositReceiptList(listQuery.value);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
	drawerShow.value = false;
};
const selectBtn = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.start = shouyaTime.value ? shouyaTime.value[0] : '';
	listQuery.value.end = shouyaTime.value ? shouyaTime.value[1] : '';
	listQuery.value.returnStart = tuiyaTime.value ? tuiyaTime.value[0] : '';
	listQuery.value.returnEnd = tuiyaTime.value ? tuiyaTime.value[1] : '';
	selectApi();
};
const reset = () => {
	if (deptLevel === 1 || deptLevel === 2) {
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
	listQuery.value = {
		pageSize: 20,
		pageNum: 1,
		deptId: userInfo.deptId,
		level: deptLevel,
		assetCode: '',
		costCenterId: '',
		assetCodeNc: '',
		documentStatus: '',
		customerCode: '',
		shopName: '',
		serialNumber: '',
		returnSerialNumber: '',
		receiptNumber: '',
		contractNo: '',
		start: '',
		end: '',
		returnStart: '',
		returnEnd: '',
		refundWay: null,
	};
	shouyaTime.value = null;
	tuiyaTime.value = null;
	selectApi();
};
const handleSizeChange = (x: number) => {
	listQuery.value.pageSize = x;
	selectApi();
};
const handleCurrentChange = (x: number) => {
	listQuery.value.pageNum = x;
	selectApi();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	selectApi();
};
const clickExport = () => {
	exportName.value = 'AMS押金收据.xls';
	showExport.value = true;
};
const router = useRouter();
onMounted(() => {
	getinfo();
	getDepositManagementCostCenterList();
	getConfigControllerGetDeptTree();
	// selectBtn();
});
watch(
	() => route,
	() => {
		if (route.query.costCenterId) {
			listQuery.value.costCenterId = Number(route.query.costCenterId);
			listQuery.value.documentStatus = Number(route.query.documentStatus);
			if (route.query.start) {
				shouyaTime.value = [route.query.start, route.query.end];
			} else {
				shouyaTime.value = null;
			}
			if (route.query.returnStart) {
				tuiyaTime.value = [route.query.returnStart, route.query.returnEnd];
			} else {
				tuiyaTime.value = null;
			}
			selectBtn();
		} else {
			// selectBtn();
		}
	},
	{
		immediate: true,
	}
);

const importData = ref(null);
const importTable = ref([]);
const importShowTable = ref([]);
const haveFile = ref(false);
const messageShow = ref(false);
const msg = ref('');
const uploadSuccess = (res: any) => {
	importTable.value = [];
	if (res) {
		importTable.value = res;
		importShowTable.value = res.filter((i) => i.errorMsg);
		haveFile.value = true;
	} else {
		haveFile.value = false;
	}
};
const confrimImport = () => {
	if (!haveFile.value) {
		ElMessage.warning('请先上传文件后再提交');
		return;
	}
	depositSave(importTable.value)
		.then((res) => {
			if (res.success) {
				ElMessage.success('保存成功');
				selectBtn();
				importData.value.closeImport();
			}
		})
		.catch((res) => {
			msg.value = res.message;
			messageShow.value = true;
		});
};

const handlePreviewReceipt = (uploadFile: any) => window.open(uploadFile.response ? uploadFile.response.data : uploadFile.data);
const handleExceed: UploadProps['onExceed'] = async (files) => {
	console.log('ccccccccccccccc', files)
	if (!files[0].type.includes('image') && !files[0].type.includes('pdf')) {
		ElMessage.error('请上传图片或PDF!');
		return;
	}
	// uploadRef.value!.clearFiles();
	// fileType.value = '';
	// fileList.value = [];
	// const formData = new FormData();
	// formData.append('file', files[0]);
	// if (files[0].type.includes('pdf')) {
	// 	formData.append('type', 0);
	// } else if (files[0].type.includes('image')) {
	// 	formData.append('type', 1);
	// }
	// const { data } = await uploadDepositAttachments(formData);
	// fileList.value.push({
	// 	response: { data },
	// 	raw: files[0],
	// 	percentage: 100,
	// 	status: 'success',
	// 	name: files[0].name,
	// });
};
const handleError = () => {
	ElMessage.error('请求失败');
};
const handleSuccess = (response: any, file: any, receiptFileList: any) => {
	// eidtForm.value.fileUrls = [];
	console.log('response.data', response.data)
	if (response.data) {
		if(eidtForm.value.fileUrls.length > 5) {
			ElMessage.warning('退押签约文件最多上传5个');
			return
		} else {
			eidtForm.value.fileUrls.push(response.data);
		}
		
	}
	console.log('eidtForm.value', eidtForm.value);
	if (!response.success) {
		// receiptFileList.value = [];
		ElMessage.error(response.message);
	} else {
		ElMessage.success(response.message);
	}
};
const beforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
	console.log('rawFile', rawFile)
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
const handleRemove = (file) => {
	const removeUrl = file.response?.data || file.url
	eidtForm.value.fileUrls = eidtForm.value.fileUrls.filter(url => url !== removeUrl)
}
const clickEdit = (row: any) => {
	tuiYaEditVisible.value = true;
	getreturnDepositInfo(row);
};
// 获取退押信息
const getreturnDepositInfo = (row: any) => {
	const params = {
		id: row.id,
	};
	returnDepositInfo(params).then((res: any) => {
		depositInfoData.value = res.data;
		eidtForm.value.creditCardNo = depositInfoData.value.creditCardNo
		eidtForm.value.bankCompany = depositInfoData.value.bankCompany
		eidtForm.value.bank = depositInfoData.value.bank

		eidtForm.value.name = depositInfoData.value.name
		eidtForm.value.idCardNo = depositInfoData.value.idCardNo
		if(depositInfoData.value.refundSignFileUrl) {
			eidtForm.value.fileUrls = depositInfoData.value.refundSignFileUrl ? depositInfoData.value.refundSignFileUrl.split(';') : []
			// 使用;分割url字符串，过滤空项
  			const urlArr = depositInfoData.value.refundSignFileUrl.split(';').filter(Boolean)
			fileList.value = urlArr.map((url:any) => {
				// 截取url最后的文件名
				// const name = url.substring(url.lastIndexOf('/') + 1)
				const realUrl = decodeURIComponent(url);
      			const fileName = realUrl.split('/').pop();
				return {
					name: fileName,
					data:url,
					uid: Date.now() + Math.random() // 避免uid重复，可选
				}
			})
		} else {
			eidtForm.value.fileUrls = []
			fileList.value = []
		}
	});
};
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
const bankRemoteMethod = async (query: any) => {
	bankObj.value.subBankName = query;
	bankOptions.value = [];
	bankObj.value.pageNum = 1;
	bankObj.value.total = 0;
	if (query) {
		if(!eidtForm.value.bankCompany) {
			ElMessage.warning('请先选择银行');
			return
		}
		deptLoading.value = true;
		try {
			const params = {
				bankName: eidtForm.value.bankCompany,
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
const bankEndReached = async () => {
	// 判断还有下一页、不在加载中才请求
	const hasMore = bankObj.value.pageNum * 50 < bankObj.value.total;
	if (!hasMore || deptLoading.value) return;

	bankObj.value.pageNum += 1;
	deptLoading.value = true;
	try {
		const params = {
			bankName: eidtForm.value.bankCompany,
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
const clickSubmitButton = () => {
	if(!eidtForm.value.bank) {
		ElMessage.warning('请选择银行卡开户行');
		return
	}
	if(!eidtForm.value.creditCardNo) {
		ElMessage.warning('请输入退押银行卡号');
		return
	}
	if(eidtForm.value.fileUrls.length > 5) {
		ElMessage.warning('退押签约文件最多上传5个');
		return
	}
	if(!eidtForm.value.idCardNo) {
		ElMessage.warning('请输入持卡人身份证号');
		return
	}
	if(!eidtForm.value.name) {
		ElMessage.warning('请输入持卡人姓名');
		return
	}
	if(eidtForm.value.fileUrls.length == 0) {
		ElMessage.warning('请上传退押签约文件');
		return
	}

	const params = {
		appName: eidtForm.value.appName,
		bank: eidtForm.value.bank,
		bankCompany: eidtForm.value.bankCompany,
		creditCardNo: eidtForm.value.creditCardNo,
		fileUrls: eidtForm.value.fileUrls,
		id: depositInfoData?.value.id,
		idCardNo: eidtForm.value.idCardNo,
		name: eidtForm.value.name
	}
	restartApproveSubmit(params).then(res => {
		if (res.success) {
			ElMessage.success('提交成功');
			selectBtn();
			tuiYaEditHandleClose()
		}
	})
}
// 退押重试
const clickRetryAfterDepositButton = () => {
	const params = {
		id: depositInfoData?.value.id,
	}
	refundRetry(params).then(res => {
		if (res.success) {
			ElMessage.success('退押重试成功');
			tuiYaEditVisible.value = false
			selectBtn();
			tuiYaEditHandleClose()
		}
	})
}
// 退押信息修改 关闭
const tuiYaEditHandleClose = () => {
	eidtForm.value.bankCompany = ''
	eidtForm.value.bank = ''
	eidtForm.value.creditCardNo  = ''
	eidtForm.value.fileUrls  = []
	fileList.value = []
	eidtForm.value.idCardNo = ''
	eidtForm.value.name = ''
	tuiYaEditVisible.value = false
}
// 重新退押审批流
const clickChongXinTuiYaShenpiLiu = (row:any) => {
	const params = {
		id: row.id
	}
	restartApproveInfo(params).then(res => {
		restartApproveInfoData.value = res.data;
		restartApproveInfoData.value.approveHistories = res.data.approveHistories.map((item, index) => {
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
		shenPiLiuVisible.value = true
	})
	
}
const lookFileList = ref([])
// 退押签约文件 查看
const clickLookButton = () => {
	fileInnerVisible.value = true
	lookFileList.value = restartApproveInfoData.value.detail.fileUrls.split(';')
	// let pdfList = []
	// let imageList = []
	// let fileUrls = []
	// fileUrls = restartApproveInfoData.value.detail.fileUrls.split(';')
	// pdfList = fileUrls.filter((url:any) => url.endsWith('.pdf'));
	// imageList = fileUrls.filter((url:any) => /\.(jpg|png|jpeg)$/i.test(url));
	
	// console.log('restartApproveInfoData.value.detail.fileUrls', restartApproveInfoData.value.detail.fileUrls.split(';'))
	
	// if(pdfList.length > 0) {
	// 	pdfList.forEach((element:any) => {
	// 		// window.open(element, '_blank')
	// 		setTimeout(() => {
	// 			window.open(element, '_blank')
	// 		}, 1000) // 间隔350ms，调大可以提高成功率
	// 	});
	// }
	// if(imageList.length > 0) {
	// 	showViewer.value = true
    // 	previewList.value =  imageList
	// }
}
const clickLookFileList = (item:any) => {
	fileInnerVisibleW.value = true
	lookFileList.value = item.split(';')
}
const clickLookFile = (item:any) => {
	if(item.includes('pdf')) {
		window.open(item);
	} else {
		showViewer.value = true
		previewList.value =  [item]
	}
}
</script>

<style lang="scss" scoped>
.dialog-add-nei .el-dialog__footer {
	text-align: center !important;
}
.justify-content-space-between {
	display: flex;
	justify-content: space-between;
}
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
:deep .el-col {
	margin: 0 0 20px !important;
}
.look-row {
	display: flex;
	justify-content: space-between;
	padding: 10px 0;
	border-bottom: 1px #999999 solid;
}
.page-header {
	padding: 20px 20px 0 20px;
	font-size: 28px;
	font-weight: bold;
	display: flex;
	align-items: center;
	.title {
		font-size: 22px;
		font-weight: bold;
		margin-right: 10px;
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
.dialog-tuiYaJiLu-cen {
	max-height: 70vh;
	overflow-y: auto;
}
.dialog-box {
	.card-box {
		.name {
			font-weight: 600;
			font-size: 16px;
			color: #333333;
			margin-bottom: 20px;
		}
	}
}
.dialog-footer {
	// display: flex;
	// justify-content: center;
}
</style>
<style>
.el-dialog__header.show-close {
	border-bottom: 1px solid #dcdfe6;
}
.dialog-tuiYaJiLu .el-dialog__footer {
	text-align: center !important;
}
.red {
	color: #c71414;
}
</style>