import request from '/@/utils/request';
//分页获取待办
export const toDoCenterFetchList = (params:any) => {
    return request({
        url: '/to-do/center/fetch-list',
        method: 'post',
        params: params,
    })
}
//入库确认
export const toDoCenterConfirm = (data:any) => {
    return request({
        url: '/to-do/center/confirm',
        method: 'post',
        data,
    })
}
// 同意待办
export const toDoCenterPass= (params:any) => {
    return request({
        url: '/to-do/center/pass',
        method: 'post',
        params: params,
        loading: true
    })
}
// 驳回待办
export const toDoCenterReject= (params:any) => {
    return request({
        url: '/to-do/center/reject',
        method: 'post',
        params: params,
    })
}