import request from '/@/utils/request';

export const fetchSummaryListApi = (data: any) => request.post('/put-in-management-report/summary-list', null, { params: data });

export const summaryListExportApi = (data: any) => request.post('/put-in-management-report/summary-list-export', null, { params: data, responseType: 'blob' });

export const downloadSummaryListSampleApi = () => request.get('/put-in-management-report/download/template', { responseType: 'blob' });

export const fetchInvestDetailListApi = (data: any) => request.post('/put-in-management-report/detail-list', null, { params: data });

export const investDetailExportApi = (data: any) => request.post('/put-in-management-report/detail-list-export', null, { params: data, responseType: 'blob' });

export const investChartApi = (data: any) => request.post('/put-in-management-report/month-accumulation-charts', null, { params: data });

export const threeChartApi = (data: any) => request.post('/put-in-management-report/trend-charts', null, { params: data });
