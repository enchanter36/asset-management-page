import { AxiosRequestConfig } from 'axios';
import request from '/@/utils/request';
import ListEchoQueryParam from '/@/pojo/ListEchoQueryParam';
import RequestPo from '/@/views/RepairRequest/bo/RequestPo';
export const cgsqList = (data: any) => request.post('/purchasing/requisition/list', data);

export const changshang = () => request.get('/config-controller/get-manufacturer');
export const fetchEshopInfoApi = () => request.get('/config-controller/get-e-station-info');
export const pinpai = () => request.get('/config-controller/ams-config-specification-brand');
export const guige = () => request.get('/stock-up/requisition/query-dev-specifications');
// 仓库列表
// export const warehouselist = (params: any) => request.get('/warehouse/manage/list', { params });
export const warehouselist = (data: any) => {
	return request({
		url: '/warehouse/manage/list',
		method: 'post',
		data
	});
};
// 仓库管理导出
export const warehouseManageExportList = (data: any) => {
	return request({
		url: '/warehouse/manage/export-list',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
export const exportDistances = (data: any) => {
	return request({
		url: '/warehouse/manage/export-distances',
		method: 'get',
		params: data,
		responseType: 'blob',
	});
};
export const exportPrices = (data: any) => {
	return request({
		url: '/warehouse/manage/export-prices',
		method: 'get',
		params: data,
		responseType: 'blob',
	});
};
export const exportVirtuallyList = (data: any) => {
	return request({
		url: '/warehouse/manage/export-virtually-list',
		method: 'get',
		params: data,
		responseType: 'blob',
	});
};

// 分库查询
export const getListVirtually = (params: any) => request.get('/warehouse/manage/getListVirtually', { params });
// 合约明细
export const getListContract = (params: any) => request.get('/warehouse/manage/getListContract', { params });
export const xiangqing = (data: any) =>
	request({
		url: '/purchasing/requisition/details-list',
		method: 'post',
		data,
	});
export const schedule = (id: string) =>
	request({
		url: '/purchasing/requisition/details-schedules',
		method: 'get',
		params: { id },
	});

export const requisitionListExport = (data: any) =>
	request({
		url: '/purchasing/requisition/datails-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});
//详情信息
export const xiangxinxi = (params: any) => request.get('/purchasing/requisition/requisition-detail', { params });

export const getAllDepartmentsByRegion = (regionId: any) => {
	return request({
		url: '/config-controller/get-all-departments-by-region',
		method: 'get',
		params: regionId ? { regionId } : {},
	});
};

// 采购申请-详情-编辑按钮
export const xiangqingbianji = (params: any) => {
	return request({
		url: '/purchasing/requisition/update-detail-applications-num',
		method: 'post',
		params: params,
	});
};
// 采购申请-详情-撤回按钮
// export const xiangqingchehui = (params: any) => request.post('/purchasing/requisition/withdraw-order-detail', params);
export const xiangqingchehui = (params: any) => {
	return request({
		url: '/purchasing/requisition/withdraw-order-detail',
		method: 'post',
		params: params,
	});
};
export const shangchuan = (params: any) => request.post('/purchasing/requisition/import/save-data', params);
// 入库单查询
export const Inboundlist = (params: any) => request.post('/list-echo/stock-in-list', params);
// 退机单查询
export const Returnorderlist = (params: any) => request.post('/list-echo/device-return-list', params);
// 出库单查询
export const Outboundorderlist = (params: any) => request.post('/list-echo/stock-out-list', params);
// 装机单查询
export const Installedmachinelist = (params: any) => request.post('/list-echo/device-loading-list', params);
// 采购申请列表导出
export const stockUpRequisitionExport = (data: any) => {
	return request({
		url: '/purchasing/requisition/export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
export const download = () => {
	return request({
		url: '/purchasing/requisition/download/template',
		method: 'post',
		responseType: 'blob',
	});
};
export const stockUpRequisitionImportList = (params: any, data: any) => {
	return request({
		url: '/purchasing/requisition/import/save-data',
		method: 'post',
		params: params,
		data,
	});
};
// 入库单导出
export const InboundlistExport = (data: any) => {
	return request({
		url: '/list-echo/stock-in-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
// 装机单导出
export const InstalledmachinelistExport = (data: any) => {
	return request({
		url: '/list-echo/device-loading-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
// 出库单导出
export const OutboundorderlistExport = (data: any) => {
	return request({
		url: '/list-echo/stock-out-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
// 退机单导出
export const ReturnorderExport = (data: any) => {
	return request({
		url: '/list-echo/device-return-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
// 调拨单
export const deviceAllocationList = (data: any) => {
	return request({
		url: '/list-echo/device-allocation-list',
		method: 'post',
		data,
	});
};
// 退机单导出
export const deviceAllocationListExport = (data: any) => {
	return request({
		url: '/list-echo/device-allocation-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
// 下载划拨导入模板
// export const stockUpRequisitionDownloadTemplate = () => request.get('/asset-management/template/file/download', { responseType: "blob"} );
export const stockUpRequisitionDownloadTemplate = () => {
	return request({
		url: '/template/file/download',
		method: 'get',
		responseType: 'blob',
	});
};
// 已审批接口
export const Approved = (params: any) => request.get('approval/fetch-finished-list', { params });
// 已发起
export const Initiated = (params: any) => request.get('approval/fetch-own-list', { params });
// 待审批
export const Pendingapproval = (params: any) => request.get('approval/fetch-todo-list', { params });
// 划拨单查询
// export const huabolist = (params: any) => request.post('/allotment/apply/fetch-list', params);
export const huabolist = (data: any) => {
	return request({
		url: '/allotment/apply/fetch-list',
		method: 'post',
		data,
	});
};
// 战区列表
export const daqulist = () => {
	return request({
		url: '/allotment/apply/fetch-region-list',
		method: 'post',
	});
};
export const newDaqulist = () => {
	return request({
		url: '/config-controller/get-all-sales-region',
		method: 'get',
	});
};
// 营业部
export const yingyebulist = (params: any) => {
	return request({
		url: '/allotment/apply/fetch-dept-list',
		method: 'post',
		params: params,
	});
};
// 全部数量
export const quanbulist = (params: any) => {
	return request({
		url: '/allotment/apply/fetch-device-count-by-department-id',
		method: 'get',
		params: params,
	});
};
// 组织列表
export const zuzhilist = (params: any) => {
	return request({
		url: '/allotment/apply/fetch-office-list',
		method: 'post',
		params: params,
	});
};
// 选择完组织点击确认
export const zuzhiqueren = (params: any) => request.get('/allotment/apply/fetch-device-count-by-office-ids', { params });
// 点击设备获取列表
export const shebeilist = (params: any) => {
	return request({
		url: '/allotment/apply/fetch-device-list',
		method: 'post',
		params: params,
	});
};
// 点击业代获取列表
export const yedailist = (params: any) => {
	return request({
		url: '/allotment/apply/fetch-agent-list',
		method: 'post',
		params: params,
	});
};
// 划拨详情
export const huaboxiangqing = (params: any) => {
	return request({
		url: '/allotment/apply/detail',
		method: 'post',
		params: params,
	});
};
// 划拨设备明细
export const huabomingxi = (data: any) => {
	return request({
		url: '/allotment/apply/fetch-device-detail-list',
		method: 'post',
		data,
	});
};
// 结算中心列表
export const depositManagementCostCenterList = () => {
	return request({
		url: '/deposit-management/cost-center-list',
		method: 'post',
	});
};
// 选择完业代点击确认
export const yedaiqueren1 = (params: any) => request.get('/allotment/apply/fetch-device-count-by-agent-id', { params });
// 审批中心同意
export const shenpitongyi = (params: any) => {
	return request({
		url: '/approval/pass',
		method: 'post',
		params: params,
	});
};
// 审批拒绝申请
export const jujue = (params: any) => {
	return request({
		url: '/approval/reject',
		method: 'post',
		params: params,
	});
};
// 审批驳回申请
export const bohui = (params: any) => {
	return request({
		url: '/approval/return',
		method: 'post',
		params: params,
	});
};
// 获取可驳回节点列表
export const approvalReturnNodeList = (params: any) => {
	return request({
		url: '/approval/return-node-list',
		method: 'post',
		params: params,
	});
};

// 审批历史
export const shenpilishi = (params: any) => {
	return request({
		url: '/allocation/requests/approval-history',
		method: 'get',
		params: params,
	});
};
//获取投放申请详情通过流程实例id
export const fetchDetailByPid = (procInsId: any) => {
	return request({
		url: '/put-in/apply/fetch-detail-by-pid',
		method: 'get',
		params: { procInsId },
	});
};
//获取投放申请详情通过流程实例id 退机
export const returnInApplyFetchDetailByPid = (procInsId: any) => {
	return request({
		url: '/return-in/apply/fetch-detail-by-pid',
		method: 'get',
		params: { procInsId },
	});
};
// 根据流程实例 id 获取锁机解锁详情
export const approvalFetchLockDetailByPid = (processId: any) => {
	return request({
		url: '/approval/fetch-lock-detail-by-pid',
		method: 'get',
		params: { processId },
	});
};

// 导入文件删除当前行数据
export const shanchu1 = (params: any) => {
	return request({
		url: '/allotment/apply/delete-row',
		method: 'post',
		params: params,
	});
};
// 提交申请
// export const tijiaoshenqing1 = (params: any) => {
//     return request({
//         url: '/allotment/apply/create',
//         method: 'post',
//         params: params,
//     })
// }
export const tijiaoshenqing1 = (data: any) => request.post('/allotment/apply/create', data);
// 划拨单导出
export const huaboExport = (data: any) => {
	return request({
		url: '/allotment/apply/export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};
//发货单查询
export const getInvoiceList = (params: any) =>
	request({
		url: '/invoice/list',
		method: 'get',
		params,
	});
export const getInvoiceInfo = (invoiceNo: any) =>
	request({
		url: '/invoice/list-info?invoiceNo=' + invoiceNo,
		method: 'get',
	});
export const getInvoiceDetail = (invoiceId: any) =>
	request({
		url: '/invoice/list-detail?invoiceId=' + invoiceId,
		method: 'get',
	});
export const invoiceExport = (params: any) =>
	request({
		url: '/invoice/export-list',
		method: 'get',
		params,
		responseType: 'blob',
	});
//查询采购申请所有已经存在年月
export const purchasingRequisitionFetchPurchaseMonth = () =>
	request({
		url: '/purchasing/requisition/fetch-purchase-month',
		method: 'get',
	});
//检测单查询
export const deviceCheckList = (data: ListEchoQueryParam) =>
	request({
		url: '/list-echo/device-check-list',
		method: 'post',
		data,
	});
//检测单导出
export const deviceCheckListExport = (data: ListEchoQueryParam) =>
	request({
		url: '/list-echo/device-check-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});
//检测单详情
export const deviceCheckOrderDetail = (id: string) =>
	request({
		url: '/list-echo/device-check-order-detail',
		method: 'post',
		params: { id },
	});

//清洁包装单查询
export const deviceCleanPackingList = (data: ListEchoQueryParam) =>
	request({
		url: '/list-echo/device-clean-packing-list',
		method: 'post',
		data,
	});
//清洁包装单导出
export const deviceCleanPackingListExport = (data: ListEchoQueryParam) =>
	request({
		url: '/list-echo/device-clean-packing-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});
//清洁包装单详情
export const deviceCleanPackingDetail = (id: string) =>
	request({
		url: '/list-echo/device-clean-packing-detail',
		method: 'post',
		params: { id },
	});

//外观翻新单查询
export const deviceRenovateList = (data: ListEchoQueryParam) =>
	request({
		url: '/list-echo/device-renovate-list',
		method: 'post',
		data,
	});
//外观翻新单导出
export const deviceRenovateListExport = (data: ListEchoQueryParam) =>
	request({
		url: '/list-echo/device-renovate-list-export',
		method: 'post',
		data,
		responseType: 'blob',
	});
//外观翻新单详情
export const deviceRenovateDetail = (id: string) =>
	request({
		url: '/list-echo/device-renovate-detail',
		method: 'post',
		params: { id },
	});
//押金收据查询
export const depositReceiptList = (data: any) =>
	request({
		url: '/deposit-receipt-details/list',
		method: 'post',
		data: data,
	});
//押金收据导出
export const depositReceiptListExport = (data: ListEchoQueryParam) =>
	request({
		url: '/deposit-receipt-details/export',
		method: 'post',
		data,
		responseType: 'blob',
	});

export const fetchAllUnshippedApi = (params: { detailId: any }) =>
	request({
		url: '/purchasing/requisition/fetch-un-delivered-order',
		method: 'get',
		params,
	});

export const fetchWareHouseApi = (params: any) =>
	request({
		url: '/purchasing/requisition/fetch-virtual-warehouse',
		method: 'get',
		params,
	});

export const changeOrderApi = (data: any, latestArrivalDate: any, virtuallyId: any) =>
	request({
		url: `/purchasing/requisition/update-orders?latestArrivalDate=${latestArrivalDate}&virtuallyId=${virtuallyId}`,
		method: 'post',
		data,
	});

export const widthdrawOrderApi = (data: any) =>
	request({
		url: `/purchasing/requisition/withdraw-orders`,
		method: 'post',
		data,
	});
export const depositReceiptDetailsRefundReason = (params: any) =>
	request({
		url: '/deposit-receipt-details/refund-reason',
		method: 'post',
		params,
	});
export const fetchCascader = (data: any) => request.post('/config-controller/get-subdivisions', data);

export const fetchAbnormalOrgApi = (data: any) => request.post('/abnormal/org-ver', data, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

export const exportAbnormalOrgApi = (params: any) => request.post('/abnormal/org-ver/export', params, { responseType: 'blob', headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

export const fetchSingleCascader = (params: any) => request.get('/config-controller/get-subdivision', { params });

export const fetchInspectListApi = (params?: any) => request.get('/config-controller/query-appearance-inspect-list', { params });
