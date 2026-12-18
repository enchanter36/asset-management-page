import request from '/@/utils/request';


//营业部E站覆盖城市配置-新建
export const storageFeeAdd = (data: any) => {
    return request({
        url: '/config-controller/manage-distance/add',
        method: 'post',
        data
    })
}
 
//营业部E站覆盖城市配置-导入模板下载
export const storageFeeDownloadTemplate = () => {
    return request({
        url: '/config-controller/manage-distance/download/template',
        method: 'get',
        responseType:'blob'
    })
}

//营业部E站覆盖城市配置-编辑
export const storageFeeEdit = (data: any) => {
    return request({
        url: '/config-controller/manage-distance/edit',
        method: 'post',
        data
    })
}
// 营业部E站覆盖城市配置-导出
export const storageFeeExport = (data: any) => {
    return request({
        url: '/config-controller/manage-distance/export',
        method: 'post',
        data,
        responseType:'blob'
    })
}
// 营业部E站覆盖城市配置-导入校验
export const storageFeeImportCheck = (data: any) => {
    return request({
        url: '/config-controller/manage-distance/import/check',
        method: 'post',
        data,
    })
}
// 营业部E站覆盖城市配置-导入
export const storageFeeImportSave = (data: any) => {
    return request({
        url: '/config-controller/manage-distance/import/save',
        method: 'post',
        data,
    })
}
// 营业部E站覆盖城市配置-列表
export const storageFeePageList = (data: any) => {
    return request({
        url: '/config-controller/manage-distance/page-list',
        method: 'post',
        data,
    })
}
//营业部E站覆盖城市配置-查询营业部
export const manageDistanceQueryDepartment = (data:any) => {
    return request({
        url: '/config-controller/manage-distance/query-department',
        method: 'get',
        params: data
    })
}
//营业部E站覆盖城市配置-营业部E站模糊查询
export const queryVirtuallyWarehouse = (data:any) => {
    return request({
        url: '/config-controller/manage-distance/query-virtually-warehouse',
        method: 'get',
        params: data
    })
}
//营业部E站覆盖城市配置-实体E站模糊查询
export const manageDistanceQueryWarehouse = (data:any) => {
    return request({
        url: '/config-controller/manage-distance/query-warehouse',
        method: 'get',
        params: data
    })
}
