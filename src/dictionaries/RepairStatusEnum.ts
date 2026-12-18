import {getNameList, getOptionList, getValueList} from "/@/utils/optionUtil";

//维修申请单据状态
enum Status {
    "等待维修" = 0,
    "维修上门" = 1,
    "维修完成" = 2,

}

export default class RepairStatusEnum {
    static Status = Status;
    static enumNameList = getNameList(Status);
    static enumValueList = getValueList(Status);
    static enumOptionList = getOptionList(Status);
}
