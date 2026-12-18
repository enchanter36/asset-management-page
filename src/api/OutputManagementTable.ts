import request from '/@/utils/request';
// 明细列表
export const movingPinDetailList = (data: any) => {
    return request({
        url: '/moving-pin/get-moving-pin-detail-list',
        method: 'post',
        params: data
    })
}
// 汇总列表
export const movingPinSummary = (data: any) => {
    return request({
        url: '/moving-pin/get-moving-pin-summary',
        method: 'post',
        params: data
    })
}
// 汇总列表
export const movingPinSummaryV2 = (data: any) => {
    return request({
        url: '/moving-pin/get-moving-pin-summary-v2',
        method: 'post',
        params: data
    })
}

// 折线图
export const movingPinTrend = (data: any) => {
    return request({
        url: '/moving-pin/get-moving-pin-trend',
        method: 'post',
        params: data
    })
}
//汇总列表导出
export const movingPinExportMovingPinSummary = (data: any) => {
    return request({
        url: '/moving-pin/export-moving-pin-summary',
        method: 'post',
        params: data,
        responseType: "blob"
    })
}
//汇总列表导出
export const movingPinExportMovingPinSummaryV2 = (data: any) => {
    return request({
        url: '/moving-pin/export-moving-pin-summary-v2',
        method: 'post',
        params: data,
        responseType: "blob"
    })
}
//明细列表导出
export const movingPinExportMovingPinDetailList = (data: any) => {
    return request({
        url: '/moving-pin/export-moving-pin-detail-list',
        method: 'post',
        params: data,
        responseType: "blob"
    })
}