import PageBo from "/@/pojo/PageBo";

export default class ManufacturerAllocationListBo extends PageBo{
    brands:Array<any>=[]
    devSpecifications:Array<any>=[]
    manufacturers:Array<any>=[]
    versions:Array<any>=[]
    year:string|null=null;
}