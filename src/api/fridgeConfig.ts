import request from '/@/utils/request';

export const fetchFridgeModelListApi = (params: any) => request.post('/config-controller/fetch-specification-brand-page-list', params);

export const exportFridgeModelList = (params: any) => request.post('/config-controller/export-specification-brand', params, { responseType: 'blob' });

export const fetchBrandListApi = () => request.get('/config-controller/ams-config-brand');

export const fetchTypeListApi = () => request.get('/config-controller/get-all-cabinet-type');

export const fetchSpecificationListApi = () => request.get('/config-controller/ams-config-specification');

export const fetchDeviceTypeListApi = () => request.get('/config-controller/get-all-device-type');

export const createFridgeModelApi = (params: any) => request.post('/config-controller/create-specification-brand', params);
export const editFridgeModelApi = (params: any) => request.post('/config-controller/edit-specification-brand', params);

export const uploadFridgeModelPicsApi = (data: any) => request.post(`/config-controller/upload-attachment`, data);

export const fetchFridgeModelPriceListApi = (params: any) => request.post('/config-controller/fetch-specification-price-page-list', params);

export const exportFridgeModelPriceListApi = (params: any) => request.post('/config-controller/export-specification-price', params, { responseType: 'blob' });

export const fetchManufacturerListApi = () => request.get('/config-controller/get-manufacturer');

export const fetchVersionListApi = () => request.get('/config-controller/get-all-version');

export const setDisableApi = (params: any) => request.get(`/config-controller/specification-price-disable`, { params });

export const createFridgeModelPriceApi = (params: any) => request.post('/config-controller/save-specification-price', params);

export const fetchManuFridgeFacturerListApi = (params: any) => request.post('/config-controller/fetch-manufacturer-page-list', params);

export const exportManuFridgeFacturerListApi = (params: any) => request.post('/config-controller/export-manufacturer', params, { responseType: 'blob' });

export const setManuFridgeFacturerDisableApi = (params: any) => request.get(`/config-controller/manufacturer-disable`, { params });

export const createManuFridgeFacturerApi = (params: any) => request.post('/config-controller/save-manufacturer', params);