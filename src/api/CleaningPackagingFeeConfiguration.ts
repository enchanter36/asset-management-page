import request from '/@/utils/request';


//清洁包装费用配置-新建
export const storageFeeAdd = (data: any) => {
    return request({
        url: '/config-controller/clean-packaging-fee/add',
        method: 'post',
        data
    })
}

//清洁包装费用配置-导入模板下载
export const storageFeeDownloadTemplate = () => {
    return request({
        url: '/config-controller/clean-packaging-fee/download/template',
        method: 'get',
        responseType:'blob'
    })
}

//清洁包装费用配置-编辑
export const storageFeeEdit = (data: any) => {
    return request({
        url: '/config-controller/clean-packaging-fee/edit',
        method: 'post',
        data
    })
}
// 清洁包装费用配置-导出
export const storageFeeExport = (data: any) => {
    return request({
        url: '/config-controller/clean-packaging-fee/export',
        method: 'post',
        data,
        responseType:'blob'
    })
}
// 清洁包装费用配置-导入校验
export const storageFeeImportCheck = (data: any) => {
    return request({
        url: '/config-controller/clean-packaging-fee/import/check',
        method: 'post',
        data,
    })
}
// 清洁包装费用配置-导入
export const storageFeeImportSave = (data: any) => {
    return request({
        url: '/config-controller/clean-packaging-fee/import/save',
        method: 'post',
        data,
    })
}
// 清洁包装费用配置-列表
export const storageFeePageList = (data: any) => {
    return request({
        url: '/config-controller/clean-packaging-fee/page-list',
        method: 'post',
        data,
    })
}

