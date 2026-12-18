import { getNameList, getOptionList, getValueList } from '/@/utils/optionUtil';

//审批状态
enum Status {
    '已取消' = -1,
    '待审批' = 0,
    '审批中' = 1,
    '审批通过' = 2,
    '审批不通过' = 3,
}

export default class ApprovalStatusEnum {
    static Status = Status;
    static enumNameList = getNameList(Status);
    static enumValueList = getValueList(Status);
    static enumOptionList = getOptionList(Status);
}
