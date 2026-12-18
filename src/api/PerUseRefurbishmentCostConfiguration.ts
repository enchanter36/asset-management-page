import request from '/@/utils/request';


//计次翻新费用配置-新建
export const storageFeeAdd = (data: any) => {
    return request({
        url: '/config-controller/count-renovation-fee/add',
        method: 'post',
        data
    })
}

//计次翻新费用配置-导入模板下载
export const storageFeeDownloadTemplate = () => {
    return request({
        url: '/config-controller/count-renovation-fee/download/template',
        method: 'get',
        responseType:'blob'
    })
}

//计次翻新费用配置-编辑
export const storageFeeEdit = (data: any) => {
    return request({
        url: '/config-controller/count-renovation-fee/edit',
        method: 'post',
        data
    })
}
// 计次翻新费用配置-导出
export const storageFeeExport = (data: any) => {
    return request({
        url: '/config-controller/count-renovation-fee/export',
        method: 'post',
        data,
        responseType:'blob'
    })
}
// 计次翻新费用配置-导入校验
export const storageFeeImportCheck = (data: any) => {
    return request({
        url: '/config-controller/count-renovation-fee/import/check',
        method: 'post',
        data,
    })
}
// 计次翻新费用配置-导入
export const storageFeeImportSave = (data: any) => {
    return request({
        url: '/config-controller/count-renovation-fee/import/save',
        method: 'post',
        data,
    })
}
// 计次翻新费用配置-列表
export const storageFeePageList = (data: any) => {
    return request({
        url: '/config-controller/count-renovation-fee/page-list',
        method: 'post',
        data,
    })
}

