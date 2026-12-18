export default class AdvertisingPo {
	//组织id
	deptId: number | null = null;
	//组织层级
	level: number | null = null;
	//品牌
	brand: string | null = null;
	//xinghao
	deviceModel: string | null = null;
	//设备条码或投放申请号
	keyword: string | null = null;
	//厂商
	manufacturerName: string | null = null;
	pageNum: number = 1;
	pageSize: number = 20;
	//单据状态
	status: number | null = null;
	//收押模式(0->全押;2->免减押)
	depositType: number | null = null;
	//投放模式(0->免费借用;1->先租后用)
	modeType: number | null = null;
	// 到店时间结束
	finishTimeEnd: string | null = null;
	// 到店时间开始
	finishTimeStart: string | null = null;
	warehouseVirtuallyCode: string | null = null;
	warehouseVirtuallyName: string | null = null;
}
