import {getNameList, getOptionList, getValueList} from "/@/utils/optionUtil";

//单据状态字典(采购订单)
enum Status {
    "审批中" = 10,
    '已取消(审批拒绝)' = 20,
    "待转化" = 30,
    "转化中" = 40,
    "已完成" = 50,
    "已取消" = 60,
    "已取消(作废)" = 70,
}

export default class ProcurementTransStatusEnum{
    static Status = Status;
    static enumNameList = getNameList(Status);
    static enumValueList = getValueList(Status);
    static enumOptionList = getOptionList(Status);
}
