import request from '/@/utils/request';
export const allocationRequestsList = (params: any) => {
	return request({
		url: '/allocation/requests/list',
		method: 'get',
		params: params,
	});
};
export const allocationRequestsListExport = (params: any, data: any) => {
	return request({
		url: '/allocation/requests/list/export',
		method: 'post',
		params: params,
		data,
		responseType: 'blob',
	});
};
// 单个申请详情
export const allocationRequestsRequestDetail = (params: any) => {
	return request({
		url: '/allocation/requests/request-detail',
		method: 'get',
		params: params,
	});
};
// 调拨明细
export const allocationRequestsAllocationDeviceDetail = (params: any) => {
	return request({
		url: '/allocation/requests/allocation-device-detail',
		method: 'get',
		params: params,
	});
};
// 关联入库单
export const getAllocationStockIn = (params: any) => {
	return request({
		url: '/allocation/requests/get-allocation-stock-in',
		method: 'get',
		params: params,
	});
};
// 关联出库单
export const getAllocationStockOut = (params: any) => {
	return request({
		url: '/allocation/requests/get-allocation-stock-out',
		method: 'get',
		params: params,
	});
};
// 获取当前登录人所属战区属性
export const getUserRegionId = () => {
	return request({
		url: '/allocation/requests/get-user-region-id',
		method: 'get',
	});
};
// 根据战区id获取战区列表
export const partitionInfoListByRegionId = (params: any) => {
	return request({
		url: '/allocation/requests/get-partition-info-list-by-region-id',
		method: 'get',
		params: params,
	});
};
// 根据战区id获取营业部列表
export const deptInfoListByPartitionId = (params: any) => {
	return request({
		url: '/allocation/requests/get-dept-info-list-by-partition-id',
		method: 'get',
		params: params,
	});
};
// 根据部门id获取仓库属性列表
export const getWarehouseListByDeptId = (params: any) => {
	return request({
		url: '/allocation/requests/get-warehouse-list-by-dept-id',
		method: 'get',
		params: params,
	});
};
// 申请类型查询库存明细
export const queryStockDetailByDept = (params: any) => {
	return request({
		url: '/allocation/requests/query-stock-detail-by-dept',
		method: 'get',
		params: params,
	});
};
//提交调拨申请
export const submitAllocationRequests = (data: any) => {
	return request({
		url: '/allocation/requests/submit-allocation-requests',
		method: 'post',
		data,
	});
};
// PDF存档
export const requestsArchivePdf = (params: any) => {
	return request({
		url: '/allocation/requests/archive-pdf',
		method: 'get',
		params: params,
	});
};
// 审批历史
export const requestsApprovalHistory = (params: any) => {
	return request({
		url: '/allocation/requests/approval-history',
		method: 'get',
		params: params,
	});
};
// 调拨工单
export const requestsAllocationDeliveryOrder = (params: any) => {
	return request({
		url: '/allocation/requests/allocation-delivery-order',
		method: 'get',
		params: params,
	});
};

export const cancelCannibalizeOrderApi = (data: any) => {
	return request({
		url: `/allocation/requests/cancel?id=${data}`,
		method: 'post',
	});
};

export const editCannibalizeOrderNumberApi = (data: any) => {
	return request({
		url: `/allocation/requests/update-allocation-num?id=${data.id}&num=${data.num}`,
		method: 'get',
	});
};
