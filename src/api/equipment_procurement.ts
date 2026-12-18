import request from '/@/utils/request';
export const stockUpRequisitionList = (params: any) => request.post('/stock-up/requisition/list', params);
import PurchaseOrderPo from '/@/views/PurchaseOrder/bo/PurchaseOrderPo';
export const stockUpRequisitionDownloadTemplate = () => request.get('/stock-up/requisition/download/template', { responseType: 'blob' });
export const stockUpRequisitionQueryManufacturers = () => request.get('/config-controller/get-manufacturer');
// p品牌规格
export const stockUpRequisitionQueryBrands = () => request.get('/config-controller/ams-config-specification-brand');
export const stockUpRequisitionQueryDevSpecifications = () => request.get('/stock-up/requisition/query-dev-specifications');
export const stockUpRequisitionImportCheck = (params: any) => request.post('/stock-up/requisition/import/check', { params });
export const stockUpRequisitionImportList = (params: any) => request.post('/stock-up/requisition/import/list', params);
// 备货通知导出
export const stockUpRequisitionExport = (data: any) => {
	return request({
		url: '/stock-up/requisition/export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
// 备货列表编辑
export const requisitionEdit = (params: any) => {
	return request({
		url: '/stock-up/requisition/edit',
		method: 'get',
		params: params,
	});
};
//采购订单查询
export const getOrder = (params: PurchaseOrderPo) => request.post('/purchasing-order/order-list', params);
export const getOrderInfo = (params: any) => request.get('/purchasing-order/order-info?id=' + params);
//获取厂商
export const getManufacturer = () => request.get('/config-controller/get-manufacturer');
//获取厂商 带id
export const getManufacturerId = () => request.get('/config-controller/get-manufacturer-all');
//获取营业部
export const getDepartment = () => request.get('/config-controller/get-all-sales-department');
//获取品牌型号
export const getbrand = (reportFlag:any='') => request.get('/config-controller/ams-config-specification-brand?reportFlag='+reportFlag);
export const getSpecification = (reportFlag:any='') => request.get('/config-controller/ams-config-specification?reportFlag='+reportFlag);
// 备货通知导入年份查询
export const stockUpRequisitionYears = () => request.get('/stock-up/requisition/years');
//采购订单导出
export const orderExport = (params: PurchaseOrderPo) =>
	request({
		url: '/purchasing-order/order-export',
		method: 'post',
		data: params,
		responseType: 'blob',
	});
export const factoryOrderExport = (params: PurchaseOrderPo) =>
	request({
		url: '/purchasing-order/order-export',
		method: 'post',
		data: params,
		responseType: 'blob',
	});
//入库单
export const stockInOrder = (assetCode: any) => request.get('/purchasing-order/stock-in-order?assetCode=' + assetCode);
//发货单回显
export const invoiceOrder = (orderNum: any) => request.get('/purchasing-order/invoice-order?orderNum=' + orderNum);

export const fetchCostCenterApi = () => request.get('/purchasing-order/cost-centers');

export const factoryOptApi = (params: any) => request.post('/purchasing-order/manufacturer-operate', params);

export const fetchMapApi = () => request.get('/config-controller/get-province-city-area');
// 获取采购月份
export const purchasingOrderPurchaseMonths = () => {
    return request({
        url: '/purchasing-order/purchase-months',
        method: 'post',
        
    })
}
/**************************************************************采购备产计划模块********************************************************************/
//查询列表
export const stockUpPlanQueryList = (params: any) => request.post('/purchasing/stock-up-plan/query-list', params);
//查询已拒绝的列表
export const stockUpPlanQueryRejectList = () => request.get('/purchasing/stock-up-plan/query-reject-list');
//查询采购需求提报列表
export const stockUpPlanQueryApplyList = (params: any) => request.get('/purchasing/stock-up-plan/query-apply-list', {params});
//查询采购合同厂商
export const stockUpPlanQueryPurchaseContractList = (params: any) => request.get('/purchasing/stock-up-plan/query-purchase-contract-list', {params});
//(提交)
export const stockUpPlanSubmit = (params: any) => request.post('/purchasing/stock-up-plan/submit', params);
//(编辑)
export const stockUpPlanEdit = (params: any) => request.post('/purchasing/stock-up-plan/edit', params);
//导出列表
export const stockUpPlanExportList = (data: any) => request.post('/purchasing/stock-up-plan/export-list',   data, {responseType: 'blob'});




/**************************************************************采购发货申请********************************************************************/
//查询列表
export const shipmentQueryLList = (params: any) => request.post('/purchasing/shipment/query-list', params);
//根据取消流程id查询详情
export const shipmentQueryOneByCancelProcessId = (params: any) => request.get('/purchasing/shipment/query-one-by-cancel-process-id', {params});
//根据id查询详情
export const shipmentQueryOneById = (params: any) => request.get('/purchasing/shipment/query-one-by-id', {params});
//根据流程id查询详情
export const shipmentQueryOneByProcessId = (params: any) => request.get('/purchasing/shipment/query-one-by-process-id', {params});
//查询剩余发货数量
export const shipmentQueryRemainShipmentList = (params: any) => request.get('/purchasing/shipment/query-remain-shipment-list', {params});
//查询营业部E站
export const shipmentQueryVirtuallyList = (params: any) => request.get('/purchasing/shipment/query-virtually-list', {params});
//校验采购订单
export const shipmentCheckPurchaseOrder = (params: any) => request.get('/purchasing/shipment/check-purchase-order', {params});
//取消撤回
export const shipmentCancelRevoke = (params: any) => request.get('/purchasing/shipment/cancel-revoke', {params});

//提交
export const shipmentSubmit = (params: any) => request.post('/purchasing/shipment/submit',  params);
//导出列表
export const shipmentExportList = (data: any) => request.post('/purchasing/shipment/export-list',   data, {responseType: 'blob'});
//(取消)
export const shipmentCancel = (params: any, data: any) => {
	return request({
		url: '/purchasing/shipment/cancel',
		method: 'post',
		params: params,
		data,
	});
};


//采购发货数据保存
export const shipmentSavePurchasingShipment = (params: any, data: any) => {
	return request({
		url: '/purchasing/shipment/save-purchasing-shipment',
		method: 'post',
		params: params,
		data,
	});
};
