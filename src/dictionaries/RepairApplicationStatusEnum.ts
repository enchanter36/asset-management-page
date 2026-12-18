import {getNameList, getOptionList, getValueList} from "/@/utils/optionUtil";

//维修申请单据状态
enum Status {
    "新建" = 0,
    "已指派" = 1,
    "已派单" = 2,
    "在线完工申请" = 3,
    "在线完工结案" = 4,
    "完工申请" = 5,
    "完工结案" = 6,

}

export default class RepairApplicationStatusEnum {
    static Status = Status;
    static enumNameList = getNameList(Status);
    static enumValueList = getValueList(Status);
    static enumOptionList = getOptionList(Status);
}
