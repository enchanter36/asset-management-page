import request from "/@/utils/request";
// 分页系统交接列表查询
export const handoverpplyFetchList = (param:any) => request({
    url: '/handover/apply/fetch-list',
    method: 'post',
    params: param,
});
//系统交接列表导出
export const handoverpplyExport = (param:any) =>  request({
    url: '/handover/apply/export',
    method: 'post',
    params: param,
    responseType: "blob"
    
});
// 获取交接人-被交接人列表
export const handoverApplyFetchUserList = (param:any) => request({
    url: '/handover/apply/fetch-user-list',
    method: 'post',
    params: param,
    loading: true

});
//获取申请详情通过流程实例id
export const handoverpplyFetchDetailByPid = (procInsId:any) => request({
    url: '/handover/apply/fetch-detail-by-pid',
    method: 'get',
    params: { procInsId },
});
