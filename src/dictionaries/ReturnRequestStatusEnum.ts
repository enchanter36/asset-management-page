import {getNameList, getOptionList, getValueList} from "/@/utils/optionUtil";

//单据状态字典(采购订单)
enum Status {
    // "新建" = 0,
    "审批中" = 10,
    "已取消(申请拒绝)" = 20,
    "待退机" = 30,
    "已完成" = 40,
    "已取消" = 50,
    "已取消(收工)" = 33,
    "已取消(销案)" = 35
}

export default class ReturnRequestStatusEnum {
    static Status = Status;
    static enumNameList = getNameList(Status);
    static enumValueList = getValueList(Status);
    static enumOptionList = getOptionList(Status);
}
