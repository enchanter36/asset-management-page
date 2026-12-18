import request from '/@/utils/request';
import RequestPo from '/@/views/RepairRequest/bo/RequestPo';

export const inventorySummary = (params: any) => {
	request({
		url: '/check-management-report/summary-list',
		method: 'post',
		params,
	});
}
export const inventorySummaryExport = (params: any) => {
	request({
		url: '/check-management-report/summary-list-export',
		method: 'post',
		params,
		responseType: 'blob',
	});
}
export const inventoryDetailExport = (params: any) => {
	request({ 
		url: '/check-management-report/detail-list-export',
		method: 'post',
		params,
		responseType: 'blob',
	});
}
export const inventoryDetail = (params: any) => {
	request({
		url: '/check-management-report/detail-list',
		method: 'post',
		params,
	});
}

