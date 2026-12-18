import request from '/@/utils/request';


// 回库检测单
export const DeviceReturnCheckPageList = (data: any) => {
    return request({
        url: '/device-return-check/page-list',
        method: 'post',
        data
    })
}

// 回库检测单 导出
export const DeviceReturnCheckExport = (data:any) => {
    return request({
        url: '/device-return-check/export',
        method: 'post',
        responseType:'blob',
        data
    })
}