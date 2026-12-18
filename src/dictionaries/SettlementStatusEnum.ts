import {getNameList, getOptionList, getValueList} from "/@/utils/optionUtil";

//结算状态字典（采购订单）
enum Status {
    "未开始" = 0,
    "待结算" = 1,
    "结算中" = 2,
    "已结算" = 3,

}

export default class SettlementStatusEnum {
    static Status = Status;
    static enumNameList = getNameList(Status);
    static enumValueList = getValueList(Status);
    static enumOptionList = getOptionList(Status);
}
