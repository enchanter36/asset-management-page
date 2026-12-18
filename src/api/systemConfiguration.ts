import request from '/@/utils/request';
// 分页获取审批负责人配置信息
export const assetManagementWorkflowApproverConfigFetchList = (params: any) => {
	return request({
		url: '/workflow-approver-config/fetch-list',
		method: 'post',
		params: params,
	});
};
// 导出分页获取审批负责人配置信息
export const assetManagementWorkflowApproverConfigExport = (params: any) => {
	return request({
		url: '/workflow-approver-config/export',
		method: 'post',
		params: params,
		responseType: 'blob',
	});
};

// 通过战区id获取设备主管
export const assetManagementWorkflowApproverConfigFetchDevSupervisorByRegionId = (params: any) => {
	return request({
		url: '/workflow-approver-config/fetchDevSupervisorByRegionId',
		method: 'post',
		params: params,
	});
};
// 通过战区id获取总监
export const assetManagementWorkflowApproverConfigFetchMajordomoByRegionId = (params: any) => {
	return request({
		url: '/workflow-approver-config/fetchMajordomoByRegionId',
		method: 'post',
		params: params,
	});
};
// 保存审批负责人配置信息
export const assetManagementWorkflowApproverConfigSaveWorkflowApproverConfig = (data: any) => {
	return request({
		url: '/workflow-approver-config/saveWorkflowApproverConfig',
		method: 'post',
		data,
	});
};
// 获取所有设备主管
export const workflowApproverConfigFetchDevSupervisorAll = () => {
	return request({
		url: '/workflow-approver-config/fetchDevSupervisorAll',
		method: 'post',
	});
};
/****************************/
// 获取sfa组织架构列表
export const configSystemDeptGetSfaDeptList = (params: any) => {
	return request({
		url: '/config-system-dept/get-sfa-dept-list',
		method: 'get',
		params: params,
	});
};
// 导出sfa组织架构列表
export const configSystemDeptExportSfaDeptList = (params: any) => {
	return request({
		url: '/config-system-dept/export-sfa-dept-list',
		method: 'get',
		params: params,
		responseType: 'blob',
	});
};
// 获取nc组织架构列表
export const configSystemDeptGetNcDeptList = (params: any) => {
	return request({
		url: '/config-system-dept/get-nc-dept-list',
		method: 'get',
		params: params,
	});
};
// 导出nc组织架构列表
export const configSystemDeptExportNcDeptList = (params: any) => {
	return request({
		url: '/config-system-dept/export-nc-dept-list',
		method: 'get',
		params: params,
		responseType: 'blob',
	});
};
// sfa组织变更记录
export const configSystemDeptGetSfaDeptChangeList = (params: any) => {
	return request({
		url: '/config-system-dept/get-sfa-dept-change-list',
		method: 'get',
		params: params,
	});
};
// 结算中心变更记录
export const configSystemDeptGetCostCenterChangeList = (params: any) => {
	return request({
		url: '/config-system-dept/get-cost-center-change-list',
		method: 'get',
		params: params,
	});
};
// 编辑结算中心
export const configSystemDeptEditCostCenter = (params: any) => {
	return request({
		url: '/config-system-dept/edit-cost-center',
		method: 'get',
		params: params,
	});
};

export const fetchImprestListApi = (data: any) => {
	return request({
		url: '/dealer-imprest/list',
		method: 'post',
		data,
	});
};

export const exportImprestListApi = (data: any) => {
	return request({
		url: '/dealer-imprest/export-list',
		method: 'post',
		data,
		responseType: 'blob',
	});
};

export const downloadImprestRechargeTemplateApi = () => {
	return request({
		url: '/dealer-imprest/download/template',
		method: 'get',
		responseType: 'blob',
	});
};

export const importImprestRechargeTemplateApi = (params: any) => request.post('/dealer-imprest/import/list', params);

export const fetchDealerBorrowingDepositListApi = (params: any) => request.post('/config-dealer-deposit/query-special-list', params);

export const exportDealerBorrowingDepositApi = (data: any) =>
	request.post('/config-dealer-deposit/export-special-list', data, { responseType: 'blob' });

export const effectDealerBorrowingDepositApi = (params: any) => request.get('/config-controller/dealer-deposit-borrow/effect', { params });

export const createDealerBorrowingDepositApi = (params: any) => request.post('/config-dealer-deposit/save-special', params);

export const editDealerBorrowingDepositApi = (params: any) => request.post('/config-dealer-deposit/update-special', params);

export const fetchDealerBorrowingDepositConfigApi = () => request.get('/config-controller/get-specification-deposit-list');

export const commonApi = (url: string) => request.get(`/config-controller/${url}`);

export const uploadDepositAttachments = (data: any) => request.post(`/config-controller/upload-attachment`, data)

// ******************************************************平台审批负责人*******************************************************************************//

//获取审批角色列表
export const approveRoleList = (params: any) => request.get('/workflow-platform-approver-config/get-approve-role-list', { params });
//获取审批用户列表
export const approveUserList = (params: any) => request.get('/workflow-platform-approver-config/get-approve-user-list', { params });
//获取审批类型列表
export const workflowTypeList = (params: any) => request.get('/workflow-platform-approver-config/get-workflow-type-list', { params });
//获取详情
export const fetchDetail = (params: any) => request.get('/workflow-platform-approver-config/fetch-detail', { params });
//禁用
export const updateStatus = (params: any) => request.get('/workflow-platform-approver-config/update-status', { params });
//分页获取平台审批负责人列表
export const workflowPlatformApproverConfigFetchPageList = (params: any) => request.post('/workflow-platform-approver-config/fetch-page-list', params);
//提交平台审批负责人(编辑)
export const workflowPlatformApproverConfigSave = (params: any) => request.post('/workflow-platform-approver-config/save', params);
//导出列表
export const workflowPlatformApproverConfigExport = (data: any) => request.post('/workflow-platform-approver-config/export',   data, {responseType: 'blob'});
