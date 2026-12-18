import request from '/@/utils/request';

export const fetchOrderListApi = (params: any) => request.post('/purchasing-order/query-order-list', params);

export const exportOrderApi = (params: any) => request.post('/purchasing-order/export-order-list', params, { responseType: 'blob' });

export const fetchApplyListApi = (params: any) => request.post('/purchasing/requisition/list-v2', params);

export const exportApplyApi = (params: any) => request.post('/purchasing/requisition/export-v2', params, { responseType: 'blob' });

export const calculateOrderNumApi = (params: any) => request.post('/purchasing/requisition/calculate-order-num', params);

export const createOrderApi = (params: any) => request.post('/purchasing/requisition/create-order', params);

export const confirmCancelApi = (params: any) => request.post('/purchasing-order/cancel', params);

export const withdrawCancelApi = (params: any) => request.post('/purchasing-order/cancel-withdraw', params);

export const retryErpPushApi = () => request.post('/purchasing-order/retry-erp-push');

export const fetchErpPushRetryCountApi = () => request.get('/purchasing-order/erp-push-retry-count');

export const fetchOrderDetailApi = (params: any) => request.post(`/purchasing-order/query-order-info?id=${params}`);
