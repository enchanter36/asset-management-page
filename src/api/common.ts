import request from '/@/utils/request';
//获取战区、战区、部
export const putInApplyDeptList = (params: any) => request({
    url: '/put-in/apply/dept-list',
    method: 'get',
    params:params,
});

//获取当前登录用户所属战区  入参 state = 1 有效战区
export const getCurrentUserRegion = (params: any) => request({
    url: '/config-controller/get-current-user-region',
    method: 'get',
	params: params,
});
// 获取 战区下有效营业部入参 state = 1; Long regionId(战区id)
export const getAllDepartmentsByRegion = (params: any) => request({
    url: '/config-controller/get-all-departments-by-region',
    method: 'get',
	params: params,
});
//获取当前登录用户所属大区
export const getCurrentUserPartition = () => request({
    url: '/config-controller/get-current-user-partition',
    method: 'get',
});
//查询所有存在的战区
export const getAllSalesRegion = (params: any) => {
	return request({
		url: '/config-controller/get-all-sales-region',
		method: 'get',
        params: params,
	});
};
// 查询子级组织集合
export const GetSubdivision = (params: any) => {
    return request({
        url: '/config-controller/get-subdivision',
        method: 'get',
        params: params,
    })
}

//获取投放仓库列表
export const putInApplyFetchWarehouseList = (params:any) => {
	return request({
		url: '/put-in/apply/fetch-warehouse-list',
		method: 'get',
        params: params,
	});
};
// 联动模糊查询省市区
export const getLinkedProvinceCityArea = (params: any) => request({
    url: '/config-controller/get-linked-province-city-area',
    method: 'get',
	params: params,
});
//修改虚拟仓库 E 站和设备品牌
export const putInApplyChangeWarehouseVirtually = (params:any) => {
	return request({
		url: '/put-in/apply/change-warehouse-virtually',
		method: 'post',
        params: params,
	});
};
//查询门店渠道
export const configControllerGetShopChannel = (params:any) => {
	return request({
		url: '/config-controller/get-shop-channel',
		method: 'get',
        params: params,
	});
};
//查询组织树形
export const configControllerGetDeptTree = (params?:any) => {
	return request({
		url: '/config-controller/get-dept-tree',
		method: 'get',
        params: params,
	});
};

// 采购需求提报 根据流程实例 id 获取详情
export const purchasingRequisitionApplyFetchDetailByPid = (params: any) => {
	return request({
		url: '/purchasing-requisition-apply/fetch-detail-by-pid',
		method: 'get',
		params: params,
	});
};

// 采购需求转化 根据流程实例 id 获取详情
export const purchasingTransQueryDetailByProcessId = (params: any) => {
	return request({
		url: '/purchasing/trans/query-detail-by-processId',
		method: 'post',
		params: params,
	});
};
// 采购发货申请 根据流程实例 id 获取详情
export const purchasingTransQueryOneByProcessId = (params: any) => {
	return request({
		url: '/purchasing/shipment/query-one-by-process-id',
		method: 'get',
		params: params,
	});
};
// 采购发货申请-取消 根据流程实例 id 获取详情
export const purchasingTransQueryOneByCancelProcessId = (params: any) => {
	return request({
		url: '/purchasing/shipment/query-one-by-cancel-process-id',
		method: 'get',
		params: params,
	});
};

// 采购订单取消申请 根据流程实例 id 获取详情
export const purchasingOrderQueryOrderInfoByProcessId = (params: any) => {
	return request({
		url: '/purchasing-order/query-order-info-by-process-id',
		method: 'post',
		params: params,
	});
};
// 根据计次翻新申请审批流程id查询详情
export const deviceCountRenovateDetailsByApplyProcessId = (params: any) => {
	return request({
		url: '/device-count-renovate/details-by-apply-process-id',
		method: 'get',
		params: params,
	});
};
// 根据计次翻新延期申请审批流程id查询详情
export const deviceCountRenovateDetailsByDelayProcessId = (params: any) => {
	return request({
		url: '/device-count-renovate/details-by-delay-process-id',
		method: 'get',
		params: params,
	});
};
// 根据清洁包装延期申请审批流程id查询详情
export const deviceCleanPackingDetailsByProcessId = (params: any) => {
	return request({
		url: '/device-clean-packing/details-by-process-id',
		method: 'get',
		params: params,
	});
};
// 查询银行信息
export const configControllerQueryBankInfoList = (params: any) => {
	return request({
		url: '/config-controller/query-bank-info-list',
		method: 'get',
		params: params,
	});
};

// 承诺书模板下载 -> 经销商
export const downloadCommitmentLetter = () => {
	return request({
		url: '/deposit-receipt-details/download/commitment-letter',
		method: 'get',
		responseType: 'blob',
	});
};
// 通知函模板下载  -> 门店
export const downloadNotificationLetter = () => {
	return request({
		url: '/deposit-receipt-details/download/notification-letter',
		method: 'get',
		responseType: 'blob',
	});
};
// 员工承诺书模板下载 -> 营业部
export const downloadCommitmentLetterStaff = () => {
	return request({
		url: '/deposit-receipt-details/download/commitment-letter-staff',
		method: 'get',
		responseType: 'blob',
	});
};
// 获取型号
export const amsConfigSpecification = () => {
	return request({
		url: '/config-controller/ams-config-specification',
		method: 'get',
	});
};
// 公共-E站服务费用配置-E站归属列表
export const commonquerybBelongTos = () => request({
    url: '/config-controller/common/query-belong-tos',
    method: 'get',
});
// 公共-E站服务费用配置-规格型号列表
export const commonQuerySpecifications = () => request({
    url: '/config-controller/common/query-specifications',
    method: 'get',
});
// 公共-E站服务费用配置-实体E站模糊查询
export const commonQueryWarehouse= (params: any) => request({
    url: '/config-controller/common/query-warehouse',
    method: 'get',
	params: params,
});