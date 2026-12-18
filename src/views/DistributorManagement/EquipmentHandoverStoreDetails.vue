<template>
    <div>
        <PageMain class="page-centent header-box">
            <div class="title f-j-c-s-b ">
                <div>设备交接明细</div>
                <div>
                    <!-- v-if="[1, 8, 9, 13, 22].some((item) => userInfo.roleIds.includes(item)) ? true : false" -->
                    <el-button type="info" v-if="([1, 8, 9, 13, 22].some((item) => userInfo.roleIds.includes(item)) ? true : false) && (applyFetchDetail.status == 0 || applyFetchDetail.status == 10 )" size="default" @click="clickCancelHandover()">取消交接</el-button>
				    <el-button type="primary" v-if="([1, 8, 9, 13, 22].some((item) => userInfo.roleIds.includes(item)) ? true : false) && (applyFetchDetail.status == 0)" size="default" @click="clickCommitApprovalButton()">提交审批</el-button>
                </div>
            </div>
            <el-row :gutter="20">
                <el-col :span="8">
                    <div class="col-box col-box-left">
                        <div class="shenqing-box">
                            <span>申请单号</span>: <span>{{ applyFetchDetail.serialNumber }}</span> <span class="button">{{ applyFetchDetail.statusName }}</span>
                        </div>
                        <el-divider class="divider-box"/>
                        <div class="row-box-l">
                            <div class="col-box-l">
                                <div class="value">{{ applyFetchDetail.handoverNum || '--' }}</div>
                                <div class="label">交接数量(台)</div>
                            </div>
                            <div class="col-box-l">
                                <div class="value">
                                    {{ applyFetchDetail.days || '--' }}天
                                    <!-- 3<span class="text">天</span>15<span class="text">时</span> -->
                                </div>
                                <div class="label">用时</div>
                            </div>
                        </div>
                        <div class="card-box">
                            <div class="c-row-box">
                                <div class="img-box"><img class="img" src="../../assets/jjh.png"></div>
                                <span class="titme"> 经销商名称: {{ applyFetchDetail.newDealerNcName || '--' }}</span>
                            </div>
                            <div class="c-row-box">
                                <div class="img-box"></div>
                                <div class="right">
                                     <span> 账号: {{ applyFetchDetail.newDealerAccount || '--' }}</span>
                                     <span>交接押金: {{applyFetchDetail.newDepositAmount || '--' }}元</span>
                                </div>
                            </div>
                            <div class="c-row-box">
                                <div class="img-box"></div>
                                <div class="right">
                                    <span> 营业部E站编号: {{ applyFetchDetail.newWarehouseCode || '--' }}</span>
                                </div>
                            </div>
                            
                        </div>
                        <div class="card-box">
                            <div class="c-row-box">
                                <div class="img-box"><img class="img" src="../../assets/jjq.png"></div>
                                <span class="titme">经销商名称: {{ applyFetchDetail.oldDealerNcName || '--' }}</span>
                            </div>
                            <div class="c-row-box">
                                <div class="img-box"></div>
                                <div class="right">
                                     <span>账号: {{ applyFetchDetail.oldDealerAccount || '--' }}</span>
                                     <span>已缴纳押金: {{ applyFetchDetail.oldDepositAmount || '--' }}元</span>
                                </div>
                            </div>
                            <div class="c-row-box">
                                <div class="img-box"></div>
                                <div class="right">
                                    <span>E站编号: {{ applyFetchDetail.oldWarehouseCode || '--' }}</span>
                                    <span>是否异常: {{ applyFetchDetail.isFaultName || '--' }}</span>
                                </div>
                            </div>
                            <div class="c-row-box">
                                <div class="img-box"></div>
                                <div class="right">
                                    <span>异常金额(元): {{ applyFetchDetail.claimAmount || '--' }}  
                                        <el-icon size="18" @click="clickEditClaimAmount()">
                                            <Edit />
                                        </el-icon>
                                    </span>
                                    <span>是否索赔完成: {{ applyFetchDetail.isClaimComplete == 0 ? '否' :  applyFetchDetail.isClaimComplete == 1 ? '是' : '--' }}  
                                        <el-icon size="18" @click="clickEditIsClaimCompleteName()">
                                            <Edit />
                                        </el-icon>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div class="card-box">
                            <div class="c-row-box">
                                <div class="img-box"><img class="img" src="../../assets/sqr.png"></div>
                                <span class="titme">姓名: {{ applyFetchDetail.applyUserName || '--' }}</span>
                            </div>
                            <div class="c-row-box">
                                <div class="img-box"></div>
                                <div class="right">
                                     <span>创建时间: {{ applyFetchDetail.createAt || '--' }}</span>
                                </div>
                            </div>
                            <div class="c-row-box">
                                <div class="img-box"></div>
                                <div class="right-w">
                                     <span>提交审批时间: {{ applyFetchDetail.applyAt || '--' }}</span>
                                </div>
                            </div>
                            <div class="c-row-box">
                                <div class="img-box"></div>
                                <div class="right-w">
                                     <span>完成时间: {{ applyFetchDetail.approveCompleteTime || '--' }}</span>
                                </div>
                            </div>
                            <div class="c-row-box">
                                <div class="img-box"></div>
                                <div class="right-w" v-if="applyFetchDetail.handoverType == 2">
                                     <span>组织: {{ (applyFetchDetail.oldRegionName ? applyFetchDetail.oldRegionName : '') + (applyFetchDetail.oldPartitionName ? '-' + applyFetchDetail.oldPartitionName : '') + (applyFetchDetail.oldDepartmentName ? '-' + applyFetchDetail.oldDepartmentName : '') + (applyFetchDetail.oldOfficeName ? '-' + applyFetchDetail.oldOfficeName : '')  }}</span>
                                </div>
                                <div class="right-w" v-else>
                                     <span>组织: {{ (applyFetchDetail.newRegionName ? applyFetchDetail.newRegionName : '') + (applyFetchDetail.newPartitionName ? '-' + applyFetchDetail.newPartitionName : '') + (applyFetchDetail.newDepartmentName ? '-' + applyFetchDetail.newDepartmentName : '') + (applyFetchDetail.newOfficeName ? '-' + applyFetchDetail.newOfficeName : '')  }}</span>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="col-box">
                        <div class="shenqing-box">
                            <span>审批</span>
                        </div>
                        <el-divider class="divider-box"/>
                        <div class="timeline-box">
                            <el-timeline style="max-width: 1000px">
                                <el-timeline-item
                                v-for="(activity, index) in applyFetchDetail.approveHistories"
                                :key="index"
                                :class="activity.status != '2' ? 'timeline-item' : 'timeline-item-succeed'"
                                >
                                    {{ activity.approveUserName }}
                                    <div style="display: flex; justify-content: space-between;">
                                        <div>
                                            <div class="mt-2 status">{{ getStatusText1(activity.status) }}</div>
                                        </div>
                                        <div v-if="activity.time" :class="activity.duration > 86400 ? 'time-color' : ''">
                                            {{ activity.time }} <span v-if="activity.step !== 1">{{ '(审批时长: ' + getTime(activity.duration) + ')' }}</span>
                                        </div>
                                        
                                    </div>
                                    <div v-if="activity.remark && activity.status !== 1" class="remark">审批意见：{{ activity.remark }}</div>
                                    <template #dot>
                                        <img class="img" src="../ApprovalCenter/img/jml.png">
                                        <img v-if="activity.status == '2'" src="../ApprovalCenter/img/icon_pass.png" class="icon">
                                    </template>
                                </el-timeline-item>
                            </el-timeline>
                        </div>
                        
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="col-box-right">
                        <div class="shenqing-box">
                            <span>押金</span>
                        </div>
                        <el-divider class="divider-box"/>
                        <div class="card-box">
                            <div class="img-box"><img class="img" src="../../assets/jjh.png"></div>
                            <div class="cen-box">
                                <div class="name">经销商账号: {{ applyFetchDetail.newDealerAccount || '--' }}</div>
                                <div>支付时间: {{ applyFetchDetail.newDepositAmountPayTime || '--' }}</div>
                                <div>退款时间: {{ applyFetchDetail.newDepositAmountReturnTime || '--' }}</div>
                            </div>
                            <div class="right-box">
                                <div class="value">{{ applyFetchDetail.newDepositAmount || '--' }}元 </div>
                                <div class="lable">押金金额(元)</div>
                            </div>
                        </div>
                        <div class="card-box">
                            <div class="img-box"><img class="img" src="../../assets/jjq.png"></div>
                            <div class="cen-box">
                                <div class="name">经销商账号: {{ applyFetchDetail.oldDealerAccount || '--' }}</div>
                                <div>退款时间: {{ applyFetchDetail.oldDepositAmountReturnTime || '--' }}</div>
                            </div>
                            <div class="right-box">
                                <div class="value">{{ applyFetchDetail.oldDepositAmount || '--' }}元 </div>
                                <div class="lable">押金金额(元)</div>
                            </div>
                        </div>
                    </div>
                    <div class="col-box-right2">
                        <div class="shenqing-box">
                            <div class="name">交接确认单</div>
                            <!-- 3<span class="text">天</span>15<span class="text">时</span> --> 
                            <div class="useTime"><span v-if="applyFetchDetail.signOrder">用时{{ applyFetchDetail.signOrder.useTime || '--'}}</span></div>
                            <div class="button"  @click="clickPreviewUrl(applyFetchDetail.signOrder.previewUrl)">查看确认单</div>
                        </div>
                        <el-divider class="divider-box"/>
                        <div class="card-box">
                            <div class="img-box"><img class="img" src="../../assets/jjh.png"></div>
                            <div class="cen-box">
                                <div class="name ">签署人: <span v-if="applyFetchDetail.signOrder"> {{applyFetchDetail.signOrder.actualSignUserName2 || '--' }}</span></div>
                                <div>签署时间: <span v-if="applyFetchDetail.signOrder">{{ applyFetchDetail.signOrder.signTime2 || '--' }}</span></div>
                            </div>
                            <div class="right-box">
                                <span class="button" v-if="applyFetchDetail.signOrder">{{ applyFetchDetail.signOrder.signStatusName2 || '--' }}</span>
                            </div>
                        </div>
                        <div class="card-box">
                            <div class="img-box"><img class="img" src="../../assets/jjq.png"></div>
                            <div class="cen-box">
                                <div class="name">签署人: <span v-if="applyFetchDetail.signOrder">{{ applyFetchDetail.signOrder.actualSignUserName1 || '--' }}</span> </div>
                                <div>签署时间: <span v-if="applyFetchDetail.signOrder">{{ applyFetchDetail.signOrder.signTime1 || '--' }}</span> </div>
                            </div>
                            <div class="right-box">
                                <span class="button" v-if="applyFetchDetail.signOrder">{{ applyFetchDetail.signOrder.signStatusName1 || '--' }}</span>
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </PageMain>
        <PageMain class="page-centent footer-table-box">
            <div class="title mt-4">设备交接清单</div>
            <el-row>
                <el-col :span="20">
                    <el-form class="form-box" :inline="true" size="default">
                       
                        <el-form-item >
							<el-select v-model="listQuery.devPosStatus" clearable placeholder="请选择状态" filterable >
								<el-option v-for="item in devPosStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
                        <el-form-item >
							<el-select v-model="listQuery.isFault" clearable placeholder="请选择是否异常" filterable >
								<el-option v-for="item in isFaultOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
                         <el-form-item >
							<el-input v-model="listQuery.assetCode" placeholder="请输入设备编号" />
						</el-form-item>
                        <el-form-item >
							<el-input v-model="listQuery.shopCode" placeholder="请输入门店/仓库编号" />
						</el-form-item>
                         <el-form-item >
							
				            <el-button type="primary" size="default" @click="clickCommitButton()">查询</el-button>
                            <el-button type="info"  size="default" @click="clickCancelButton()">重置</el-button>
						</el-form-item>
                    </el-form>
                    
                    </el-col>
                <el-col :span="4"  align="right">
                    <el-button   size="default" v-if="applyFetchDetail.status == 0" @click="addAssetCodeButton()">添加设备</el-button>
				    <el-button type="primary" size="default" @click="addExportButton()">导出</el-button>
                </el-col>
            </el-row>
            <el-table  
                border 
                :data="tableData" 
                :cell-style="{ borderBottomColor: '#E1E1D8'}" 	
                :row-style="{ backgroundColor: '#F3F3E5' }" 
                :header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
                style="width: 100%">
                <el-table-column show-overflow-tooltip fixed type="index" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip fixed prop="assetCode" label="设备条码" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.assetCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.assetCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip  prop="isFaultName" label="是否异常" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.isFaultName == undefined" style="width: 20%; margin-left: 40%" />
						{{ scope.row.isFaultName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip  prop="faultPhoto" label="异常照片" min-width="170" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.faultPhoto == undefined" style="width: 20%; margin-left: 40%" />
						<span class="blue-link" @click="clickFaultPhoto(scope.row.faultPhoto)">{{ scope.row.faultPhoto }}</span>
						
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip  prop="faultRemark" label="异常描述" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.faultRemark == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.faultRemark }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.brand == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.brand }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.specification == undefined" style="width: 20%; margin-left: 40%" />
                        {{ scope.row.specification }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="newOldLevelName" label="设备属性" min-width="160" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.newOldLevelName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.newOldLevelName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="confirmByName" label="交接确认人" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.confirmByName == undefined" style="width: 20%; margin-left: 40%" />

						{{ (scope.row.confirmByAccount ? scope.row.confirmByAccount : '')  + (scope.row.confirmByName ? '-' + scope.row.confirmByName : '')  }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="confirmAt" label="交接确认时间" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.confirmAt == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.confirmAt }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="newDepositAmount" label="须缴押金" min-width="230" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.newDepositAmount == undefined" style="width: 20%; margin-left: 40%" />
						 <span v-else>{{ scope.row.newDepositAmount }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="oldDepositAmount" label="待退押金" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.oldDepositAmount == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.oldDepositAmount}}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="devPosStatusName" label="状态" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devPosStatusName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devPosStatusName }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="shopCode" label="门店/仓库编号" min-width="200" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.shopCode == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.shopCode }}
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="shopName" label="门店/仓库名称" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.shopName == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.shopName }}
					</template>
				</el-table-column>
				
                <el-table-column v-if="applyFetchDetail.status == 0"  show-overflow-tooltip fixed="right" label="操作" min-width="120" align="center">
					<template #default="scope">
						<el-button type="primary" size="default" @click="clickDelectButton(scope.row)">删除</el-button>
					</template>
				</el-table-column>
            </el-table>
        </PageMain>
        
        <el-dialog v-model="dialogVisible" title="添加设备" width="70%">
			<div class="flex mb-4">
				<el-select v-model="addListQuery.devPosStatus" clearable placeholder="设备状态" class="select-class1 mr-4">
					<el-option v-for="item in devPosStatusOptions" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
				<el-input v-model="addListQuery.keyword" :suffix-icon="Search" class="select-class mr-4" clearable placeholder="门店仓库编号/名称" />
				<el-input
					v-model="addListQuery.assetCodes"
					:suffix-icon="Search"
					class="input-width mr-4"
					clearable
					placeholder="设备编号（若检索多个可以使用英文逗号间隔）"
				/>
				<el-button type="primary" @click="clickSearchButton()">查询</el-button>
			</div>
			<div>已选({{ selectedRow.length }})</div>
			<div>
				<el-table
					:data="addtableData"
					:cell-style="{ borderBottomColor: '#E1E1D8' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: '400', color: '#333333' }"
					height="60vh"
					style="width: 100%"
					@selection-change="selectionChangeTable"
				>
					<el-table-column type="selection" width="55" />
					<el-table-column prop="assetCode" label="设备条码" min-width="180" align="center">
						<template #default="scope">
							{{ scope.row.assetCode }}
						</template>
					</el-table-column>
					<el-table-column prop="brand" label="品牌" min-width="140" align="center">
						<template #default="scope">
							{{ scope.row.brand }}
						</template>
					</el-table-column>
					<el-table-column prop="specification" label="规格型号" min-width="140" align="center">
						<template #default="scope">
							{{ scope.row.specification }}
						</template>
					</el-table-column>
					<el-table-column prop="newOldLevelName" label="设备属性" min-width="140" align="center">
						<template #default="scope">
							{{ scope.row.newOldLevelName }}
						</template>
					</el-table-column>
					<el-table-column prop="devPosStatusName" label="状态" min-width="140" align="center">
						<template #default="scope">
							{{ scope.row.devPosStatusName }}
						</template>
					</el-table-column>
					<el-table-column prop="shopCode" label="门店/仓库编号" min-width="180" align="center" show-overflow-tooltip>
						<template #default="scope">
							{{ scope.row.shopCode }}
						</template>
					</el-table-column>
					<el-table-column prop="shopName" label="门店/仓库名称" min-width="240" align="center" show-overflow-tooltip>
						<template #default="scope">
							{{ scope.row.shopName }}
						</template>
					</el-table-column>
				</el-table>
			</div>
            <div class="add-footer-box">
				<el-button type="info" @click="dialogVisible = false">取消</el-button>
				<el-button type="primary" @click="clickCommitAddButton()">添加</el-button>
			</div>
		</el-dialog>
        <ExportModal
			v-if="showDetailExport"
			:name="exportModalDetailName()"
			:query="listQuery"
			:exportFuc="deviceHandoverApplyExportApplyDetail"
			:modelValue="showDetailExport"
			@deleteVisible="showDetailExport = false"
		></ExportModal>
         <el-dialog v-model="dialogVisibleHint" title="温馨提示" width="30%">
            <div class="mb-20">
                交接前经销商是否可以签约，若不能签约则由申请人代签
            </div>
            <div class="add-footer-box">
				<el-button type="info" @click="dialogVisibleHint = false">取消</el-button>
                <el-button color="#333333" @click="clickContract()">可以签约</el-button>
				<el-button type="primary"  @click="clickApplicantAllograph()">申请人代签</el-button>
			</div>
        </el-dialog>
        <el-dialog v-model="dialogEdit" title="编辑" width="30%">
            <div class="mb-20" v-if="isYcjeAndSfspwc == 1">
                异常金额：<el-input-number v-model="editData.claimAmount" />元
            </div>
            <div class="mb-20" v-if="isYcjeAndSfspwc == 2">
                是否索赔完成：
                <el-radio-group v-model="editData.isClaimComplete">
                    <el-radio :value="0" size="large">否</el-radio>
                    <el-radio :value="1" size="large">是</el-radio>
                </el-radio-group>
            </div>
            <div class="add-footer-box">
				<el-button type="info" @click="dialogEdit = false">取消</el-button>
				<el-button type="primary"  @click="clickEditPrimary()">确定</el-button>
			</div>
        </el-dialog>
        <el-image-viewer
			v-if="showImagePreview"
			:url-list="showsrcListref"
			hide-on-click-modal
			teleported
			@close="showImagePreview = false"
			style="z-index: 3000"
		>
		</el-image-viewer>
       
        
    </div>
