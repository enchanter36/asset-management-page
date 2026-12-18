import request from '/@/utils/request';

export const fetchFridgeCountApi = (params: any) => request.get('/data-screen/get-fridge-count', { params });

export const fetchFridgePatrolApi = (params: any) => request.get('/data-screen/get-fridge-patrol', { params });

export const fetchFridgeBrandApi = (params: any) => request.get('/frozen-managemenr/largeScreen', { params });

export const fetchFridgeListApi = (params: any) => request.get('/data-screen/get-freeze-score-list', { params });

export const fetchFridgeSalesApi = (params: any) => request.get('/data-screen/get-fridge-sales-volume', { params });

export const fetchFridgeSalesMapApi = (params: any) => request.get('/data-screen/get-fridge-sales-volume-map', { params });

export const fetchFridgeAbnormalApi = (data: any) =>
	request.post('/abnormal/large-screen/index', data, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

export const fetchFridgeCumulativeSalesApi = (params: any) => request.get('/data-screen/get-sales-volume', { params: params, loading: true });

export const fetchMapJsonApi = (params: any) => request.get('/data-screen/get-map-json', { params });

export const fetchMapJsonV2Api = (params: any) => request.get('/data-screen/get-map-json-v2', { params });

export const fetchMapDeptApi = (params: any) => request.get('/data-screen/get-map-dept', { params });

// 经营风险
export const fetchOperationalRiskApi = (params: { flag: number | null; id: number; year?: number; month?: number }) =>
	request.get('/data-screen/operational-risk', { params });

// 数量管理
export const fetchQuantityManagementApi = (params: { flag: number | null; id: number; year?: number; month?: number }) =>
	request.get('/data-screen/quantity-management', { params });

// 质量管理
export const fetchQualityManagementApi = (params: { flag: number | null; id: number; year?: number; month?: number }) =>
	request.get('/data-screen/quality-management', { params });

// 冰冻成绩单-V2
export const fetchFridgeScoreV2Api = (params: { flag: number | null; id: number; year?: number; month?: number }) =>
	request.get('/data-screen/get-freeze-score-list-v2', { params });

// 原接口保留
export const fetchDepartListApi = (params: any) => request.get('/config-controller/query-match-dept', { params });

// 资产管理
export const fetchAssetManagementApi = (params: any) => request.get('/data-screen/asset-management', { params });

export const fetchFridgeCumulativeSalesV2Api = (params: any) => request.get('/data-screen/get-sales-volume-v2', { params });
// 查询经销商
export const fetchDealerApi = (params: any) => request.get('/config-controller/query-match-dealer', { params });

// 渠道渗透率
export const fetchPenetrationRateApi = (params: any) => request.get('/data-screen/channel-penetration-rate', { params });
// 接口设备列表-导出
export const fetchDeviceListExportApi = (data) => request.post('/data-screen/export-device-list', data, { responseType: 'blob' });
// 接口设备列表
export const fetchDeviceListApi = (data: any) => request.post('/data-screen/get-device-list', data);
