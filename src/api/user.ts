import request from '/@/utils/request';

export const fetchUserListApi = (data: any) => request.post('/config-system-user/query-user-list', data);

export const userExport = (params: any) => request.post('/config-system-user/export-user-list', params, { responseType: 'blob' });

export const fetchAllRolesApi = (params?: any) => request.get('/config-controller/get-all-roles', { params });

export const resetPasswordApi = (params?: any) => request.get('/config-system-user/reset-password', { params });
