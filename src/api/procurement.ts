import request from '/@/utils/request';

export const transQueryList = (data: any) => {
    return request({
        url: '/purchasing/trans/query-list',
        method: 'post',
        data
    })
}
export const transExportList = (data: any) => {
    return request({
        url: '/purchasing/trans/export-list',
        method: 'post',
        data,
        responseType: 'blob',
    })
}
export const transSubmitInfo = (data:Array<any>) => {
    return request({
        url: '/purchasing/trans/query-submit-init-info-by-apply-ids',
        method: 'post',
        data
    })
}
export const transSubmit = (data: any) => {
    return request({
        url: '/purchasing/trans/submit',
        method: 'post',
        data
    })
}
export const transCancel = (transId: any) => {
    return request({
        url: '/purchasing/trans/cancel',
        method: 'get',
        params:{transId}
    })
}
export const transDetail = (id: any) => {
    return request({
        url: '/purchasing/trans/query-detail-by-id',
        method: 'post',
        params:{id}
    })
}
export const transDetailByProcessId = (processId: any) => {
    return request({
        url: '/purchasing/trans/query-detail-by-processId',
        method: 'post',
        params:{processId}
    })
}
/////////////////////////采购需求提报
export const requisitionYearList = () => {
    return request({
        url: '/purchasing-requisition-apply/get-create-year-list',
        method: 'get',
    })
}
export const requisitionSearchYearList = () => {
    return request({
        url: '/purchasing-requisition-apply/get-search-year-list',
        method: 'get',
    })
}
export const requisitionQueryList = (data: any) => {
    return request({
        url: '/purchasing-requisition-apply/fetch-page-list',
        method: 'post',
        data
    })
}

export const requisitionExport = (data: any) => {
    return request({
        url: '/purchasing-requisition-apply/export',
        method: 'post',
        data,
        responseType: 'blob',
    })
}
export const requisitionDetailById = (id: any) => {
    return request({
        url: '/purchasing-requisition-apply/fetch-detail',
        method: 'get',
        params:{id}
    })
}
export const requisitionCreate = (data: any) => {
    return request({
        url: '/purchasing-requisition-apply/create-apply',
        method: 'post',
        data
    })
}
export const requisitionChangeNum = (params: any) => {
    return request({
        url: '/purchasing-requisition-apply/change-num',
        method: 'get',
        params
    })
}

export const requisitionFetchVersion = (brand: any,devSpecification:any) => {
    return request({
        url: '/purchasing-requisition-apply/fetch-version-list',
        method: 'get',
        params:{brand,devSpecification}
    })
}
//状态 60取消 70作废
export const requisitionUpdateStatus = (id: any,status:any) => {
    return request({
        url: '/purchasing-requisition-apply/update-status',
        method: 'get',
        params:{id,status}
    })
}

export const requisitionFetchRegion = (partitionId:string) => {
    return request({
        url: '/purchasing-requisition-apply/fetch-exchange-region-list',
        method: 'get',
        params:{partitionId}
    })
}
export const requisitionDetailByPid = (processId:any) => {
    return request({
        url: '/purchasing-requisition-apply/fetch-detail-by-pid',
        method: 'get',
        params:{processId}
    })
}
export const getAllSalesPartition = () => {
    return request({
        url: '/config-controller/get-all-sales-partition',
        method: 'get',
    })
}




