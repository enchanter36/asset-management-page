import request from "/@/utils/request";
// 获取寻访盘点记录列表
export const deviceStocktakingFetchPageList = (data: any) => {
	return request({
		url: '/device-stocktaking/fetch-page-list',
		method: 'post',
		data,
	});
};
// 导出寻访盘点记录列表
export const deviceStocktakingExport = (data: any) => {
	return request({
		url: '/device-stocktaking/export',
		method: 'post',
		data,
		responseType: 'blob',
	});
};