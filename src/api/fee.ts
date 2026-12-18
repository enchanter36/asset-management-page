import request from '/@/utils/request';

export const fetchFeeListApi = (data: any) => request.post('/expense-statement/list', data);

export const fetchPayerByTypeApi = (params?: any) => request.get('/expense-statement/get-payer-by-type', { params });

export const feeListExportApi = (data: any) => request.post('/expense-statement/export-list', data, { responseType: 'blob' });

export const downloadFeePdfApi = (id: any) => request.get(`/expense-statement/download-pdf?id=${id}`);

export const uploadReceiptPdfApi = () => request.post('/expense-statement/upload-invoice');

export const updateFeeFormApi = (params?: any) => request.get('/expense-statement/adjust-item', { params });

export const confirmFeeApi = (params?: any) => request.get('/expense-statement/confirm', { params });

export const confirmInvoiceApi = (params?: any) => request.get('/expense-statement/invoice-confirm', { params });

export const confirmApprovalApi = (params?: any) => request.get('/expense-statement/approval-confirm', { params });