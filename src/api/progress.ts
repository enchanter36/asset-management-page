import request from '/@/utils/request';

export const fetchAllPlansApi = () => request.get('/produce/plan-all');

export const fetchScheduleApi = (params: any) => request.get('/produce/production-schedule', { params });

export const fetchPlanDetailApi = (params?: any) => request.get('/produce/production-plan-detail', { params });

export const fetchProduceCurveApi = (params?: any) => request.get('/produce/curve', { params });

export const fetchProgressTableApi = (params?: any) => request.get('/produce/list', { params });

export const fetchDetailsApi = (params?: any) => request.get('/produce/schedule-details', { params });

export const exportProduceApi = (params?: any) => request.get('/produce/export-excel', { params, responseType: 'blob' });

export const downloadTemplateApi = () => request.get('/produce/download/template', { responseType: 'blob' });

export const fetchDoorScheduleApi = (params: any) => request.get('/door/production-schedule', { params });

export const fetchDoorPlanDetailApi = (params?: any) => request.get('/door/production-plan-detail', { params });

export const fetchDoorProduceCurveApi = (params?: any) => request.get('/door/curve', { params });

export const fetchDoorProgressTableApi = (params?: any) => {
	if (params.producer) delete params.producer;
	if (params.manufacturerName) delete params.manufacturerName;
	return request.get('/door/list', { params });
};

export const fetchDoorDetailsApi = (params?: any) => request.get('/door/schedule-details', { params });

export const exportDoorProduceApi = (params?: any) => request.get('/door/export-excel', { params, responseType: 'blob' });

export const downloadDoorTemplateApi = () => request.get('/door/download/template', { responseType: 'blob' });

export const fetchAllBrandApi = () => request.get('/door/get-breand');
