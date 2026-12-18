import {getNameList, getOptionList, getValueList} from "/@/utils/optionUtil";

//单据状态字典(采购订单)
enum Status {
    "清洁包装" = 1,
    '维修' = 2,
    "维修（计次）" = 3,
    "外观翻新" = 4,
}

export default class InspectionTypeEnum {
    static Status = Status;
    static enumNameList = getNameList(Status);
    static enumValueList = getValueList(Status);
    static enumOptionList = getOptionList(Status);
}
