import dayjs from 'dayjs';
export default class PurchaseOrderPo {
	//品牌
	brand: string | null = null;
	//部门id
	// deptId: number | null = null;
	//设备规格
	devSpecification: string | null = null;
	//采购订单/采购申请号
	documentNo: string | null = null;
	//单据状态(0->待接收; 1->待发货; 2->已拒绝; 3->已发货; 4->待验收; 5->待转固; 6->已完成; 7->取消确认; 8->已取消; 9 ->待发货)
	documentStates: Array<number> = [0, 1, 3, 4, 5, 6, 7, 9];
	//单据类型
	documentType: string | null = null;
	overdue: number | null = null;
	//厂商
	manufacturer: string | null = null;
	//	结算状态(0->未开始; 1->待结算; 2->结算中; 3->已结算)
	settlementState: number | null = null;
	pageNum: number = 1;
	pageSize: number = 20;
	costCenters: Array<any> = [];
	purchaseMonths: Array<any> = [];
	type: number | null = 0;
	keyStr: string | null = null;
	purchaseYear: string | number | null = dayjs().format('YYYY');
	createBeginDate: string | null = null;
	createEndDate: string | null = null;
	createRange: string[] = [];
	latestArrivalBeginDate: string | null = null;
	latestArrivalEndDate: string | null = null;
	latestArrivalRange: string[] = [];
	acceptanceBeginDate: string | null = null;
	acceptanceEndDate: string | null = null;
	acceptanceRange: string[] = [];
	fixBeginDate: string | null = null;
	fixEndDate: string | null = null;
	fixRange: string[] = [];
	warehouseType: string | null = null;
	belongTo: string | null = null;
	virtuallyCode: string | number | null = null;
	virtuallyName: string | number | null = null;
	serviceProvider: string | number | null = null;
	regionId: string | number | null = null;
	partitionId: string | number | null = null;
	deptId: string | number | null = null;
	settlementNo: string | number | null = null;
	version: string | number | null = null;
}
