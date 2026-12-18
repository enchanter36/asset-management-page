import request from '/@/utils/request';
// 分页获取投放申请
export const relocationApplyFetchDetailList = (params: any) => {
    return request({
        url: '/relocation/apply/fetch-detail-list',
        method: 'post',
        params: params
    })
}
// 导出投放申请
export const relocationApplyExport = (params: any) => {
    return request({
        url: '/relocation/apply/export',
        method: 'post',
        params: params,
        responseType: "blob"
    })
}