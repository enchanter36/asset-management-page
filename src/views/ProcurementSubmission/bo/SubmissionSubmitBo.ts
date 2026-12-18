import SubListBo from "/@/views/ProcurementSubmission/bo/SubListBo";

export default class SubmissionSubmitBo{
    regionId:number|null=null;
    partitionId:number|null=null;
    subList:Array<SubListBo>=[];
    year:string|null=null;
}