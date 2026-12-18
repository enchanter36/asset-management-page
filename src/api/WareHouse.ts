import request from '/@/utils/request';
import StockBo from "/@/views/warehouse/bo/StockBo";


//获取E站归属字典
export const getBelongToDic = () => {
    return request({
        url: '/warehouse/manage/get-belong-to-dic',
        method: 'get',
    })
}

//获取E站库存信息列表
export const getListEDeviceStock = (data: StockBo) => {
    return request({
        url: '/warehouse/manage/get-list-e-device-stock',
        method: 'post',
        data
    })
}

export const exportListEDeviceStock = (data: StockBo) => {
    return request({
        url: '/warehouse/manage/export-list-e-device-stock',
        method: 'post',
        data,
        responseType:'blob'
    })
}

export const getDistances = (invCode:any) => {
    return request({
        url: '/warehouse/manage/get-distances',
        method: 'get',
        params:{invCode}
    })
}
export const getPrices = (invCode:any) => {
    return request({
        url: '/warehouse/manage/get-prices',
        method: 'get',
        params:{invCode}
    })
}
export const editDistance = (data:any) => {
    return request({
        url: '/warehouse/manage/edit-distance',
        method: 'post',
        data
    })
}
export const getProvinceCityAreaTree = () => {
    return request({
        url: '/config-controller/get-province-city-area-tree',
        method: 'get',

    })
}
export const deleteDistance = (id:string) => {
    return request({
        url: '/warehouse/manage/delete-distance?id='+id,
        method: 'delete',

    })
}
export const addDistance = (data:any) => {
    return request({
        url: '/warehouse/manage/add-distance',
        method: 'post',
        data

    })
}
export const deleteVirtually = (id:any) => {
    return request({
        url: '/warehouse/manage/delete-virtually?id='+id,
        method: 'post',
    })
}
export const editVirtually = (data:any) => {
    return request({
        url: '/warehouse/manage/edit-virtually',
        method: 'post',
        params:data
    })
}
export const addVirtually = (data:any) => {
    return request({
        url: '/warehouse/manage/add-virtually',
        method: 'post',
        params:data
    })
}
export const addEStation = (data:any) => {
    return request({
        url: '/warehouse/manage/add',
        method: 'post',
        data
    })
}
export const deleteEStation = (id:any) => {
    return request({
        url: '/warehouse/manage/delete',
        method: 'get',
        params:{id}
    })
}
export const editStation = (data:any) => {
    return request({
        url: '/warehouse/manage/edit',
        method: 'post',
        data
    })
}
export const stockExportPdf = (data:any) => {
    return request({
        url: '/list-echo/stock-out-list-export-pdf',
        method: 'post',
        data
    })
}

export const getWarehouseAdminList = (searchKey:any) => {
    return request({
        url: '/warehouse/manage/getWarehouseAdminList',
        method: 'get',
        params:{searchKey},
        loading:true
    })
}

//导出库存天数列表
export const inStockDaysExport = (data: StockBo) => {
    return request({
        url: '/in-stock-days/export',
        method: 'post',
        data,
        responseType:'blob'
    })
}
//获取库存天数列表
export const inStockDaysFetchList = (data: StockBo) => {
    return request({
        url: '/in-stock-days/fetch-list',
        method: 'post',
        data
    })
}
// E站信息-新建
export const createInfo = (data:any) => {
    return request({
        url: '/warehouse/manage/create-info',
        method: 'post',
        data
    })
}
// E站信息-编辑
export const editInfo = (data:any) => {
    return request({
        url: '/warehouse/manage/edit-info',
        method: 'post',
        data
    })
}
// E站信息详情
export const manageInfoDetail = (params:any) => {
    return request({
        url: '/warehouse/manage/info-detail',
        method: 'get',
        params: params
    })
}
// E站信息编辑回显
export const manageEditInfoEcho = (params:any) => {
    return request({
        url: '/warehouse/manage/edit-info-echo',
        method: 'get',
        params: params
    })
}
// 恢复合作
export const manageRecoverCooperation = (params:any) => {
    return request({
        url: '/warehouse/manage/recover-cooperation',
        method: 'get',
        params: params
    })
}
// 删除E站 取消合作
export const manageDelete = (params:any) => {
    return request({
        url: '/warehouse/manage/delete',
        method: 'get',
        params: params
    })
}
