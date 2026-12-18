import request from '/@/utils/request';

// 清洁包装
export const DeviceCleanPackingPageList = (data: any) => {
    return request({
        url: '/device-clean-packing/page-list',
        method: 'post',
        data
    })
}

// 清洁包装 导出
export const DeviceCleanPackingExport = (data:any) => {
    return request({
        url: '/device-clean-packing/export',
        method: 'post',
        responseType:'blob',
        data
    })
}
// 清洁包装 详情信息
export const DeviceCleanPackingDetails = (data: any) => {
    return request({
        url: '/device-clean-packing/details',
        method: 'get',
        params:data
    })
}
// 清洁包装 延期申请记录
export const DeviceCleanPackingDelayRequisitionList = (data: any) => {
    return request({
        url: '/device-clean-packing/delay-requisition-list',
        method: 'get',
        params:data
    })
}

// 清洁包装 延期申请审批：同意则更新需完工时间，拒绝则保持不变
export const DeviceCleanPackingDelayApprove = (data: any) => {
    return request({
        url: '/device-clean-packing/delay-approve',
        method: 'post',
        params:data
    })
}