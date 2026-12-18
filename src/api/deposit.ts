import request from '/@/utils/request';

export const fetchDepositListApi = (data: any) => request.post('/deposit-management/list', data);

export const fetchCostCenterListApi = (data?: any) => request.post('/deposit-management/cost-center-list', data);

export const fetchRechargeApi = (params?: any) =>
	request.post('/deposit-management/recharget-list', params, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

export const RechargeApi = (params?: any) =>
	request.post('/deposit-management/recharget', params, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

export const downloadDepositTemplate = () =>
	request({
		url: '/deposit-receipt-details/download/template',
		method: 'post',
		responseType: 'blob',
	});
export const depositSave = (data: Array<any>) =>
	request({
		url: '/deposit-receipt-details/import/save-data',
		method: 'post',
		data,
	});

export const fetchDefaultDepositApi = (params?: any) => request.get('/config-dealer-deposit/query-default-list', { params });

export const exportDefaultDepositApi = (params?: any) => request.get('/config-dealer-deposit/export-default-list', { params, responseType: 'blob' });

export const saveDefaultDepositApi = (params?: any) => request.post('/config-dealer-deposit/save-default', params);

export const editDefaultDepositApi = (params?: any) => request.post('/config-dealer-deposit/update-default', params);

export const fetchDepositWeightApi = (params?: any) => request.get('/config-dealer-deposit/query-weight', { params });

export const createDepositWeightApi = (params?: any) => request.post('/config-dealer-deposit/save-weight', params);

export const fetchSpecialDepositDetailApi = (params?: any) => request.get('/config-dealer-deposit/query-special-detail', { params });

export const specialEffectApi = (params?: any) => request.get('/config-dealer-deposit/special-effect', { params });

export const expireSpecialEffectApi = (params?: any) => request.get('/config-dealer-deposit/special-expire', { params });

// 退押信息
export const returnDepositInfo = (params: any) => {
	return request({
		url: '/deposit-receipt-details/return-deposit-info',
		method: 'get',
		params: params,
	});
};


// 提交重新退押审批流
export const restartApproveSubmit = (data: any) => {
	return request({
		url: '/deposit-receipt-details/restart-approve-submit',
		method: 'post',
		data
	});
};

// 重新退押审批流信息
export const restartApproveInfo = (params: any) => {
	return request({
		url: '/deposit-receipt-details/restart-approve-info',
		method: 'get',
		params: params
	});
};

// 退押重试
export const refundRetry = (data: any) => {
	return request({
		url: '/deposit-receipt-details/refund-retry',
		method: 'post',
		params:data
	});
};