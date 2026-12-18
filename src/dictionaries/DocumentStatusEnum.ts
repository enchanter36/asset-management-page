import { getNameList, getOptionList, getValueList } from '/@/utils/optionUtil';

//单据状态字典(采购订单)
enum Status {
	'待接收' = 0,
	'待发货' = 1,
	'已拒绝' = 2,
	'已发货' = 3,
	'待验收' = 4,
	'待转固' = 5,
	'已完成' = 6,
	'取消确认' = 7,
	'已取消' = 8,
	'调整确认' = 9,
}

export default class DocumentStatusEnum {
	static Status = Status;
	static enumNameList = getNameList(Status);
	static enumValueList = getValueList(Status);
	static enumOptionList = getOptionList(Status);
}
