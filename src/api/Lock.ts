import request from '/@/utils/request';
// 获取锁机申请列表
export const deviceLockApplyFetchList = (params: any) => {
    return request({
        url: '/device-lock-apply/fetch-list',
        method: 'get',
        params: params,
        
    })
}
// 导出锁机
export const deviceLockApplyExport = (params: any) => {
    return request({
        url: '/device-lock-apply/export',
        method: 'post',
        params: params,
        responseType: "blob"
    })
}
// 创建锁机申请
export const deviceLockApplyCreate = (data: any) => {
    return request({
        url: '/device-lock-apply/create',
        method: 'post',
        data
    })
}
// 创建解锁申请
export const deviceLockApplyCreateUnlock = (data: any) => {
    return request({
        url: '/device-lock-apply/create-unlock',
        method: 'post',
        data
    })
}
// 解锁设备
export const deviceLockApplyUnlock = (params: any) => {
    return request({
        url: '/device-lock-apply/unlock',
        method: 'post',
        params: params,
    })
}
// 锁机申请列表 根据 id 获取详情
export const deviceLockApplyFetchDetail = (params: any) => {
    return request({
        url: '/device-lock-apply/fetch-detail',
        method: 'get',
        params: params,
        
    })
}
// 锁机申请列表 根据 设备条码 获取详情
export const deviceLockApplyFetchDetailByAssetCode = (params: any) => {
    return request({
        url: '/device-lock-apply/fetch-detail-by-assetCode',
        method: 'get',
        params: params,
        
    })
}
// 锁机申请列表 根据流程实例 id 获取详情
export const deviceLockApplyFetchDetailByPid = (params: any) => {
    return request({
        url: '/device-lock-apply/fetch-detail-by-pid',
        method: 'get',
        params: params,
        
    })
}
// 是否锁机中校验
export const deviceLockApplyCheck = (params: any) => {
    return request({
        url: '/device-lock-apply/check',
        method: 'get',
        params: params,
        
    })
}