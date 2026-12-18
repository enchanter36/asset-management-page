import request from '/@/utils/request';
//收押进度追踪列表-新需求
export const listEchoDepositSchedulePageList = (data: any) =>
	request({
		url: '/list-echo/deposit-schedule-page-list',
		method: 'post',
		data,
	});

//收押进度追踪列表导出-新需求
export const listEchoDepositScheduleListExport = (data: any) =>
	request({
		url: '/list-echo/deposit-schedule-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});

//获取设备借用单列表
export const deviceBorrowApplyFetchOrderPageList = (data: any) =>
	request({
		url: '/device-borrow-apply/fetch-order-page-list',
		method: 'post',
		data,
	});

//导出设备借用单列表
export const deviceBorrowApplyExportOrder = (data: any) =>
	request({
		url: '/device-borrow-apply/export-order',
		method: 'post',
		data,
		responseType: 'blob',
	});
//获取设备借用申请列表
export const deviceBorrowApplyFetchApplyPageList = (data: any) =>
	request({
		url: '/device-borrow-apply/fetch-apply-page-list',
		method: 'post',
		data,
	});

//导出设备借用申请列表
export const deviceBorrowApplyExport = (data: any) =>
	request({
		url: '/device-borrow-apply/export',
		method: 'post',
		data,
		responseType: 'blob',
	});

// 根据借用单 id 获取设备明细
export const deviceBorrowApplyFetchOrderDetailByOrderId = (params: any) => {
	return request({
		url: '/device-borrow-apply/fetch-order-detail-by-order-id',
		method: 'get',
		params: params,
	});
};
// 设备借用根据流程实例 id 获取详情
export const deviceBorrowApplyFetchDetailByPid = (params: any) => {
	return request({
		url: '/device-borrow-apply/fetch-detail-by-pid',
		method: 'get',
		params: params,
	});
};
// 根据 id 获取详情
export const deviceBorrowApplyFetchDetail = (params: any) => {
	return request({
		url: '/device-borrow-apply/fetch-detail',
		method: 'get',
		params: params,
	});
};
//=--========================
//新建-修改系统公告列表（修改带id）
export const systemNoticeSave = (data: any) =>
	request({
		url: '/system-notice/save',
		method: 'post',
		data,
	});
//新建-修改系统公告列表（修改带id）
export const systemNoticeFetchPageList = (data: any) =>
	request({
		url: '/system-notice/fetch-page-list',
		method: 'post',
		data,
	});
/****************************24在店设备交接 *************/
// 导出设备交接申请列表
export const deviceHandoverApplyExportApply = (data: any) =>
	request({
		url: '/device-handover-apply/export-apply',
		method: 'post',
		data,
		responseType: 'blob',
	});
// // 导出设备交接明细列表
// export const deviceHandoverApplyExportApplyDetail = (params: any) =>
// 	request({
// 		url: '/device-handover-apply/export-apply-detail',
// 		method: 'post',
// 		params: params,
// 		responseType: 'blob',
// 	});
// // 获取设备交接明细
// export const deviceHandoverApplyFetchApplyDetailList = (params: any) =>
// 	request({
// 		url: '/device-handover-apply/fetch-apply-detail-list',
// 		method: 'post',
// 		params: params,
// 	});
// // 分页获取设备交接申请列表
// export const deviceHandoverApplyFetchApplyPageList = (data: any) =>
// 	request({
// 		url: '/device-handover-apply/fetch-apply-page-list',
// 		method: 'post',
// 		data,
// 	});
// // 根据 id 获取详情
// export const deviceHandoverApplyFetchDetail = (params: any) => {
// 	return request({
// 		url: '/device-handover-apply/fetch-detail',
// 		method: 'get',
// 		params: params,
// 	});
// };
// 根据流程实例 id 获取详情
export const deviceHandoverApplyFetchDetailByPid = (params: any) => {
	return request({
		url: '/device-handover-apply/fetch-detail-by-pid',
		method: 'get',
		params: params,
	});
};
/************************经销商*******************************************
 * *******************************************************************
 * **********/
// 获取经销商列表
export const dealerListFetchDealerPageList = (data: any) =>
	request({
		url: '/dealer-list/fetch-dealer-page-list',
		method: 'post',
		data,
	});

//导出经销商列表
export const dealerListExport = (data: any) =>
	request({
		url: '/dealer-list/export',
		method: 'post',
		data,
		responseType: 'blob',
	});
// 经销商详情
export const dealerListFetchDetail = (params: any) =>
	request({
		url: '/dealer-list/fetch-detail',
		method: 'post',
		params: params,
	});
// 经销商详情-备用金提取申请列表
export const dealerListFetchDealerImprestExtractApplyPageList = (data: any) =>
	request({
		url: '/dealer-list/fetch-dealer-imprest-extract-apply-page-list',
		method: 'post',
		data,
	});
//导出经销商详情-备用金提取申请列表
export const dealerListExportImprestExtractApplyList = (data: any) =>
	request({
		url: '/dealer-list/export-imprest-extract-apply-list',
		method: 'post',
		data,
		responseType: 'blob',
	});
// 经销商详情-支付记录列表
export const dealerListFetchDealerPaymentRecordPageList = (data: any) =>
	request({
		url: '/dealer-list/fetch-dealer-payment-record-page-list',
		method: 'post',
		data,
	});
//导出经销商详情-支付记录列表
export const dealerListExportPaymentRecordList = (data: any) =>
	request({
		url: '/dealer-list/export-payment-record-list',
		method: 'post',
		data,
		responseType: 'blob',
	});
// 编辑-经销商类型
export const dealerListEditDealerType = (params: any) => {
	return request({
		url: 'dealer-list/edit-dealer-type',
		method: 'get',
		params: params,
	});
};
/************************备用金提取*******************************************
 * *******************************************************************
 * **********/
// 获取经销商备用金提取列表
export const dealerImprestExtractFetchPageList = (data: any) =>
	request({
		url: '/dealer-imprest-extract/fetch-page-list',
		method: 'post',
		data,
	});
//导出经销商备用金提取列表
export const dealerImprestExtractExport = (data: any) =>
	request({
		url: '/dealer-imprest-extract/export',
		method: 'post',
		data,
		responseType: 'blob',
	});
// 根据流程id获取申请详情-包含审批流程
export const dealerImprestExtractFetchDetailByPid = (params: any) => {
	return request({
		url: '/dealer-imprest-extract/fetch-detail-by-pid',
		method: 'get',
		params: params,
	});
};
// 根据获取申请详情-包含审批流程
export const dealerImprestExtractFetchDetail = (params: any) => {
	return request({
		url: '/dealer-imprest-extract/fetch-detail',
		method: 'get',
		params: params,
	});
};
// 清除绑定信息
export const changeLegalApi = (params: any) => {
	return request({
		url: '/dealer-list/clear-bind-info',
		method: 'get',
		params,
	});
};
// 确认nc退款状态
export const confirmRefundStatus = (params: any) => {
	return request({
		url: '/dealer-imprest-extract/confirm-refund-status',
		method: 'post',
		params,
	});
};

export const fetchDepositStatus = () => {
	return request({
		url: '/dealer-list/get-deposit-clear-status',
		method: 'get',
	});
};

export const startDepositApi = () => {
	return request({
		url: '/dealer-list/deposit-clear',
		method: 'get',
	});
};

export const refundDepositApi = (params: any) => {
	return request({
		url: '/device-borrow-apply/deposit-trans',
		method: 'get',
		params,
	});
};
/*********************新的设备交接****************************************************************************************************
 * *************************************************************************************************************************************************************************************
 * *************************************************************************************************************************************************************************************/
// // 分页获取设备交接申请列表
export const deviceHandoverApplyFetchApplyPageList = (data: any) => {
	return request({
		url: '/device-handover-apply/fetch-apply-page-list',
		method: 'post',
		data,
	});
}
// 导出设备交接明细列表
export const deviceHandoverApplyExportApplyDetail = (params: any) => {
	return request({
		url: '/device-handover-apply/export-apply-detail',
		method: 'post',
		params: params,
		responseType: 'blob',
	})
}
// 获取交接前经销商-E站列表
export const deviceHandoverApplyFetchWarehouseListBe = (params: any) => {
	return request({
		url: '/device-handover-apply/fetch-warehouse-list-be',
		method: 'get',
		params,
		loading: true,
	});
};
// 获取交接后经销商 -E站列表
export const deviceHandoverApplyFetchWarehouseListAf = (params: any) => {
	return request({
		url: '/device-handover-apply/fetch-warehouse-list-af',
		method: 'get',
		params,
		loading: true
	});
};
// 获取交接后选择营业部列表
export const deviceHandoverApplyFetchDepartmentListByRegionId = (params: any) => {
	return request({
		url: '/device-handover-apply/fetch-department-list-by-region-id',
		method: 'get',
		params,
		loading: true
	});
};
// 获取添加设备清单列表
export const deviceHandoverApplyFetchDeviceList = (params: any) => {
	return request({
		url: '/device-handover-apply/fetch-device-list',
		method: 'post',
		params,
	});
};
// 获取添加设备清单列表byBody
export const deviceHandoverApplyFetchDeviceListByParam = (data: any) => {
	return request({
		url: '/device-handover-apply/fetch-device-list-by-param',
		method: 'post',
		data,
	});
};
// 添加设备的校验
export const deviceHandoverApplyCheckSelectDevice = (params: any) => {
	return request({
		url: '/device-handover-apply/check-select-device',
		method: 'post',
		params,
	});
};
// 添加设备的校验list
export const deviceHandoverApplyCheckSelectDeviceList = (data: any) => {
	return request({
		url: '/device-handover-apply/check-select-device-list',
		method: 'post',
		data,
	});
};
// 添加设备
export const deviceHandoverApplyAddAsset = (data: any) => {
	return request({
		url: '/device-handover-apply/add-asset',
		method: 'post',
		data,
	});
};
// 取消交接
export const deviceHandoverApplyCancel = (params: any) => {
	return request({
		url: '/device-handover-apply/cancel',
		method: 'post',
		params,
	});
};
// 删除设备
export const deviceHandoverApplyDelAsset = (params: any) => {
	return request({
		url: '/device-handover-apply/del-asset',
		method: 'post',
		params,
	});
};
// 保存提交--到待确认交接设备
export const deviceHandoverApplyCreateApply = (data: any) => {
	return request({
		url: '/device-handover-apply/create-apply',
		method: 'post',
		data,
	});
};

// 根据 id 获取详情
export const deviceHandoverApplyFetchDetail = (params: any) => {
	return request({
		url: '/device-handover-apply/fetch-detail',
		method: 'get',
		params: params,
	});
};
// 获取设备交接明细
export const deviceHandoverApplyFetchApplyDetailList = (params: any) => {
	return request({
		url: '/device-handover-apply/fetch-apply-detail-list',
		method: 'post',
		params: params,
	});
}
// 创建申请-提交审批
export const deviceHandoverApplySubmitApply = (params: any) => {
	return request({
		url: '/device-handover-apply/submit-apply',
		method: 'post',
		params: params,
	});
}
// 编辑索赔信息
export const deviceHandoverApplyEditClaimInfo = (params: any) => {
	return request({
		url: '/device-handover-apply/edit-claim-info',
		method: 'post',
		params: params,
	});
}
// 获取合同
export const deviceHandoverApplyHandoverSignOrder = (params: any) => {
	return request({
		url: '/device-handover-apply/handover-sign-order',
		method: 'get',
		params: params,
	});
}
	