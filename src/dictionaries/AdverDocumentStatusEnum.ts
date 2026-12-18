import {getNameList, getOptionList, getValueList} from "/@/utils/optionUtil";

//单据状态字典(采购订单)
enum Status {
    "申请驳回" = 1,
    "审批中" = 10,
    "已取消(申请拒绝)" = 20,
    "待合同签署" = 30,
    "待业代签署" = 31,
    "待缴纳押金" = 40,
    "待派单" = 41,
    "待配送" = 50,
    "已取消(收工)" = 53,
    "已取消(销案)" = 55,
    "已完成" = 60,
    "待退还押金" = 61,
    "已取消" = 70,
    
   

}
//退机申请状态
enum tuijiStatus {
    "审批中" = 10,
    "已取消(申请拒绝)" = 20,
    "待退机" = 30,
    "已取消(收工)" = 33,
    "已取消(销案)" = 35,
    "已完成" = 40,
    "待押金退还" = 31,
    "已取消" = 50,
}
// 换户状态
enum huanhuStatus {
    "申请驳回" = 1,
    "审批中" = 10,
    "已取消(申请拒绝)" = 20,
    "待合同签署" = 30,
    "待业代签署" = 31,
    "待缴纳押金" = 40,
    "已完成" = 60,
    "待退还押金" = 61,
    "已取消" = 70,
}

// 设备借用单
enum shebeijieyongDanStatus {
    "待指派" = 0,
    "待配送" = 10,
    "已送达" = 20,
    "待接收" = 30,
    "待签收" = 40,
    "已完成" = 50,
    "收工申请" = 60,
    "已收工" = 70,
}
// 设备借用
enum shebeijieyongStatus {
    "审批中" = 10,
    "已取消(审批拒绝)" = 20,
    "申请处理中" = 30,
    "待签收" = 40,
    "已取消" = 50,
    "押金退还失败" = 51,
    "押金转货款失败" = 52,
    "已完成" = 60,
    "取消审批中" = 70,
    "已取消(发货取消)" = 80,
}

// 24在店设备交接
enum zaidianshebeijiaojieStatus {
    "编辑" = 0,
    "审批中" = 10,
    "已取消(申请拒绝)" = 20,
    "已完成" = 30,
    "已取消" = 40,
}
// 备用金提取
enum beiyongjintiquStatus {
    "审批中" = 10,
    "已取消(申请拒绝)" = 20,
    "已完成" = 30,
    "已取消" = 40,
}
export default class AdverDocumentStatusEnum {
    static Status = Status;
    static enumNameList = getNameList(Status);
    static enumValueList = getValueList(Status);
    static enumOptionList = getOptionList(Status);
    static huanhuStatus = huanhuStatus;
    static enumHuanhuNameList = getNameList(huanhuStatus);
    static enumHuanhuValueList = getValueList(huanhuStatus);
    static enumHuanhuOptionList = getOptionList(huanhuStatus);

    static shebeijieyongDanStatus = shebeijieyongDanStatus;
    static enumShebeijieyongDanNameList = getNameList(shebeijieyongDanStatus);
    static enumShebeijieyongDanValueList = getValueList(shebeijieyongDanStatus);
    static enumShebeijieyongDanOptionList = getOptionList(shebeijieyongDanStatus);

    static shebeijieyongStatus = shebeijieyongStatus;
    static enumShebeijieyongNameList = getNameList(shebeijieyongStatus);
    static enumShebeijieyongValueList = getValueList(shebeijieyongStatus);
    static enumShebeijieyongOptionList = getOptionList(shebeijieyongStatus);

    static zaidianshebeijiaojieStatus = zaidianshebeijiaojieStatus
    static enumZaidianshebeijiaojieNameList = getNameList(zaidianshebeijiaojieStatus);
    static enumZaidianshebeijiaojieValueList = getValueList(zaidianshebeijiaojieStatus);
    static enumZaidianshebeijiaojieOptionList = getOptionList(zaidianshebeijiaojieStatus);

    static beiyongjintiquStatus = beiyongjintiquStatus
    static beiyongjintiquStatusNameList = getNameList(beiyongjintiquStatus);
    static beiyongjintiquStatusValueList = getValueList(beiyongjintiquStatus);
    static beiyongjintiquStatusOptionList = getOptionList(beiyongjintiquStatus);

    static tuijiStatus = tuijiStatus
    static tuijiStatusNameList = getNameList(tuijiStatus);
    static tuijiStatusValueList = getValueList(tuijiStatus);
    static tuijiStatusStatusOptionList = getOptionList(tuijiStatus);


    
}
