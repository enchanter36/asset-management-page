import {getNameList, getOptionList, getValueList} from "/@/utils/optionUtil";

//单据状态字典(采购订单)
enum Status {
    "冰箱质量问题" = 0,
    "冰箱性能问题" = 1,
    "不想要了" = 2,
}

export default class ReturnRequestReasonEnum {
    static Status = Status;
    static enumNameList = getNameList(Status);
    static enumValueList = getValueList(Status);
    static enumOptionList = getOptionList(Status);
}
