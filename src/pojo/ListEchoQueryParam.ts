export default class ListEchoQueryParam{
    constructor(searchType:number|null=null) {
        this.searchType=searchType
    }
    searchType:number|null=null;
    searchKey:string|null=null;
    //调拨单号或入库单号
    allocationNoOrRequisitionNo:string|null=null;
    //设备条码
    assetCode:string|null=null;
    //设备条码或工单号
    assetCodeOrWorkOrderId:string|null=null;
    //品牌
    brand:string|null=null;
    //	组织id
    deptId:number|null=null;
    //型号
    devSpecification:string|null=null;
    //厂商
    manufacturer:string|null=null;
    //当前页码
    pageNum:number=1;
    //每页记录数
    pageSize:number=10;
   // 采购年份
    purchasingYear:number|null=null;
    //服务项目 1:清洁包装、3:外观翻新、2:维修（计次）
    serviceProject:number|null=null;
    //工单状态 0:未指派 1:已指派 4:完工结案 5:销案 6:销案申请 7:销案驳回 8:完工申请
    workOrderStatus:number|null=null;
    //	工单类型 入库（0:采购验收 1:调拨 2:退机 3:换库） 出库（0:装机出库 1:调拨出库）
    workOrderType:number|null=null;
    //作业状态 退机(1:待入库 2:待到店) 装机(1:待出库 2:待到店)
    workStatus:number|null=null;
}