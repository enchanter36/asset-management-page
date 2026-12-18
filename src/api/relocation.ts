import request from "/@/utils/request";
import AdvertisingPo from "/@/views/AdvertisingApplication/bo/AdvertisingPo";

//投放申请查询request.post('/put-in/apply/fetch-detail-list',param )
export const fetchDetailList = (param:any) => request({
    url: '/put-in/apply/fetch-detail-list',
    method: 'post',
    params: param,
});
//投放申请导出
export const exportAdvertising = (param:AdvertisingPo) =>  request({
    url: '/put-in/apply/export',
    method: 'post',
    params: param,
    responseType: "blob"
});
//获取投放申请关联借用合同
export const fetchContract = (code:string) => request.post('/put-in/apply/fetch-contract?code='+code );
//获取投放申请关联押金收据
export const fetchDeposit = (code:string) => request.post('/put-in/apply/fetch-deposit?code='+code );

// 投放装机单查询
export const putInApplyDeviceLoadingList = (params: any) => request.post('/put-in/apply/device-loading-list', params);
// 旧投放装机单查询
export const listEchoDeviceLoadingList= (params: any) => request.post('/list-echo/device-loading-list', params);

export const getDeptList = (params: string|null) => request({
    url: '/put-in/apply/dept-list',
    method: 'get',
    params:{id:params},
});

export const getDeptTree = (params: string|null) => request({
    url: '/put-in/apply/dept-tree',
    method: 'get',
    params:{id:params},
});
//退机申请查询.post('/put-in/apply/fetch-detail-list',param )
export const returnFetchDetailList = (param:AdvertisingPo) => request({
    url: '/return-in/apply/fetch-detail-list',
    method: 'post',
    params: param,
});
//退机导出
export const applyExport = (param:AdvertisingPo) =>  request({
    url: '/return-in/apply/export',
    method: 'post',
    params: param,
    responseType: "blob"
});

//获取战区下所有营业部E站
export const getEByRegionId = (params: string|null) => request({
    url: '/invoice/get-list-by-region-id',
    method: 'get',
    params:{regionId:params},
});