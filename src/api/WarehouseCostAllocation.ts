import request from '/@/utils/request';


//仓储费用配置-新建
export const storageFeeAdd = (data: any) => {
    return request({
        url: '/config-controller/storage-fee/add',
        method: 'post',
        data
    })
}

//仓储费用配置-导入模板下载
export const storageFeeDownloadTemplate = () => {
    return request({
        url: '/config-controller/storage-fee/download/template',
        method: 'get',
        responseType:'blob'
    })
}

//仓储费用配置-编辑
export const storageFeeEdit = (data: any) => {
    return request({
        url: '/config-controller/storage-fee/edit',
        method: 'post',
        data
    })
}
// 仓储费用配置-导出
export const storageFeeExport = (data: any) => {
    return request({
        url: '/config-controller/storage-fee/export',
        method: 'post',
        data,
        responseType:'blob'
    })
}
// 仓储费用配置-导入校验
export const storageFeeImportCheck = (data: any) => {
    return request({
        url: '/config-controller/storage-fee/import/check',
        method: 'post',
        data,
    })
}
// 仓储费用配置-导入
export const storageFeeImportSave = (data: any) => {
    return request({
        url: '/config-controller/storage-fee/import/save',
        method: 'post',
        data,
    })
}
// 仓储费用配置-列表
export const storageFeePageList = (data: any) => {
    return request({
        url: '/config-controller/storage-fee/page-list',
        method: 'post',
        data,
    })
}

//仓储费用配置-E站归属列表
export const storageFeeQueryBelongTos = () => {
    return request({
        url: '/config-controller/storage-fee/query-belong-tos',
        method: 'get',
    })
}
//仓储费用配置-实体E站模糊查询
export const storageFeeQueryWarehouse = (data:any) => {
    return request({
        url: '/config-controller/storage-fee/query-warehouse',
        method: 'get',
        params: data
    })
}
