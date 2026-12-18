import request from '/@/utils/request';
// 获取年度需求计划列表
export const demandYearFetchPageList = (data: any) => {
    return request({
        url: '/demand-year/fetch-page-list',
        method: 'post',
        data
    })
}
//导出年度需求计划列表
export const demandYearExport = (data: any) => {
    return request({
        url: '/demand-year/export',
        method: 'post',
        data,
        responseType: "blob"
    })
}
// 新建年度需求计划-获取需求计划明细列表
export const demandYearGetDemandYearDetailList = (params: any) => {
    return request({
        url: '/demand-year/get-demand-year-detail-list',
        method: 'get',
        params: params,
    })
}
// 新建年度需求计划需求数量
export const demandYearSaveYearDemand = (data: any) => {
    return request({
        url: '/demand-year/save-year-demand',
        method: 'post',
        data
    })
}
//编辑年度需求计划需求数量
export const demandYearUpdateDemandNum = (data: any) => {
    return request({
        url: '/demand-year/update-demand-num',
        method: 'post',
        data
    })
}
//获取需求年份
export const demandYearGetPageYearList = () => {
    return request({
        url: '/demand-year/get-page-year-list',
        method: 'get',
    })
}

//获取型号
export const configControllerAmsConfigBrand = (params:any) => {
    return request({
        url: '/config-controller/ams-config-brand',
        method: 'get',
        params: params
    })
}
//获取品牌型号
export const configControllerAmsConfigSpecification = () => {
    return request({
        url: '/config-controller/ams-config-specification',
        method: 'get',
    })
}
/*************************月度需求计划****************************/ 
// 获取月度需求计划列表
export const demandMonthFetchPageList = (data: any) => {
    return request({
        url: '/demand-month/fetch-page-list',
        method: 'post',
        data
    })
}
//导出月度需求计划列表
export const demandMonthExport = (data: any) => {
    return request({
        url: '/demand-month/export',
        method: 'post',
        data,
        responseType: "blob"
    })
}
//获取收货仓库列表
export const demandMonthFetchVirtuallyPageList = (data: any) => {
    return request({
        url: '/demand-month/fetch-virtually-page-list',
        method: 'post',
        data,
    })
}
//获取需求年份--列表筛选
export const demandMonthGetYearList = () => {
    return request({
        url: '/demand-month/get-year-list',
        method: 'get',
    })
}
//新建月度需求计划-年份下拉列表
export const demandMonthGetDetailYearList = () => {
    return request({
        url: '/demand-month/get-detail-year-list',
        method: 'get',
    })
}
//新建月度需求计划-月份下拉列表
export const demandMonthGetDetailMonthList = (params:any) => {
    return request({
        url: '/demand-month/get-detail-month-list',
        method: 'get',
        params: params,
    })
}

//获取营业部
export const demandMonthGetUserDepartmentList = (params:any) => {
    return request({
        url: '/demand-month/get-user-department-list',
        method: 'get',
        params: params
    })
}
//新建月度需求计划-获取需求计划明细列表
export const demandMonthGetDemandMonthDetailList = (params:any) => {
    return request({
        url: '/demand-month/get-demand-month-detail-list',
        method: 'get',
        params: params,
    })
}
//新建提交保存月度需求计划
export const demandMonthSaveMonthDemand = (data: any) => {
    return request({
        url: '/demand-month/save-month-demand',
        method: 'post',
        data,
    })
}
//撤回并作废-条数台数获取
export const demandMonthGetCancelInfoByApplyProcessId = (params:any) => {
    return request({
        url: '/demand-month/get-cancel-info-by-apply-process-id',
        method: 'get',
        params: params,
    })
}
//撤回并作废
export const demandMonthCancelByApplyProcessId = (params:any) => {
    return request({
        url: '/demand-month/cancel-by-apply-process-id',
        method: 'get',
        params: params,
    })
}
//作废
export const demandMonthCancelById = (params:any) => {
    return request({
        url: '/demand-month/cancel-by-id',
        method: 'get',
        params: params,
    })
}
//撤回
export const demandMonthRetractById = (params:any) => {
    return request({
        url: '/demand-month/retract-by-id',
        method: 'get',
        params: params,
    })
}

//根据流程id获取数据状态
export const demandMonthFetchDetailByPid = (params:any) => {
    return request({
        url: '/demand-month/fetch-detail-by-pid',
        method: 'get',
        params: params,
    })
}
//厂商分配比例
export const queryManufacturerAllocationList = (data:any) => {
    return request({
        url: '/purchasing-order/query-manufacturer-allocation-list',
        method: 'post',
        data
    })
}
export const manufacturerAllocationExport = (data: any) => {
    return request({
        url: '/purchasing-order/export-manufacturer-allocation-list',
        method: 'post',
        data,
        responseType: "blob"
    })
}

