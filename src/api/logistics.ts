import request from "/@/utils/request";
import RequestPo from "/@/views/RepairRequest/bo/RequestPo";
import AdvertisingPo from "/@/views/AdvertisingApplication/bo/AdvertisingPo";


//维修申请列表查询
export const requestList = (data:RequestPo) => request({
    url: '/maintenance-request/list',
    method: 'post',
    data,
});

//维修申请列表导出
export const requestExport = (data:RequestPo) =>  request({
    url: '/maintenance-request/export',
    method: 'post',
    data,
    responseType: "blob"
});

//维修申请详情基础信息
export const basicInformation = (id:string) => request({
    url: '/maintenance-request/basic-information',
    method: 'get',
    params:{id},
});
//
export const attachment = (repairId:string) => request({
    url: '/maintenance-request/attachment',
    method: 'get',
    params:{repairId},
});
//在店维修单查询

export const repairOrder = (data:any) => request({
    url: '/in-store-repair-order/list',
    method: 'post',
    data,
});

//申请关联维修工单
export const associationOrder = (repairId:string) => request({
    url: '/maintenance-request/association-order',
    method: 'get',
    params:{repairId},
});
//维修单导出
export const repairOrderExport = (data:any) =>  request({
    url: '/in-store-repair-order/export',
    method: 'post',
    data,
    responseType: "blob"
});
//维修单详情
export const repairOrderDetails = (id:any) =>  request({
    url: '/in-store-repair-order/details',
    method: 'get',
    params:{id}
});
//详情客户信息
export const fetchCustomerInformation = (id:any) =>  request({
    url: '/in-store-repair-order/fetch-customer-information',
    method: 'get',
    params:{id}
});
//详情设备信息
export const fetchDeviceInformation = (id:any) =>  request({
    url: '/asset-management/in-store-repair-order/fetch-device-information',
    method: 'get',
    params:{id}
});