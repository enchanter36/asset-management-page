import request from "/@/utils/request";


export const abnormalList = (data: any) => {
    return request({
        url: '/abnormal/list',
        method: 'post',
        data
    })
}
export const abnormalLine = (deptId:string,limit:number) => {
    return request({
        url: '/abnormal/index',
        method: 'post',
        params:{deptId,limit}
    })
}
export const abnormalTotal = (deptId:string) => {
    return request({
        url: '/abnormal/total',
        method: 'post',
        params:{deptId}
    })
}
export const abnormalExport = (data: any) => {
    return request({
        url: '/abnormal/export',
        method: 'post',
        data,
        responseType: "blob"
    })
}

