import request from '/@/utils/request';

export const exceptionList = (data: any) => {
	return request({
		url: '/exception/list',
		method: 'post',
		data,
	});
};
export const exceptionLine = (deptId: string, limit: number) => {
	return request({
		url: '/exception/index',
		method: 'post',
		params: { deptId, limit },
	});
};
export const exceptionTotal = (deptId: string) => {
	return request({
		url: '/exception/total',
		method: 'post',
		params: { deptId },
	});
};
export const exceptionExport = (data: any) => {
	return request({
		url: '/exception/export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
export const exceptionPhoto = (assetCode: string) => {
	return request({
		url: '/exception/photo',
		method: 'post',
		params: { assetCode, limit: 3 },
	});
};

export const fetchExceptionOrgApi = (data: any) => request.post('/exception/org-ver', data, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

export const exportExceptionOrgApi = (params: any) => request.post('/exception/org-ver/export', params, { responseType: 'blob', headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
