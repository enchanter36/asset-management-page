import PageBo from "/@/pojo/PageBo";

export default class SubmissionListBo extends PageBo{
    brandList:Array<string>=[]
    regionIdList:Array<number>=[]
    partitionIdList:Array<string>=[]
    devSpecificationList:Array<string>=[]
    //申请单号
    code:string|null=null;
    //转化丹单号
    transformOrderCode:string|null=null;
    statusList:Array<number>=[10,30,40,50]
    yearList:Array<number>=[]
    constructor(status=[10,30,40,50]) {
        super();
        this.statusList=status
    }
}