</template>
<script setup lang="ts" >
import utils from '/@/utils/index';
import { shenpilishi } from '../../api/cgsq';
import { Edit, SuccessFilled } from '@element-plus/icons-vue';
import { 
    deviceHandoverApplyFetchDetail, 
    deviceHandoverApplyFetchDeviceList, 
    deviceHandoverApplyFetchDeviceListByParam,
    deviceHandoverApplyCheckSelectDevice, 
    deviceHandoverApplyCheckSelectDeviceList,
    deviceHandoverApplyCancel ,
    deviceBorrowApplyFetchOrderDetailByOrderId, 
    deviceHandoverApplyExportApplyDetail, 
    deviceHandoverApplyFetchApplyDetailList,
    deviceHandoverApplyAddAsset,
    deviceHandoverApplyDelAsset,
    deviceHandoverApplySubmitApply,
    deviceHandoverApplyEditClaimInfo,
    deviceHandoverApplyHandoverSignOrder
}  from '../../api/distributorManagement'
import { useRoute } from 'vue-router';
import AdverDocumentStatusEnum from '/@/dictionaries/AdverDocumentStatusEnum';
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Delete, Search } from '@element-plus/icons-vue';
import { defineAsyncComponent} from 'vue';

import { Local } from '/@/utils/storage';
//字典
const userInfo = Local.get('userInfo');
const adverDocumentStatusEnum = AdverDocumentStatusEnum;
const route = useRoute();
const tableData = ref([]);
const isIframePage = ref(false)
const applyFetchDetail = ref<any>({
    deviceBorrowDeposit: {},
    deviceBorrowSignOrderList: []
})
const dialogVisible = ref(false)
const dialogVisibleHint = ref(false)
const showDetailExport = ref(false)
const showImagePreview = ref(false)
const dialogEdit = ref(false)
const showsrcListref = ref<Array<any>>([]);
const clickRow = ref<any>({})
const shenpiDialogVisible = ref(false)
const shenpiliuchengList = ref<any>([])
const devPosStatusOptions =  ref<any>([ // 状态
    {
        value: '1',
        label: '在库'
    },
    {
        value: '2',
        label: '在店'
    }
])
const isFaultOptions =  ref<any>([ // 是否异常
    {
        value: '0',
        label: '否'
    },
    {
        value: '1',
        label: '是'
    }
])
const editData = ref<any>({
    claimAmount: '',
    isClaimComplete: ''
})
const selectRow = ref<any>({})
const selectedRow = ref<any>([]);
const addtableData = ref<any>([]);
const addListQuery = ref<any>({
	assetCodes: '',
	devPosStatus: '',
	keyword: '',
	selectedAssetCodes: []
});
const selectionChangeTable = (e: any) => {
	selectedRow.value = e
    console.log('xxxxxxxxxx', e)
    console.log('selectedRow.value', selectedRow.value)
};
const listQuery = ref<any>({
    applyId: '',
    assetCode: '',
    devPosStatus: '',
    isFault: '',
    shopCode: ''
})
// const clickLookApprovalDetails = async(processId:any) => {
// 	// selectRow.value = val
// 	shenpiDialogVisible.value = true
// 	const params = {
// 		processId: processId,
// 	}
// 	const data = await shenpilishi(params)
// 	console.log('data', data.data)
// 	if(data.data) {
// 		shenpiliuchengList.value = data.data
// 	} else {
// 		shenpiliuchengList.value = []
// 	}
// }

