import PageBo from "/@/pojo/PageBo";

export default class RequestPo extends PageBo{
    //单据状态
    applyStatus:number|null=null;
    //品牌
    brand:string|null=null;
    //申请编号 设备条码
    code:string|null=null;
    //厂商
    manufacturer:string|null=null;
}