
import request from '/@/utils/request';
export const frozenList = (data: any) => {
    return request({
        url: '/frozen-managemenr/list',
        method: 'get',
        params: data
    })
}
export const frozenTitles = (data: any) => {
    return request({
        url: '/frozen-managemenr/titles',
        method: 'get',
        params: data

    })
}
export const frozenExport = (data: any) => {
    return request({
        url: '/frozen-managemenr/export',
        method: 'get',
        params: data,
        responseType: "blob"
    })
}