// 获取详情
const getdeviceHandoverApplyFetchDetail = (id:any) => {
    deviceHandoverApplyFetchDetail({id:id}).then(res => {
        applyFetchDetail.value = res.data
        // applyFetchDetail.value.deviceBorrowSignOrderList = res.data.deviceBorrowSignOrderList ?  res.data.deviceBorrowSignOrderList  : []
    })
}
// 设备交接清单
const getdeviceHandoverApplyFetchApplyDetailList = () => {
    const params = {
        applyId: listQuery.value.applyId,
        assetCode: listQuery.value.assetCode,
        devPosStatus: listQuery.value.devPosStatus,
        isFault: listQuery.value.isFault,
        shopCode: listQuery.value.shopCode,

    }
    deviceHandoverApplyFetchApplyDetailList(params).then(res => {
        tableData.value = res.data
        console.log('wwwwwwwwwww', tableData.value)
    })
}
// 新增交接设备清单
const getdeviceHandoverApplyFetchDeviceList = () => {
	const params = {
		warehouseCodeAf: applyFetchDetail.value.newWarehouseCode,
		warehouseCodeBe: applyFetchDetail.value.oldWarehouseCode,
		devPosStatus: addListQuery.value.devPosStatus,
		keyword: addListQuery.value.keyword,
        applyId: listQuery.value.applyId,
        assetCodeList: addListQuery.value.assetCodes ? addListQuery.value.assetCodes.split(',') : [],
        selectedAssetCodeList: addListQuery.value.selectedAssetCodes ? addListQuery.value.selectedAssetCodes : []
	}
	deviceHandoverApplyFetchDeviceListByParam(params).then(res => {
		addtableData.value = res.data
	})
}
//
const clickCommitAddButton = () => {
    getdeviceHandoverApplyCheckSelectDevice()
}
// 效验 
const getdeviceHandoverApplyCheckSelectDevice = () => {
    let assetCodes= []
    assetCodes = selectedRow.value.map((item:any) => {
        return item.assetCode
    })
    const params = {
        warehouseCodeAf: applyFetchDetail.value.newWarehouseCode,
		warehouseCodeBe: applyFetchDetail.value.oldWarehouseCode,
		assetCodeList: assetCodes,
        applyId: listQuery.value.applyId,
		// selectedAssetCodes: addListQuery.value.selectedAssetCodes.join(',')
    }
    deviceHandoverApplyCheckSelectDeviceList(params).then(res => {
        if(res.success) {
            dialogVisible.value = false
            getdeviceHandoverApplyAddAsset()
        }
    }) 
}
// 添加设备
const getdeviceHandoverApplyAddAsset = () => {
    const params = {
        assetList: selectedRow.value,
        id: listQuery.value.applyId,
    }
    deviceHandoverApplyAddAsset(params).then(res => {
      
        if(res.success) {
            getdeviceHandoverApplyFetchApplyDetailList()
            getdeviceHandoverApplyFetchDetail(listQuery.value.applyId)
            ElMessage({
                message: '添加成功',
                type: 'success',
            });
        }   
    })
}
//取消交接
const clickCancelHandover = () => {
    
    ElMessageBox.confirm('确定要取消当前的交接申请', '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning',
    })
    .then(() => {
        const params = {
            id: listQuery.value.applyId,
        }
        deviceHandoverApplyCancel(params).then(res => {
                if(res.success) {
                getdeviceHandoverApplyFetchDetail(listQuery.value.applyId)
                ElMessage({
                    message: '取消成功',
                    type: 'success',
                });
            }   
        })
    })
    .catch(() => {});
}
// 提交审批
const clickCommitApprovalButton = () => {
    if(applyFetchDetail.value.handoverType == '0') {
        postDeviceHandoverApplySubmitApply('')
    } else {
        dialogVisibleHint.value = true
    }
   
}
// 重置
const clickCancelButton = () => {
    listQuery.value.assetCode = ''
    listQuery.value.devPosStatus = ''
    listQuery.value.isFault = ''
    listQuery.value.shopCode = ''
    getdeviceHandoverApplyFetchApplyDetailList()
}

