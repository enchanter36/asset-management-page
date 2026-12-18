import PageBo from "/@/pojo/PageBo";

export default class ProcurementTransformationBo extends PageBo{
    arrivalMonthList:Array<string>=[];
    code:string|null=null;
    statusList:Array<number>=[10,20,50,60];
    year:number|null=null;
    constructor() {
        super();
        const now = new Date();
        const currentMonth = now.getMonth() + 1;
        const currentYear = now.getFullYear();

        this.year = currentMonth + 2 > 12 ? currentYear + 1 : currentYear;
    }
}