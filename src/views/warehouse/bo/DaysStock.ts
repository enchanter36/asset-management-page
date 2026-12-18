export default class StockBo{
    //组织
    deptId:number|null=null;
    //级别
    level:number|null=null;
    //E站类型
    warehouseType:string|null=null;
    //E站归属
    warehouseBelongToList:Array<number|string>=[];
    //设备规格
    specificationList:Array<number|string>=[];
    //在库总时长比较符(1：> 2：≥)
    comparisonOperator:number|string|null= '1';
    //在库总时长（天数）
    totalDays:number|string|null=60;
    
    //入库时间范围开始
    dateStart:any=null;
    //入库时间范围结束
    dateEnd:any=null;
    //E站编号
    warehouseCode:string|null=null;
    // 计费天数
    feeDays: number|string|null=60;
    feeDaysType:number|string|null= '1';
    
    //设备条码
    assetCode:string|null=null;

    pageNum:number=1;
    pageSize:number=20;
}