// 查询
const clickCommitButton = () => {
    getdeviceHandoverApplyFetchApplyDetailList()
}

// 添加设备 
const addAssetCodeButton = () => {
    addListQuery.value.assetCodes = ''
	addListQuery.value.devPosStatus = ''
	addListQuery.value.keyword = ''
    addListQuery.value.selectedAssetCodes = tableData.value.map((item:any) => {
		return item.assetCode
	})
    getdeviceHandoverApplyFetchDeviceList()
    dialogVisible.value = true

}
// 新增设备查询
const clickSearchButton = () => {
	getdeviceHandoverApplyFetchDeviceList()
}
const exportModalDetailName = () => {
	let name = '';
	name += applyFetchDetail.value.serialNumber + ' - 设备交接明细.xls';
	return name;
};
// 导出 
const addExportButton = () => {
	if(tableData.value.length > 10000) {
		ElMessageBox.confirm('最大导出数据量为10000条，请筛选后重试', '提示', {
            confirmButtonText: '是',
            cancelButtonText: '否',
            type: 'warning',
	    })
		.then(() => {
		})
		.catch(() => {});
	} else  {
		showDetailExport.value = true
	}
}
// 删除
const clickDelectButton = (row:any) => {
     ElMessageBox.confirm('确定要删除当前行？', '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning',
    })
    .then(() => {
        const params = {
            id: listQuery.value.applyId,
            detailIds: row.id
        }
        deviceHandoverApplyDelAsset(params).then(res  => {
            if(res.success) {

                ElMessage({
                    message: '删除成功',
                    type: 'success',
                });
                getdeviceHandoverApplyFetchApplyDetailList()
            }
        })
    })
    .catch(() => {});
    
}
// 可以签约
const clickContract = () => {
    postDeviceHandoverApplySubmitApply(1)
}
// 申请人代签
// const clickApplicantAllograph = () => {
//   const params = {
//     applyId: listQuery.value.applyId
//   }

