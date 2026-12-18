import request from '/@/utils/request';


// 计次翻新单
export const DeviceCleanRenovatePageList = (data: any) => {
    return request({
        url: '/device-count-renovate/page-list',
        method: 'post',
        data
    })
}

// 计次翻新单 导出
export const DeviceCleanRenovateExport = (data:any) => {
    return request({
        url: '/device-count-renovate/export',
        method: 'post',
        responseType:'blob',
        data
    })
}

// 计次翻新单 申请记录：type 传空查全部，0 计次翻新申请，1 延期申请
export const DeviceCleanRenovateRequisitionList = (data: any) => {
    return request({
        url: '/device-count-renovate/requisition-list',
        method: 'get',
        params:data
    })
}

// 计次翻新单 详情信息
export const DeviceCleanRenovateDetails = (data: any) => {
    return request({
        url: '/device-count-renovate/details',
        method: 'get',
        params:data
    })
}
// 计次翻新单 延期申请审批：同意则更新需完工时间，拒绝则保持不变
export const DeviceCleanRenovateDelayApprove = (params: any) => {
    return request({
        url: '/device-count-renovate/delay-approve',
        method: 'post',
        params:params
    })
}
// 计次翻新单 计次翻新申请审批：1 同意翻新 - 2 清洁包装 - 3 重新举证
export const DeviceCleanRenovateApprove = (params: any) => {
    return request({
        url: '/device-count-renovate/approve',
        method: 'post',
        params:params
    })
}


