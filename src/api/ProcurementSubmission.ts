import request from "/@/utils/request";
// 采购需求提报及厂商分配分页列表
export const FetchManufacturerAllocationPage = (data: any) => {
    return request({
        url: '/purchasing-requisition-apply/fetch-manufacturer-allocation-page',
        method: 'post',
        data,
    });
};
// 导出采购需求提报及厂商分配
export const ExportManufacturerAllocation = (data: any) => {
    return request({
        url: '/purchasing-requisition-apply/export-manufacturer-allocation',
        method: 'post',
        data,
        responseType: 'blob',
    });
};