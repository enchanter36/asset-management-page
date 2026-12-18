import request from '/@/utils/request';
// 资产列表
export const listEchoAssetList = (data: any) => {
    return request({
        url: '/list-echo/asset-list',
        method: 'post',
        data
    })
}
// 资产列表导出
export const listEchoAssetListExport = (data: any) => {
    return request({
        url: '/list-echo/asset-list-export',
        method: 'post',
        data,
        responseType: "blob"
    })
}
// 资产列表-新需求
export const listEchoAssetListNews = (data: any) => {
    return request({
        url: '/list-echo/asset-list-new',
        method: 'post',
        data
    })
}
// 资产列表导出-新需求
export const listEchoAssetListExportNews = (data: any) => {
    return request({
        url: '/list-echo/asset-list-export-new',
        method: 'post',
        data,
        responseType: "blob"
    })
}
// 查询子级组织集合
export const configControllerGetSubdivision = (params: any) => {
    return request({
        url: '/config-controller/get-subdivision',
        method: 'get',
        params: params,
    })
}
// 采购订单年份
export const listEchoPurchaseOrderYear = () => {
    return request({
        url: '/list-echo/purchase-order-year',
        method: 'get',
    })
}
// 资产列表-新需求-结算中心列表
export const listEchoSettlementCenterList = () => {
    return request({
        url: '/list-echo/settlement-center-list',
        method: 'post'
    })
}