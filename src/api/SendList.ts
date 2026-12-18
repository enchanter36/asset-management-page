import request from '/@/utils/request';
// 获取投放申请预约单派单
export const putInApplyOrderList = (params: any) => {
    return request({
        url: '/put-in/apply-order/list',
        method: 'get',
        params: params,
        
    })
}
// 导出投放申请预约单派单
export const PutInApplyOrderExport = (params: any) => {
    return request({
        url: '/put-in/apply-order/export',
        method: 'post',
        params: params,
        responseType: "blob"
    })
}
// 置顶预约单
export const putInApplyOrderSetTop = (params: any) => {
    return request({
        url: '/put-in/apply-order/set-top',
        method: 'post',
        params: params,
    })
}
// 取消置顶预约单
export const putInApplyOrderCancelTop = (params: any) => {
    return request({
        url: '/put-in/apply-order/cancel-top',
        method: 'post',
        params: params,
    })
}
// 模糊查询 E 站列表
export const putInApplyOrderWarehouses = (params: any) => {
    return request({
        url: '/put-in/apply-order/warehouses',
        method: 'get',
        params: params,
        
    })
}
// 模糊查询投放列表
export const putInApplyOrderPutInList = (params: any) => {
    return request({
        url: '/put-in/apply-order/put-in-list',
        method: 'get',
        params: params,
        
    })
}
// 模糊查询客户列表
export const putInApplyOrderCustomers = (params: any) => {
    return request({
        url: '/put-in/apply-order/customers',
        method: 'get',
        params: params,
        // loading: true
        
    })
}
// 获取省市区树形结构
export const putInApplyOrderAreasTree = () => {
    return request({
        url: '/put-in/apply-order/areas-tree',
        method: 'get',
        
    })
}