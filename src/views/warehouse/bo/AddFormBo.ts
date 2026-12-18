import AddFormTableBo from '/@/views/warehouse/bo/AddFormTableBo';

export default class AddFormBo {
	// 战区
	regionId: string | null = null;
	//E站名称
	name: string | null = null;
	//服务商名称
	wmName: string | null = null;
	//服务商电话
	mobile: string | null = null;
	//地址
	address: string | null = null;
	//区code
	countyCode: string | null = null;
	lon: number | null = null;
	lat: number | null = null;
	//库位
	warehouseNum: number | null = null;
	//表格数据
	distancePos: Array<AddFormTableBo> = [];
	//E站编号
	warehouseCode?: number | null | string = null;
}
