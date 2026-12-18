import request from "/@/utils/request";

//获取设备主信息
export const fetchAssetBaseInfo = (assetCode: string) => request({
    url: '/device-details-controller/fetch-asset-base-info',
    method: 'get',
    params:{assetCode},
});

//设备状态信息
export const fetchAssetInfo = (assetCode: string) => request({
    url: '/device-details-controller/fetch-asset-info',
    method: 'get',
    params:{assetCode},
});
//照片上传信息 （日历）
export const imageRecognition = (assetCode: string,dateTime:string) => request({
    url: '/device-details-controller/image-recognition',
    method: 'get',
    params:{assetCode,dateTime},
});
//照片图像分析
export const smartDevicePhotoPosition = (assetCode: string,dateTime:string,status:any) => request({
    url: '/device-details-controller/smart-device-photo-position',
    method: 'get',
    params:{assetCode,dateTime,status},
});
//指标数据
export const indicatorDetails = (assetCode: string,dateTime:string) => request({
    url: '/device-details-controller/indicator-details',
    method: 'get',
    params:{assetCode,dateTime},
});
//指标趋势
export const indicatorIndex = (assetCode: string,dateTime:string) => request({
    url: '/device-details-controller/indicator-index',
    method: 'get',
    params:{assetCode,dateTime},
});
//销售管理
export const salesManagement = (params:any) => request({
    url: '/device-details-controller/salesManagement',
    method: 'get',
    params:params,
});
//销售管理折线图
export const salesTrend = (params:any) => request({
    url: '/device-details-controller/salesTrend',
    method: 'get',
    params:params,
});
//陈列管理详情
export const smartDevicePhotoPositionCk = (params:any) => request({
    url: 'device-details-controller/smart-device-photo-position-ck',
    method: 'get',
    params:params,
});
export const temperatureRecords = (assetCode: string,limie:any) => request({
    url: '/device-details-controller/temperatureRecords',
    method: 'get',
    params:{assetCode,limie},
});
export const processTracking = (assetCode: string) => request({
    url: '/device-details-controller/processTracking',
    method: 'get',
    params:{assetCode},
});
//巡访记录
export const visitRecord = (assetCode: string) => request({
    url: '/device-details-controller/visit-record',
    method: 'get',
    params:{assetCode},
});