//   // 1. 先打开新窗口（必须在用户交互事件内）
//   const newWindow = window.open("", "_blank");

//   // 浏览器禁用弹窗时提示
//   if (!newWindow) {
//     alert("请允许当前网站弹出窗口");
//     return;
//   }

//   // ✅ 关键修复：立即写入加载提示，避免空白
//   newWindow.document.write("<div style='text-align:center;margin-top:50px;'>正在加载，请稍候...</div>");
//   newWindow.document.close();

//   deviceHandoverApplyHandoverSignOrder(params).then(res => {
//     if (res.success) {
//       if (res.data.flag === 0) {
//         // 先关闭之前打开的空白窗口
//         newWindow.close();
//         postDeviceHandoverApplySubmitApply(0);
//       } else {
//         try {
//           // 3. 拿到地址后跳转
//           newWindow.location.href = res.data.url;
//         } catch (err) {
//           // 失败时提示并关闭
//           newWindow.document.write("<div style='color:red;text-align:center;margin-top:50px;'>加载失败，请重试</div>");
//           setTimeout(() => newWindow.close(), 2000);
//         }
//       }
//     } else {
//       // 接口返回失败时提示并关闭
//       newWindow.document.write("<div style='color:red;text-align:center;margin-top:50px;'>请求失败，请重试</div>");
//       setTimeout(() => newWindow.close(), 2000);
//     }
//   }).catch(err => {
//     console.error("接口异常：", err);
//     // 接口报错时提示并关闭
//     newWindow.document.write("<div style='color:red;text-align:center;margin-top:50px;'>网络异常，请重试</div>");
//     setTimeout(() => newWindow.close(), 2000);
//   });
// }
const clickApplicantAllograph = () => {
    const params = {
        applyId: listQuery.value.applyId
    }
    deviceHandoverApplyHandoverSignOrder(params).then(res => {
        if(res.success) {
            if(res.data.flag == 0) {
                postDeviceHandoverApplySubmitApply(0)
            } else {
                // window.open(res.data.url)
                window.open(res.data.url, 'blank')

                
            }
        // getdeviceHandoverApplyFetchDetail(listQuery.value.applyId)
        // ElMessage({
        //     message: '取消成功',
        //     type: 'success',
        // });
        }
    })
    // postDeviceHandoverApplySubmitApply(1)
}
const postDeviceHandoverApplySubmitApply = (signType:any) => {
    const params = {
        id: listQuery.value.applyId,
        signType: signType
    }
    deviceHandoverApplySubmitApply(params).then(res => {
        if(res.success) {
             showDetailExport.value  = false
             dialogVisibleHint.value = false
            getdeviceHandoverApplyFetchDetail(listQuery.value.applyId)
           
            ElMessage({
                message: '提交成功',
                type: 'success',
            });
            
        } else {
             dialogVisibleHint.value = false
             showDetailExport.value  = false
        }
    })
}
const clickFaultPhoto = (urls:any) => {
    showsrcListref.value = urls.split(',');
	showImagePreview.value = true;
    // showsrcListref.value = [];
	// showsrcListref.value.push(detailData.value.photoUrl);
	// showImagePreview.value = true;
}
const isYcjeAndSfspwc = ref<any>() // 异常金额1 是否索赔完成2
const clickEditClaimAmount = () => {
    dialogEdit.value = true
    isYcjeAndSfspwc.value = 1
    editData.value.claimAmount = applyFetchDetail.value.claimAmount
    editData.value.isClaimComplete = applyFetchDetail.value.isClaimComplete
}
const clickEditIsClaimCompleteName = () => {
    dialogEdit.value = true
    isYcjeAndSfspwc.value = 2
     editData.value.claimAmount = applyFetchDetail.value.claimAmount
    editData.value.isClaimComplete = applyFetchDetail.value.isClaimComplete
}
const clickEditPrimary = () => {
    const params = {
        id: applyFetchDetail.value.id,
        claimAmount: editData.value.claimAmount,
        isClaimComplete:  editData.value.isClaimComplete,
    }
    deviceHandoverApplyEditClaimInfo(params).then(res => {
        if(res.success) {
             dialogEdit.value  = false
             editData.value.claimAmount = ''
             editData.value.isClaimComplete = ''
            getdeviceHandoverApplyFetchDetail(listQuery.value.applyId)
           
            ElMessage({
                message: '编辑成功',
                type: 'success',
            });
            
        } else {
            editData.value.claimAmount = ''
             editData.value.isClaimComplete = ''
             dialogEdit.value  = false
        }
    })
    // const editData = ref<any>({
    // claimAmount: '',
    // isClaimComplete: ''
}
onMounted(() => {
    listQuery.value.applyId = route.query.id
    getdeviceHandoverApplyFetchDetail(route.query.id)
    getdeviceHandoverApplyFetchApplyDetailList()
})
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
const clickPreviewUrl = (url:any) => {
    if(url) {
        window.open(url)
        // isIframePage.value = true
    } else {
        ElMessageBox.confirm(
            '暂无签收单!',
            '提示',
            {
            confirmButtonText: '确定',
            showCancelButton: false,
            // cancelButtonText: '取消',
            type: 'warning',
            }
        )
            .then(() => {
           
            })
            .catch(() => {
           
        })
    }
   
}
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
</script>
<style lang="scss" scoped>
:deep .el-form--inline .el-form-item {
    margin-right: 15px !important;
}
:deep .table-box .el-table--fit {
    border: 1px solid #E1E1D8 !important;
}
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
:deep(.el-timeline-item__tail) {
    left: 20px ;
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
    left: 0px;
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
:deep .el-timeline-item__wrapper {
	padding-left: 60px !important;
}
:deep(.el-timeline-item ) {
    padding-bottom: 2px !important;
}
.page-centent {
    .title {
		margin-right: 10px;
		font-size: 22px;
		font-weight: bold;
		margin-bottom: 14px;
	}
}
.header-box {
    .col-box-left {
        > .row-box-l {
            display: flex;
            justify-content: space-between;
            > .col-box-l {
                width: 50%;
                text-align: center;
                > .value {
                    font-weight: bold;
                    font-size: 40px;
                    color: #333333;
                    line-height: 52px;
                   > .text {
                        font-size: 20px;
                    }
                }
                > .label {
                    font-size: 16px;
                    color: #999999;
                    line-height: 22px;
                }
            }
        }
        > .card-box {
            margin: 10px 20px;
            padding: 14px 8px;
            background: #f8f8ef;
            border-radius: 2px;
            border: 1px solid #e6e6dd;
            .c-row-box {
               margin-bottom: 4px;
                display: flex;
                > .img-box {
                    width: 60px;
                }
                >.titme {
                    font-size: 16px;
                    color: #333333;
                }
                >.right {
                    color: #666666;
                    display: flex;
                    align-items: center;
                    span:nth-child(1) {
                        display: inline-block;
                        width: 220px;
                    }
                   
                }
                >.right-w {
                     color: #666666;
                    // span:nth-child(1) {
                    //     display: inline-block;
                    //     width: 220px;
                    // }
                }
            }
        }
    }
    .col-box {
        border: 1px solid #FFFFFF;
        border-radius: 4px;
        background: #F3F3E5;
        width: 100%;
        height: 520px;
        overflow-y: auto;
        .shenqing-box {
            display: flex;
            align-items: center;
            padding: 14px 0 0 20px;
            font-size: 20px;
            color: #333333;
            font-weight: bold;
            .button {
                padding: 4px 6px;
                background: #F09E9E;
                border-radius: 2px;
                color: #FFFFFF;
                font-weight: 400;
                font-size: 12px;
            }
           

        }
        
        .divider-box {
            margin: 10px 0 !important ;
        }
        
        .timeline-box {
            padding: 14px  20px 0;
            position: relative;
            .remark {
                margin-top: 10px;
                padding: 10px;
                // height: 40px;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 2px;
                border: 1px solid rgba(210, 210, 210, 0.4);
            }
        }
        .table-box {
            padding: 14px  20px;
        }
        // padding: 14px 0 0 20px;
    }
    .col-box-right {
       
        border: 1px solid #FFFFFF;
        border-radius: 4px;
        background: #F3F3E5;
        width: 100%;
        height: 260px;
        .card-box {
            display: flex;
            padding: 14px 8px;
            margin: 0 20px 10px;
            background: #f8f8ef;
            border-radius: 2px;
            border: 1px solid #e6e6dd;
            .img-box {
                width: 60px;
            }
            .cen-box {
                width: 240px;
                font-size: 14px;
                color: #666666;
                div:nth-child(2) {
                    margin: 4px 0;
                }
                .name {
                    font-size: 16px;
                    color: #333333;
                }
            }
            .right-box {
                display: flex;
                flex-direction:column;
                justify-content: center;
                align-items: center;
                width: 180px;
                .value {
                    font-weight: bold;
                    font-size: 22px;
                    color: #333333;
                    line-height: 30px;
                }
                .lable {
                    font-size: 16px;
                    color: #999999;
                    line-height: 22px;
                }
            }
        }

        .shenqing-box {
            display: flex;
            align-items: center;
            padding: 14px 0 0 20px;
            font-size: 20px;
            color: #333333;
            font-weight: bold;
            .button {
                padding: 4px 6px;
                background: #F09E9E;
                border-radius: 2px;
                color: #FFFFFF;
                font-weight: 400;
                font-size: 12px;
            }
           

        }
        .divider-box {
            margin: 10px 0 !important ;
        }
        .row-box {
            padding: 0px 0 18px 20px;
            display: flex;
            align-items: self-start;
            font-size: 16px;
            color: #333333;
            .value {
                font-size: 40px;
                font-weight: 500;
                color: #333333;
            }
            .lable {
                font-size: 16px;
                color: #999999;
            }
            .qain-box {
                border-radius: 2px;
                border: 1px solid rgba(210, 210, 210, 0.4);
                padding: 14px 15px;
                background: rgba(255, 255, 255, 0.4);
                .qian-row {
                    font-size: 16px;
                    color: #333333;
                    margin-bottom: 6px;
                   
                }
                .time-row {
                    font-size: 14px;
                    color: #666666;
                    
                }
            }
        }
    }
    .col-box-right2 {
        margin-top: 10px;
        border: 1px solid #FFFFFF;
        border-radius: 4px;
        background: #F3F3E5;
        width: 100%;
        height: 250px;
        .shenqing-box {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 20px 0 20px;
            font-size: 20px;
            color: #333333;
            font-weight: bold;
            
            .button {
                width: 86px;
                height: 32px;
                line-height: 32px;
                text-align: center;
                background: #FF0005;
                border-radius: 5px;
                color: #FFFFFF;
                font-weight: 400;
                font-size: 14px;
                cursor: pointer;
                
            }
           .useTime {
                font-size: 18px;
                color: #333333;
                line-height: 25px;
                font-weight: 400;
           }

        }
        .card-box {
            display: flex;
            padding: 14px 8px;
            margin: 0 20px 10px;
            background: #f8f8ef;
            border-radius: 2px;
            border: 1px solid #e6e6dd;
            .img-box {
                width: 60px;
            }
            .cen-box {
                width: 240px;
                font-size: 14px;
                color: #666666;
                div:nth-child(2) {
                    margin: 4px 0;
                }
                .name {
                    font-size: 16px;
                    color: #333333;
                }
            }
            .right-box {
                text-align: right;
                width: 180px;
                .button {
                    padding: 2px 6px;
                    border-radius: 4px;
                    border: 1px solid #4FA1F8;
                    color:#4FA1F8 ;
                }
            }
        }
        .divider-box {
            margin: 10px 0 !important ;
        }
        .conten-box {
            padding: 14px 20px 14px 20px;
        }
    }
}
.footer-table-box {
    border: 1px solid #FFFFFF;
    border-radius: 4px;
    background: #F3F3E5;
    padding: 0 15px;
    .title {
        // padding: 20px 0 15px ;
        font-weight: 600;
        font-size: 22px;
        color: #333333;
    }
}
.add-footer-box {
    padding-top: 20px;
    display: flex;
    justify-content: center;
}
</style>