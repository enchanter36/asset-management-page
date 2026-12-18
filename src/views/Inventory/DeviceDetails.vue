<template>
  <div class="container">
    <div class="content">
      <div class="left-box">
        <div class="flex items-center mb-2 mt2">
          <img src="./svg/fenlei-h.png" class="icons" alt="" />
          <span class="header">机台管理</span>
          <span class="header-fu">「 位置 」</span>
        </div>
        <div class="card mt4">
          <!-- equipmentInformation.isLocator -->
          <div class="flex items-center dingwei-top" v-if="equipmentInformation.isLocator">
            <div class="flex items-center">
              <img src="./svg/icon_dwmk.png" class="img" alt="" /> 冰箱有定位模块
            </div>
            <div>
              <el-tooltip effect="dark" content="冰箱只上报定位和信号强度" placement="top">
                  <img src="./svg/icon_zs.png" class="img"  alt="" />
                </el-tooltip>
            </div>
          </div>
          <div class="card-name">
            <div>{{ equipmentInformation.brand + equipmentInformation.devSpecification }}</div>
            <el-icon @click="refreshIcon" style="cursor: pointer" size="20" class="ml15" color="#9B9B9B"><RefreshRight /></el-icon>
          </div>
          <div class="card-code">{{assetCode}}</div>
          <div class="fb">
            <div class="card-icons">
              <div class="card-icon2 ml5" v-if="dataAcquisition.signalIntensity==null||equipmentInformation.online==0">
                <el-tooltip effect="dark" content="不在线" placement="top">
                  <img src="../../assets/lixian.png" alt="" />
                </el-tooltip>

              </div>
              <div class="card-icon ml5" v-else>
                <el-tooltip effect="dark" :content="'在线（信号强） 信号值:'+dataAcquisition.signalIntensity" placement="top" v-if="dataAcquisition.signalIntensity>-73&&dataAcquisition.signalIntensity<=51">
                  <img src="./svg/left/icon1.png" alt="" />
                </el-tooltip>
                <el-tooltip v-else-if="dataAcquisition.signalIntensity>-93&&dataAcquisition.signalIntensity<=-73" effect="dark" :content="'在线（信号强度中） 信号值:'+dataAcquisition.signalIntensity" placement="top">

                  <img src="./svg/left/icon1-2.png" alt="" />
                </el-tooltip>
                <el-tooltip v-else-if="dataAcquisition.signalIntensity<-93" effect="dark" :content="'在线（信号差） 信号值:'+dataAcquisition.signalIntensity" placement="top">

                  <img src="./svg/left/icon1-3.png" alt="" />
                </el-tooltip>
              </div>
              <div class="card-icon ml10">
                <el-tooltip content="近10天未巡访" effect="dark" placement="top">
                  <img src="./svg/left/icon2-gray.png" alt="" />
                </el-tooltip>

              </div>
              <div class="card-icon ml10">
                <el-tooltip v-if="equipmentInformation.repairs&&equipmentInformation.repairs.length>0&&equipmentInformation.repairs.every(i=>i.status!='维修完成')" effect="dark" :content="repairToolitip()" placement="top">
                  <img src="./svg/left/icon3.png" alt="" />

                </el-tooltip>

                <el-tooltip v-else effect="dark" :content="repairToolitip2()" placement="top">
                  <img src="./svg/left/icon3-gray.png" alt="">
                </el-tooltip>

              </div>
              <div class="card-icon ml10">
                <el-tooltip v-if="equipmentInformation.isBusLock==1" effect="dark" :content="'锁机时间:'+equipmentInformation.lockTime" placement="top">
                  <img src="./svg/lock.png" alt="">
                </el-tooltip>
                <el-tooltip v-else effect="dark" content="未锁机" placement="top">
                  <img src="./svg/unlock.png" alt="">
                </el-tooltip>

              </div>
              <!--            <div class="card-icon ml10">-->
              <!--              <img src="./svg/left/icon4-gray.png" alt="" />-->
              <!--            </div>-->
            </div>
            <el-button v-if="equipmentInformation.isBusLock==1" class="mt15" type="primary" size="default" @click="clickJieSuoButton()">解锁</el-button>

            <el-button  v-else class="mt15" type="primary" size="default" @click="clickSuoJiButton()">锁机</el-button>
          </div>

          <div id="map" class="card-map"></div>
          <el-collapse v-model="activeNames" class="mt10">
            <el-collapse-item name="1">
              <template #title>
                <div class="fb w100">
                  <div class="fs">
                    <div class="red-point"></div>
                    <div class="ml5">偏移</div>
                  </div>
                  <div class="mr5">
                    <span class="c-gray" v-if="equipmentInformation.distance">{{ equipmentInformation.distance }}米</span>
                    <span :class="{'red':(+equipmentInformation.distance >= 1000), 'ml5':true,'green':(+equipmentInformation.distance < 1000)}" v-if="equipmentInformation.distance">{{ +equipmentInformation.distance < 1000 ? '正常' : '异常' }}</span>
                  </div>
                </div>
              </template>
              <div class="c-gray">
                <div class="mt10">
                  位置偏差: <span v-if="equipmentInformation.distance">{{ equipmentInformation.distance }}米</span>
                </div>
                <div class="mt10">
                  偏差等级: <span v-if="equipmentInformation.distance">{{ +equipmentInformation.distance < 1000 ? '正常' : '异常' }}</span>
                </div>
              </div>
            </el-collapse-item>
            <el-collapse-item name="2">
              <template #title>
                <div class="fb w100">
                  <div class="fs">
                    <div class="red-point"></div>
                    <div class="ml5">开机</div>
                  </div>
                  <div class="mr5 c-gray">
                    <span v-if="equipmentInformation.powerOnNum!=null&&equipmentInformation.inStoreDays!=null">{{equipmentInformation.powerOnNum}}/{{equipmentInformation.inStoreDays}}</span>
                    <span class="ml5" v-if="equipmentInformation.powerOnRate!=null">{{equipmentInformation.powerOnRate}}%</span>
                  </div>
                </div>
              </template>
              <div class="c-gray">
                <div class="mt10">在店天数:{{equipmentInformation.inStoreDays}}</div>
                <div class="mt10">开机天数:{{equipmentInformation.powerOnNum}}</div>
                <div class="mt10">开机率:<span v-if="equipmentInformation.powerOnRate">{{equipmentInformation.powerOnRate}}%</span></div>
              </div>
            </el-collapse-item>
            <el-collapse-item name="7" :disabled="equipmentInformation.alertCount > 0 ? false : true">
              <template #title>
                <div class="fb w100">
                  <div class="fs">
                    <div class="red-point"></div>
                    <div class="ml5">异常风险</div>
                  </div>
                  <div class="mr5 c-gray">
                    <span class="ml5">异常({{ equipmentInformation.alertCount }})</span>
                  </div>
                </div>
              </template>
              <div class="c-gray">
                <div class="mt10" v-for="(item,index) of equipmentInformation.alert" :key="index">{{ item }}</div>
              </div>
            </el-collapse-item>
            <el-collapse-item name="3">
              <template #title>
                <div class="fb w100">
                  <div class="fs">
                    <div class="red-point"></div>
                    <div class="ml5">门店</div>
                  </div>
                  <div class="mr5 c-gray">
                    <span class="ml5">{{ equipmentInformation.shopName }}</span>
                  </div>
                </div>
              </template>
              <div class="c-gray">
                <div class="mt10">门店地址:{{ equipmentInformation.shopAddress }}</div>
                <div class="mt10">签约人:{{ equipmentInformation.signedBy }}</div>
                <div class="mt10">签约电话:{{ equipmentInformation.signedByMobile }}</div>
              </div>
            </el-collapse-item>
            <el-collapse-item name="4">
              <template #title>
                <div class="fb w100">
                  <div class="fs">
                    <div class="red-point"></div>
                    <div class="ml5">押金</div>
                  </div>
                  <div class="mr5 c-gray">
                    <span class="ml5">{{ equipmentInformation.depositAmount }}</span>
                  </div>
                </div>
              </template>
              <div class="c-gray">
                <div class="mt10">门店押金:{{ equipmentInformation.depositAmount }}</div>
                <div class="mt10">经销商押金:</div>
                <div class="mt10">抵押率:{{equipmentInformation.depositAmountRate}}</div>
              </div>
            </el-collapse-item>
            <el-collapse-item name="5">
              <template #title>
                <div class="fb w100">
                  <div class="fs">
                    <div class="red-point"></div>
                    <div class="ml5">经销商</div>
                  </div>
                  <div class="mr5 c-gray">
                    <span class="ml5">{{}}</span>
                  </div>
                </div>
              </template>
              <div class="c-gray">
                <div class="mt10">联系电话:</div>
                <div class="mt10">冰箱台数:台（自有:,客有:）</div>
              </div>
            </el-collapse-item>
            <el-collapse-item name="6">
              <template #title>
                <div class="fb w100">
                  <div class="fs">
                    <div class="red-point"></div>
                    <div class="ml5">责任人</div>
                  </div>
                  <div class="mr5 c-gray">
                    <span class="ml5">{{equipmentInformation.businessAgent}}</span>
                  </div>
                </div>
              </template>
              <div class="c-gray">
                <div class="mt10">联系电话:{{equipmentInformation.businessAgentMobile}}</div>
                <div class="mt10">冰箱台数:{{equipmentInformation.businessCount}}台（自有:{{equipmentInformation.businessCount?equipmentInformation.businessCount:0}},客有:0）</div>
              </div>
            </el-collapse-item>
          </el-collapse>
          <div class="fc mt20">
            <el-button type="primary" @click="archivesShow=true">
              <template #icon>
                <img src="./svg/left/btn.png" style="width: 20px" alt="" />
              </template>
              冰箱档案
            </el-button>
          </div>
        </div>
      </div>
      <div class="right-box">
        <div class="right-box-content"	>

          <div class="row-box mb-2">
            <div class="flex items-center">
              <img src="./svg/fenlei-h.png" class="icons" alt="" />
              <span class="header">销售管理</span>
              <span class="header-fu">「 银子 」</span>
            </div>
            <div>
              <el-date-picker
                  v-model="indexDataDateValue"
                  type="month"
                  size="default"
                  :disabled-date="disableCurrent"
                  value-format="YYYY-MM"
                  format="YYYY年MM月"
                  placeholder="日历月"
                  :clearable="false"
                  :editable="false"
                  @change="indexDataDateValueRefresh"
              />
            </div>
          </div>
          <div class="card-box">
            <el-row :gutter="20">
              <el-col :span="8">
                <div class="col-box">
                  <div class="header">年度累计YTD</div>
                  <div class="flex justify-around row-1">
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.year?.sumSalesQuota">{{ utils.toThousands(salesManagementData.year.sumSalesQuota) }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">销额</div>
                    </div>
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.year?.sumPuritySalesQuota">{{ utils.toThousands(salesManagementData.year.sumPuritySalesQuota) }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">本品销额</div>
                    </div>
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.year?.sumDoorCount">{{ utils.toThousands(salesManagementData.year.sumDoorCount) }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">销量</div>
                    </div>
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.year?.avgMonthDoorCount">{{ utils.toThousands(salesManagementData.year.avgMonthDoorCount) }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">月均销量</div>
                    </div>
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.year?.avgDoorCount">{{ utils.toThousands(salesManagementData.year.avgDoorCount) }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">日均销量</div>
                    </div>
                  </div>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="col-box1">
                  <div class="header">月度累计MTD</div>
                  <div class="flex justify-around row-1">
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.month?.sumSalesQuota">{{ utils.toThousands(salesManagementData.month.sumSalesQuota)  }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">销额</div>
                    </div>
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.month?.sumPuritySalesQuota">{{ utils.toThousands(salesManagementData.month.sumPuritySalesQuota) }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">本品销额</div>
                    </div>
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.month?.sumDoorCount">{{ utils.toThousands(salesManagementData.month.sumDoorCount)  }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">销量</div>
                    </div>
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.month?.avgSalesQuota">{{ utils.toThousands(salesManagementData.month.avgSalesQuota)  }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">日均销额</div>
                    </div>
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.month?.avgDoorCount">{{ utils.toThousands(salesManagementData.month.avgDoorCount) }}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">日均销量</div>
                    </div>
                  </div>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="col-box2">
                  <div class="header">管理指标KPI</div>
                  <div class="flex justify-around row-1">
                    <div class="text-box">
                      <div class="value">
                        <span v-if="salesManagementData.month">{{ salesManagementData.month.avgPurity || '--'}}</span> <span v-else>--</span>
                      </div>
                      <div class="lable">纯度</div>
                    </div>
                    <div class="text-box">
                      <div class="value">
												<span v-if="salesManagementData.month?.avgVaildSku">{{ utils.toThousands(salesManagementData.month.avgVaildSku )}}</span
                        ><span v-else>--</span>
                      </div>
                      <div class="lable">条码数</div>
                    </div>
                    <div class="text-box">
                      <div class="value">{{ '--' }}</div>
                      <div class="lable">巡访</div>
                    </div>
                  </div>
                </div>
              </el-col>
            </el-row>
            <div class="type-select-box">
              <el-select
                  class="type-select"
                  v-model="type"
                  placeholder="请选择"
                  size="default"
                  style="width: 100px"
                  @change="typeChange"
              >
                <el-option
                    v-for="item in typeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                />
              </el-select>
            </div>
            <div class="chart-box">
              <IndexTrendChart :camera-length="cameraLength" :produce-chart-data="indexTrend" :key="key" />
              <div class="legend-box" v-if="indexTrend.days.length > 0">
                <div class="legend-box-cen">
                  <span class="icon-xiaoliang" v-if="!equipmentInformation.isLocator"></span><span v-if="!equipmentInformation.isLocator">销量</span>
                  <img src="../../assets/lixian.png" class="icons" alt="" /><span>离线</span>
                </div>
              </div>
            </div>
          </div>
          <div class="row-box mt-4 mb-2">
            <div class="flex items-center">
              <img src="./svg/fenlei-h.png" class="icons" alt="" />
              <span class="header">陈列管理</span>
              <span class="header-fu">「 样子 」</span>
            </div>
          </div>
          <div class="card-box2" :class="isBiaoZhuiTu ? 'card-box2-w-is' : 'card-box2-w-no'">
            <div class="left1">
              <div class="text">标准陈列图</div>
              <img v-if="isBiaoZhuiTu" src="./svg/left.png" class="icons" alt="" @click="isBiaoZhuiTu = !isBiaoZhuiTu"/>
              <img v-if="!isBiaoZhuiTu" src="./svg/right.png" class="icons" alt="" @click="isBiaoZhuiTu = !isBiaoZhuiTu"/>
            </div>
            <div v-if="isBiaoZhuiTu" class="biaozhanchenlietu-box">
              <img class="biaozhanchenlietu-img" :src="getDevSpecification(equipmentInformation.devSpecification)" alt="">
              <div class="name">标准陈列图</div>
            </div>
            
            <div v-if="isShowImages" class="left2">
              <div class="image-box nodataDisplay-box" v-if="selectedDayImages && selectedDayImages.length > 0">

                <el-image
                    v-if="selectedDayImages[imagesIndex].pic"
                    class="img1"
                    :src="selectedDayImages[imagesIndex].pic"
                    :preview-src-list="selectedDayImages.map((i) => i.pic)"
                >
                </el-image>
                <div class="zuoyou" v-if="selectedDayImages[imagesIndex].position">{{ selectedDayImages[imagesIndex].position }}</div>
                <!-- <img v-if="chanpinData.standardReta == 100" src="./svg/img_hg.png" class="hege" alt="" />
                <img v-if="chanpinData.standardReta < 100" src="./svg/img_bhg.png" class="hege" alt="" /> -->
                <div class="footer-box-img">
                  <div>{{ equipmentInformation.shopCode + equipmentInformation.shopName +  equipmentInformation.assetCode }}</div>
                  <div class="flex ">
                    <span>{{ equipmentInformation.partitionName + equipmentInformation.departmentName + equipmentInformation.officeName + equipmentInformation.businessAgent  }}</span>

                  </div>
                  <div class="flex justify-content-flex-end">
                    <span v-if="selectedDayImages[imagesIndex].pic && selectedDayImages[imagesIndex].createAt">{{ selectedDayImages[imagesIndex].createAt  }}</span>
                  </div>
                </div>
                <div v-if="selectedDayImages[imagesIndex].reason" class="type">
                  <img src="../../assets/jingshi.svg" alt="" class="jingshi" />
                  {{ selectedDayImages[imagesIndex].reason }}
                </div>
              </div>
              <div v-else class="no-img-data">
                <el-row>
                  <el-col :span="24" style="display: flex; justify-content: center; align-items: center">
                    <img src="./svg/no-data.svg"  alt="" />
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="24" style="text-align: center">
										<span style="color: #bfbfbf; font-size: 16px">
											{{
                        dayTimeoption.status === 1
                            ? '抱歉，未发现上传照片'
                            : dayTimeoption.status === 2
                                ? '抱歉，该设备未开机'
                                : dayTimeoption.status === 3
                                    ? notPhotographedTitme
                                    : '暂无数据'
                      }}</span
                    >
                  </el-col>
                </el-row>
              </div>

              <div class="button-box" v-if="selectedDayImages && selectedDayImages.length > 0">
                <div class="button cursor-pointer" @click="isShowImageAnalyseDialog = true">图像分析</div>
                <div>
                  <img @click="clickLastStep" src="./svg/left.png" class="jintou mr-2 cursor-pointer" alt="" />
                  <img @click="clickNextStep" src="./svg/right.png" class="jintou cursor-pointer" alt="" />
                </div>
              </div>
            </div>
            <div v-else class="left2">
              <div class="no-img-data">
                <el-row>
                  <el-col :span="24" style="display: flex; justify-content: center; align-items: center">
                    <img src="./svg/no-data.svg"  alt="" />
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="24" class="test_box">
                    <div class="test_title">(纯度通过巡访的合格层数计算)</div>
										<div class="test_1">
                      <div>巡访时间：</div>
                      <div>{{ dayTimeoption.visitEndTime }}</div>
                    </div>
                    <div class="test_1">
                      <div>数据上传时间：</div>
                      <div>{{ dayTimeoption.createAt }}</div>
                    </div>
                  </el-col>
                </el-row>
              </div>
            </div>
            <div class="divder-box" />
            <div class="content-box">
              <el-row class="row-box1">
                
                <div class="col-box">
                  <div>
										<span class="value">{{ chanpinData.plumpness ?? '--' }}</span
                    ><span class="danwei">%</span>
                  </div>
                  <div class="lable-box"><span class="lable-1">纯度</span></div>
                </div>
                <div class="shu">|</div>
                <div class="col-box">
                  <div>
										<span class="value">{{ chanpinData.standardReta ?? '--' }}</span
                    ><span class="danwei">%</span>
                  </div>
                  <div class="lable-box"><span class="lable-1">标摆</span>·<span class="lable-2">规范度</span></div>
                </div>
                <div class="shu">|</div>
                <div class="col-box">
                  <div>
										<span class="value">{{ chanpinData.iceRoadRatio ?? '--' }}</span
                    ><span class="danwei">%</span>
                  </div>
                  <div class="lable-box"><span class="lable-1">专摆</span>·<span class="lable-2">纯度</span></div>
                </div>
                <div class="shu">|</div>
                <div class="col-box">
                  <div class="value-tima">{{ chanpinData.sku ?? '--' }}</div>
                  <div class="lable-box"><span class="lable-2">条码</span></div>
                </div>
                <div class="shu">|</div>
                <div class="col-box">
                  <div class="value-bishou">
										<span>{{ chanpinData.mbsN  ?? '--'}}</span
                    >/<span class="zong">{{chanpinData.mbsD  ?? '--'}}</span>
                  </div>
                  <div class="lable-box"><span class="lable-2">必售</span></div>
                </div>
                <div class="shu">|</div>
                <div class="col-box">
                  <div class="value-sumLayer">{{ chanpinData.sumLayer  ?? '--'}}<span class="dianwei">层</span></div>
                  <div class="lable-box"><span class="lable-2">合格层数</span></div>
                </div>
              </el-row>
              <div class="divder-row-box" />
              <el-table
                  :data="chanpinData.items"
                  :header-cell-style="{ backgroundColor: '#FFEBEB', fontSize: '10px', padding: '0px', color: '#333333' }"
                  :cell-style="{ padding: '0px', backgroundColor: '#FFFFFF', borderBottomColor: '#E3E3E3', fontSize: '10px' }"
                  class="table-box"
              >
                <el-table-column show-overflow-tooltip label="名称" align="center" min-width="85">
                  <template #default="scope">
                    <el-divider v-if="scope.row.skuAbbName == undefined" style="width: 20%; margin-left: 40%" />
                    <div v-else class="skuAbbName-style">
                      <span class="kuai" :class="getlegendChanPinList(scope.row.category)"></span>
                      <span class="value"> {{ scope.row.skuAbbName }}</span>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column show-overflow-tooltip label="冰道" align="center" min-width="40">
                  <template #default="scope">
                    <el-divider v-if="scope.row.count == undefined" style="width: 20%; margin-left: 40%" />
                    <span v-else>{{ scope.row.count }}</span>
                  </template>
                </el-table-column>
                <el-table-column show-overflow-tooltip label="应摆" align="center" min-width="40">
                  <template #default="scope">
                    <el-divider v-if="scope.row.standardLayer == undefined" style="width: 20%; margin-left: 40%" />
                    <span v-else>{{ scope.row.standardLayer }}层</span>
                  </template>
                </el-table-column>
                <el-table-column show-overflow-tooltip label="实摆" align="center" min-width="40">
                  <template #default="scope">
                    <el-divider v-if="scope.row.layers[0] == undefined" style="width: 20%; margin-left: 40%" />
                    <span v-else><span v-for="(item) in scope.row.layers" :key="item">{{ item }}层,</span></span>
                  </template>
                </el-table-column>
                <el-table-column show-overflow-tooltip label="是否合格" align="center" min-width="60">
                  <template #default="scope">
                    <el-divider v-if="scope.row.isStandard == undefined" style="width: 20%; margin-left: 40%" />
                    <span v-else><span v-if="scope.row.isStandard">合格</span> <span style="color: #8E1C1C;" v-else>不合格</span></span>
                  </template>
                </el-table-column>
                <el-table-column show-overflow-tooltip label="是否必售" align="center" min-width="60">
                  <template #default="scope">
                    <el-divider v-if="scope.row.isMust == undefined" style="width: 20%; margin-left: 40%" />
                    <span v-else><img v-if="scope.row.isMust" src="./svg/duihao.png" alt="" style="width: 15px;height: 15px;" /></span>
                  </template>
                </el-table-column>
              </el-table>
              <div class="flex items-center mt-2">
                <div class="mr-5" style="color: #999999">产品上架</div>
                <div>
									<span class="chanpinshangjiaCol" v-for="(item, index) of chanpinData.mbsDetailed" :class="getlegendChanPinListChanPin(item)" :key="index"
                  ><text v-if="item.num">{{ item.num + '/' + item.count }}</text
                  ><text v-else>{{ item.name }}</text></span
                  >
                </div>
              </div>
            </div>
            <div class="divder-box" />
            <div class="right-box-1">
              <div class="header-top">
                <span class="time">{{ indexDataDateValue }}</span>
                <el-select
                    class="time-select"
                    v-model="timeType"
                    placeholder="Select"
                    size="default"
                    style="width: 100px"
                >
                  <el-option
                      v-for="item in timeTypeOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                  />
                </el-select>
              </div>

              <div class="time-box">
                <div
                    v-for="(item, index) in timeoption"
                    :key="index"
                    :class="
										item.time == currentDate && clickDayIndex != index
											? 'day-col time-day-box'
											: item.time == currentDate && clickDayIndex == index
											? 'day-col time-day-box time-click'
											: clickDayIndex == index
											? 'day-col time-click'
											: clickDayIndex !== index
											? 'day-col'
											: ''
									"
                    @click="clickDay(item, index)"
                >
                  <div class="index" :class="item.noSugar === 1 ? 'noSugar-color-1' : ''">
                    {{ index + 1 }}
                  </div>
                  <div v-if="timeType == '专摆纯度'">
                    <div
                        v-if="item.assetCode && item.time <= currentDate && item.iceRoadRatio"
                        :class="item.iceRoadRatio > 90 ? 'purity-90' : item.iceRoadRatio < 50 ? 'purity-50' : 'purity'"
                    >
                      {{ item.iceRoadRatio }}%
                    </div>
                    <div v-else class="hengxian">
                      <span class="hengxianspan" />
                    </div>
                  </div>
                  <div  v-if="timeType == '纯度'">
                    <div
                        v-if="item.assetCode && item.time <= currentDate && item.plumpness"
                        :class="'purity'"
                    >
                      {{ item.plumpness }}%
                    </div>
                    <div v-else class="hengxian">
                      <span class="hengxianspan" />
                    </div>
                  </div>
                  <div>
                    <span class="circle1" v-if="item.status == '1'"></span>
                    <span class="circle2" v-else-if="item.status == '2'"></span>
                    <span class="circle3" v-else-if="item.status == '3'"></span>
                    <span class="circle4" v-else-if="item.status == '0'"></span>
                  </div>
                </div>
              </div>
              <div :class="{ 'calendar-prompt': true }">
                <div>
                  <svg-icon class="svg-icon-dian-yi" name="lvdian" />
                  <span class="circle1"></span>
                  <span class="margin-right">已拍照上传照片</span>
                </div>
                <div>
                  <svg-icon class="svg-icon-dian-wei" name="lvdian" />
                  <span class="circle2 ml4"></span>
                  <span class="margin-right">不合格照片</span>
                </div>

                <div>
                  <svg-icon class="svg-icon-dian-no" name="lvdian" />
                  <span class="circle3 ml4"></span>
                  <span class="margin-right">未拍照</span>
                </div>
                <div>
                  <svg-icon class="svg-icon-dian-w" name="lvdian" />
                  <span class="circle4 ml4"></span>
                  <span class="margin-right">未开机</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- <div style="height: 30px"></div> -->
    <!--		<div :class="{'footer':true,'all':showAll}">-->
    <div class="footer">
      <div class="footer-header" @click="openBottom">
        <div class="fc" style="color: white">
          <div>冰箱管理记录</div>
          <div class="expand">{{ '<' }}</div>
          <!--          <div class="un-expand">{{'>'}}</div>-->
        </div>
      </div>
    </div>
    <el-drawer v-model="showAll" size="80%" :show-close="false" direction="btt">
      <template #header="{ close }">
        <div @click="close" class="footer-header">
          <div class="fc" style="color: white">
            <div>冰箱管理记录</div>
            <div class="expand">{{ '>' }}</div>
            <!--          <div class="un-expand">{{'>'}}</div>-->
          </div>
        </div>
      </template>
      <div class="drawer">
        <div class="drawer-base">
          <div class="fs">
            <div class="font20 bold">冰箱状态</div>
            <el-button type="primary" size="default" class="ml10" @click="refresh">刷新</el-button>
          </div>
          <div class="mt10">数据采集时间:{{ dataAcquisition.reportAt  || '--' }}</div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">状态:</div>
            <div class="ml3 c-gray">{{ dataAcquisition.workModeSwitch  || '--' }}</div>
          </div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">柜温:</div>
            <div class="ml3 c-gray">{{ dataAcquisition.temperature  || '--' }}</div>
          </div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">语音播报开关:</div>
            <div class="ml3 c-gray">{{ dataAcquisition.audioSwitch  || '--' }}</div>
          </div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">灯光:</div>
            <div class="ml3 c-gray">{{ dataAcquisition.lightBoxSwitch  || '--' }}</div>
          </div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">信号强度:</div>
            <div class="ml3 c-gray">{{ dataAcquisition.signalIntensity  || '--' }}</div>
          </div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">运行模式:</div>
            <div class="ml3 c-gray">{{dataAcquisition.workStatusSwitch || '--' }}</div>
          </div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">设定温度:</div>
            <div class="ml3 c-gray">{{ dataAcquisition.setTemperature  || '--' }}</div>
          </div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">摄像头状态:</div>
            <div class="ml3 c-gray">{{ dataAcquisition.cameraStatus  || '--' }}</div>
          </div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">压缩机状态:</div>
            <div class="ml3 c-gray">{{ dataAcquisition.compressorStatus  || '--' }}</div>
          </div>
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">语音播报音量:</div>
            <div class="ml3 c-gray">{{ dataAcquisition.audioVolume  || '--' }}</div>
          </div>
          <!--					<div class="fs mt12">-->
          <!--						<div class="red-point-10"></div>-->
          <!--						<div class="ml5">当前控制模式:</div>-->
          <!--						<div class="ml3 c-gray"></div>-->
          <!--					</div>-->
          <div class="fs mt12">
            <div class="red-point-10"></div>
            <div class="ml5">门磁状态:</div>
            <div class="ml3 c-gray">{{dataAcquisition.longTimeNotCloseDoor || '--' }}</div>
          </div>
        </div>
        <div class="drawer-center">
          <div class="bold font17 fb">
            温度曲线
            <el-radio-group v-model="limit" @change="initChart">
              <el-radio :value="7" label="近7天"></el-radio>
              <el-radio :value="30" label="近30天"></el-radio>
            </el-radio-group>
          </div>
          <div id="line"></div>
          <div class="fbe mt15">
            <div class="bold font17">巡访记录</div>
            <div class="lookMoreButton" @click="InspectionRecordShow = true" v-if="InspectionRecordList.length > 0">查看更多</div>
          </div>
          <div class="drawer-out">
              <div v-if="InspectionRecordList.length > 0">
                <div class="fbs">
                  <div class="c-gray">{{InspectionRecordList[0].visitorName}}</div>
                  <div class="bold fcb">{{InspectionRecordList[0].visitEndTime}}</div>
                </div>
              </div>
              <div v-else class="fs">
                <div class="ml10 w100 c-gray tc">暂无巡访记录</div>
              </div>
          </div>
          <div class="fbe mt15">
            <div class="bold font17">任务通知</div>
            <div class="lookMoreButton">查看更多</div>
          </div>
          <div class="drawer-out">
            <div class=" tc c-gray">暂无任务通知</div>
            <!--						<div v-for="item in 2" class="mt10" :key="item">-->
            <!--							<div class="fs">-->
            <!--								<div class="red2-point-10"></div>-->
            <!--								<div class="c-gray ml10">锁机预警</div>-->
            <!--								<div class="red2 ml10 bold">未整改</div>-->
            <!--							</div>-->
            <!--							<div class="mt10 ml20 c-gray">原因：连续三次日均纯度小于60% | 通知店主3次 | 通知时间：2024-09-14 14:25:24</div>-->
            <!--						</div>-->
          </div>
        </div>
        <div class="drawer-process">
          <div class="bold font20">流程跟踪</div>
          <div style="max-height: calc(80vh - 140px); overflow-y: auto">
            <div v-for="(item, index) in processInfo" :key="index" class="mt15">
              <div class="fs">
                <div class="red-point-10"></div>
                <div class="ml10">{{ item.type }}</div>
              </div>
              <div class="drawer-out">
                <div class="fbs">
                  <div class="c-gray" v-if="item.type == '故障报修'">
                    <div>申请人:{{item.name}}</div>
                    <div class="mt8">申请来源:{{item.source}}</div>
                    <div class="mt8">报修项目:{{item.project}}</div>
                    <div class="mt8">描述问题:{{item.message}}</div>
                    <div class="mt8">状态:<span class="red">{{item.status}} <span v-if="item.remainder">（剩余{{item.remainder}}天）</span> </span></div>
                  </div>
                  <div class="c-gray" v-else-if="item.type == '冰箱投放'">
                    <div class="mt8">申请人:{{ item.name }}</div>
                    <div class="mt8">申请来源:{{ item.source }}</div>
                    <div class="mt8">作业时间:{{ item.operationTime }}</div>
                    <div class="mt8">完工时间:{{ item.finishTime }}</div>
                    <div class="mt8">状态:{{ item.status }}</div>
                  </div>
                  <div class="c-gray" v-else>
                    <div>{{ item.warehouseName }}</div>

                  </div>
                  <div class="bold fcb">
                    <div>{{ item.createAt }}</div>

                    <div v-if="item.type == '冰箱投放'">
                      <el-button type="primary" @click="toAdvertising">查看投放申请</el-button>
                    </div>
                    <div v-else></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <el-dialog v-model="InspectionRecordShow" title="巡访记录" width="40%" append-to-body destroy-on-close>
        <div>
          <div class="drawer-out" >
              <div class="fbs  mb8" v-for="(item,index) of InspectionRecordList" :key="index">
                <div class="c-gray">{{item.visitorName}}</div>
                <div class="bold fcb">{{item.visitEndTime}}</div>
              </div>
          </div>
        </div>
      </el-dialog>
    </el-drawer>
    <LookMap v-if="isShowLookMap" :longitude-latitude="equipmentInformation" :dialog-visible="isShowLookMap" @close-button="isShowLookMap = false" />
    <ImageAnalyseDialog
        v-if="isShowImageAnalyseDialog"
        :dialog-visible="isShowImageAnalyseDialog"
        :img-list="selectedDayImages"
        :asset-code="assetCode"
        :sale-lists="selectedDayImages[imagesIndex].skuInfos"
        :index="imagesIndex"
        @close-button="isShowImageAnalyseDialog = false"
        @clickNextStep="clickNextStep"
        @clickLastStep="clickLastStep"
    />
    <el-dialog v-model="archivesShow" width="20%" append-to-body destroy-on-close>
      <template #title>
        <div class="bold font20 ml30 tc border-bottom">冰箱档案</div>
      </template>
      <div class="fs">
        <div class="bold">借用协议:</div>
        <el-button size="default" disabled class="ml10">预览</el-button>
        <el-button size="default" disabled>下载</el-button>
      </div>
      <div class="fs mt20">
        <div class="bold">押金收据:</div>
        <el-button size="default" class="ml10" @click="viewPdf(equipmentInformation.receiptUrl,1)">预览</el-button>
        <el-button size="default" @click="downloadPdf(equipmentInformation.receiptUrl,'押金收据.pdf')">下载</el-button>
      </div>
      <div class="fs mt20">
        <div class="bold">投放协议:</div>
        <el-button size="default" class="ml10" @click="viewPdf(equipmentInformation.previewUrl,2)">预览</el-button>
        <el-button size="default" @click="downloadPdf(equipmentInformation.previewUrl,'投放协议.pdf')">下载</el-button>
      </div>
      <el-dialog v-model="showPdf" width="80%" append-to-body destroy-on-close>
        <div class="fc">
          <canvas ref="pdfCanvas"></canvas>
          <canvas ref="pdfCanvas2"></canvas>
        </div>

      </el-dialog>
    </el-dialog>

    <el-dialog v-model="suojiDialogVisible" :title="jiesuojiTitme" width="40%" align-center>
      <el-form ref="ruleFormRef" style="max-width: 700px" :model="ruleForm" status-icon :rules="rules" label-width="auto" class="demo-ruleForm">

        <el-form-item v-if="jiesuojiTitme == '锁机申请'" label="锁机原因" prop="lockReasonShort">
          <el-radio-group v-model="ruleForm.lockReasonShort"  >
            <el-radio value="1" border>机台失控</el-radio>
            <el-radio value="2" border>机台闲置</el-radio>
            <el-radio value="3" border>摆放未达标且不配合</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="jiesuojiTitme == '解锁申请'" label="解锁原因" prop="lockReasonShort">
          <el-radio-group v-model="ruleForm.lockReasonShort"  >
            <el-radio value="1" border>机台解控</el-radio>
            <el-radio value="2" border>机台恢复使用</el-radio>
            <el-radio value="3" border>摆放达标且配合</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="详细描述" >
          <el-input v-model="ruleForm.lockReason" :rows="5" placeholder="请输入详细描述，限制字数100以内" type="textarea" maxlength="100" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="suojiDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="suojiSubmitForm(ruleFormRef)"> 提交 </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script  setup lang="ts">
import * as echarts from 'echarts';
import IndexTrendChart from '/@/components/SalesVolumeManagementChart/index.vue';
import dayjs from 'dayjs';
import { RefreshRight,Lock,Unlock } from '@element-plus/icons-vue';
import LookMap from '/@/views/Inventory/components/LookMap.vue';
import AMapLoader from '@amap/amap-jsapi-loader'; // 按需引入依赖
import RepairApplicationStatusEnum from "/@/dictionaries/RepairApplicationStatusEnum";
import ImageAnalyseDialog from '/@/views/Inventory/components/ImageAnalyseDialog.vue';

//@ts-ignore
import {getDocument, GlobalWorkerOptions} from 'pdfjs-dist';
// import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/build/pdf';
window._AMapSecurityConfig = {
  securityJsCode: '6c5db86367eadc38f7726e136389311c', // 安全密钥
};
import {
  fetchAssetBaseInfo,
  fetchAssetInfo,
  imageRecognition,
  indicatorDetails,
  indicatorIndex,
  processTracking,
  smartDevicePhotoPosition,
  temperatureRecords,
  salesManagement,
  salesTrend,
  smartDevicePhotoPositionCk,
  visitRecord
} from '/@/api/deviceInfo';
import { loadingStore } from '/@/stores/loading';
import pinia from '/@/stores';
import utils from '/@/utils/index';
import {fetchDetailList} from "/@/api/relocation";
import {ElMessage, FormInstance, FormRules} from "element-plus";
import router from "/@/router";
import {deviceLockApplyCheck,deviceLockApplyCreate,deviceLockApplyCreateUnlock,deviceLockApplyUnlock,deviceLockApplyFetchDetail,deviceLockApplyFetchDetailByAssetCode,deviceLockApplyFetchDetailByPid} from "/@/api/Lock";
import {Local} from "/@/utils/storage";
const isShowImages = ref(false)
const assetCode = ref<any>()
const pdfCanvas = ref(null);
const pdfCanvas2 = ref(null);
//展示图片
const showsrcListref = ref<Array<any>>([]);
const showImagePreview = ref(false);
const showPdf = ref(false);
// 标准陈列图
const isBiaoZhuiTu = ref(false)
const archivesShow = ref(false)
//图像分析弹窗展示
const isShowImageAnalyseDialog = ref(false);
const cameraLength = ref(2);
const route = useRoute();
// 销量管理
const salesManagementData = ref<any>({
  year: null,
  month: null,
});
const temperatures = [
  { value: 25, name: 'Low' },
  { value: 30, name: 'Low' },
  { value: 35, name: 'High' },
  { value: 40, name: 'High' },
  { value: 38, name: 'High' },
  { value: 28, name: 'Low' },
];
const limit = ref(7);
let currentDate: any = dayjs().format('YYYY-MM-DD');
//日历选择当前日期
const clickDayIndex = ref<any>(null);
//当前展示图片索引
const imagesIndex = ref<number>(0);
//选择当天的数据
const dayTimeoption = ref<any>({});
const selectedDayImages = ref<Array<any>>([]);
const activeNames = ref<Array<any>>([]);
const indexData = ref();
const indexDataDateValue = ref();
const type = ref(1)
const typeOptions = ref<Array<any>>([
  {
    label: '日推移',
    value: 1
  },
  {
    label: '月推移',
    value: 2
  }
]);
const timeType = ref('纯度')
const timeTypeOptions = ref<Array<any>>([
  {
    label: '专摆纯度',
    value: '专摆纯度',
  },
  // {
  // 	label: '标摆',
  // 	value: '标摆'
  // },
  {
    label: '纯度',
    value: '纯度'
  }
]);
const loadingState = ref(false);
const equipmentInformation = ref<any>({});
const showAll = ref(false);
const chanpinData = ref<any>({})
//数据采集数据
const dataAcquisition = ref<any>({});
const tableData = ref([]);
// 巡访记录
const InspectionRecordList = ref<any>([])
const InspectionRecordShow = ref(false)
const legendChanPinList = ref([
  {
    name: '茶粹',
    sum: 2,
    count: 9,
  },
  {
    name: '大冰茶',
    sum: 0,
    count: 5,
  },
  {
    name: '茶系列',
    sum: 15,
    count: 15,
  },
  {
    name: '凉白开',
    sum: 4,
    count: 8,
  },
  {
    name: '金矿',
    sum: null,
    count: 2,
  },
  {
    name: '天豹',
    sum: 6,
    count: 11,
  },
  {
    name: '苏打水',
    sum: 8,
    count: 18,
  },
  {
    name: '英伦四季',
    sum: 7,
    count: 9,
  },
  {
    name: '芒顿',
    sum: 4,
    count: 6,
  },
]);
//地图展示
const isShowLookMap = ref(false);
const getlegendChanPinList = (category: any) => {
  if (category == '茶粹') {
    return 'csBg';
  } else if (category == '大冰茶') {
    return 'lsBg';
  } else if (category == '茶系列') {
    return 'cxlBg';
  } else if (category == '凉白开') {
    return 'lbkBg';
  } else if (category == '金矿') {
    return 'jkBg';
  } else if (category == '天豹') {
    return 'tbBg';
  } else if (category == '苏打水') {
    return 'sdsBg';
  } else if (category == '英伦四季') {
    return 'C1TBg';
  } else if (category == '芒顿') {
    return 'mdszBg';
  }
};
const getlegendChanPinListChanPin = (val: any) => {
  if (val.name == '茶粹' && val.num > 0) {
    return 'csBg';
  } else if (val.name == '大冰茶' && val.num > 0) {
    return 'lsBg';
  } else if (val.name == '茶系列' && val.num > 0) {
    return 'cxlBg';
  } else if (val.name == '凉白开' && val.num > 0) {
    return 'lbkBg';
  } else if (val.name == '金矿' && val.num > 0) {
    return 'jkBg';
  } else if (val.name == '天豹' && val.num > 0) {
    return 'tbBg';
  } else if (val.name == '苏打水' && val.num > 0) {
    return 'sdsBg';
  } else if (val.name == '英伦四季' && val.num > 0) {
    return 'C1TBg';
  } else if (val.name == '芒顿' && val.num > 0) {
    return 'mdszBg';
  }
};
const value = ref();
const options = ref<Array<any>>([]);
const timeoption = ref<Array<any>>([]);
//经纬度

const indexDataDateValueRefresh = (e: any) => {
  getSalesManagement()
  getSalesTrend()
  getimageRecognition()
  selectedDayImages.value = []
  clickDayIndex.value = null
  chanpinData.value = {
      assetCode: null,
      iceRoadRatio: '',
      items: [],
      mbsD: null,
      mbsDetailed: [],
      mbsN: null,
      plumpness: null,
      sku: null,
      standardReta: null,
      status: null,
    }
  // indicatorDetails(assetCode.value, e).then((res) => {
  // 	if (res.data) {
  // 		indexData.value = res.data;
  // 	} else {
  // 		indexData.value = {};
  // 	}
  // });
};
const typeChange = () => {
  getSalesTrend()
}
const disableCurrent = (time: any) => {
  // 获取当前日期
  const today = dayjs();
  // 获取当前月份和年份
  const currentMonth = today.month();
  const currentYear = today.year();

  // 禁用当前月份之后的日期
  if (time.getFullYear() > currentYear || (time.getFullYear() === currentYear && time.getMonth() > currentMonth)) {
    return true;
  }
  // 允许当前月份及之前的日期
  return false;
};
const clickDay = (item: any, index: any) => {
  if(item.visitEndTime && item.createAt) {
    isShowImages.value = false
  } else {
    isShowImages.value = true
  }
  imagesIndex.value = 0;
  //@ts-ignore
  if (item.time <= currentDate) {
    dayTimeoption.value = item;
    clickDayIndex.value = index;
  } else {
    dayTimeoption.value = item;
    clickDayIndex.value = null;
  }
  // tableData.value = [];
  smartDevicePhotoPosition(assetCode.value, item.time, item.status).then((res) => {
    selectedDayImages.value = res.data;
    console.log('rrrrrrrrrrrrrrr', res)
    // 	if (res.data && res.data.length > 0) {
    // 		tableData.value = res.data[0].skuInfos;
    // 	}
  });
  smartDevicePhotoPositionCk({assetCode: assetCode.value, dateTime: item.time,status: item.status, }).then(res => {
    chanpinData.value = res.data

  }).catch((e) => {
    chanpinData.value = {
      assetCode: null,
      iceRoadRatio: '',
      items: [],
      mbsD: null,
      mbsDetailed: [],
      mbsN: null,
      plumpness: null,
      sku: null,
      standardReta: null,
      status: null,
    }
  })
};
const viewPdf=async (url:string,type:number)=>{
  //@ts-ignore
  let pdfjs = await import('pdfjs-dist/build/pdf');
  //@ts-ignore
  let pdfjsWorker = await import('pdfjs-dist/build/pdf.worker.entry');
  pdfjs.GlobalWorkerOptions.workerSrc = pdfjsWorker;
  showPdf.value=true
  nextTick(()=>{
    loadPdf(url,type)
  })



}
const indexTrend = ref({
  saless: [],
  dailyLifes: [],
  puritys: [],
  days: [],
  isLocator:''
   
});
const key = ref(0);
const getSalesTrend = () => {
  let days: number[] = [];
  let dailyLifes = [];
  salesTrend({assetCode:assetCode.value, time:indexDataDateValue.value, type:type.value}).then(res => {
    if(res.data) {
      res.data.map((item:any) => {
        days.push(item.reportAt)
      })
      dailyLifes = res.data.map((item: any) => {
        return {
          isOnline: item.isOnline,
          value: item.doorCount,
          reportAt: item.reportAt
        };
      });
      indexTrend.value = Object.assign(indexTrend.value, {
        days,
        dailyLifes,
        isLocator: equipmentInformation.value.isLocator

      });
      key.value++;
    } else {
      indexTrend.value.isLocator = ''
      indexTrend.value.days = []
      indexTrend.value.dailyLifes = []
    }
  })
}
const getimageRecognition = () => {
  imageRecognition(assetCode.value, indexDataDateValue.value).then(res => {
    timeoption.value = res.data
    timeoption.value.forEach((i: any, index: number) => {
      // i.iceRoadRatio += 80
      if (i.time == getCurrentDate()) {
        clickDayIndex.value = index;
        console.log('wwwwwwwwwwwwwwwwwwwwwwwxxxxxxxxxxxxxxxxxxxxxx', i)
        clickDay(i, index);
      }
    });
  })
}
const getSalesManagement = () => {
  salesManagement({ assetCode: assetCode.value, time: indexDataDateValue.value }).then((res) => {
    salesManagementData.value = res.data;
  });
};
const clickLastStep = () => {
  if (imagesIndex.value > 0) {
    imagesIndex.value -= 1;
    tableData.value = selectedDayImages.value[imagesIndex.value].skuInfos;
  }
};
const clickNextStep = () => {
  if (imagesIndex.value < selectedDayImages.value.length - 1) {
    imagesIndex.value += 1;
    tableData.value = selectedDayImages.value[imagesIndex.value].skuInfos;
  }
};
onMounted(() => {
  let date = new Date().getFullYear() + '-';
  if ((new Date().getMonth() + 1 + '').length == 1) {
    date = date + '0' + (new Date().getMonth() + 1);
  } else {
    date += new Date().getMonth() + 1;
  }
  indexDataDateValue.value = date;
  assetCode.value = route.query.assetCode;
  getSalesManagement()
  
  Promise.all([
    fetchAssetBaseInfo(assetCode.value),
    fetchAssetInfo(assetCode.value),
    imageRecognition(assetCode.value, indexDataDateValue.value),
    visitRecord(assetCode.value)
  ]).then((res) => {
    const [{ data: data1 }, { data: data2 }, { data: data3 }, { data: data4 }] = res;
    equipmentInformation.value = data1;
    getSalesTrend()
    initMap();
    dataAcquisition.value = data2;
    timeoption.value = data3;
    InspectionRecordList.value = data4
    console.log('InspectionRecordList', InspectionRecordList.value)
    timeoption.value.forEach((i: any, index: number) => {
      // i.iceRoadRatio += 80;
      if (i.time == getCurrentDate()) {
        clickDayIndex.value = index;
       
        clickDay(i, index);
      }
    });
    console.log('timeoption.value', timeoption.value);
    // smartDevicePhotoPosition(
    //     assetCode.value,
    //     indexDataDateValue.value,
    //     timeoption.value.filter((i: any) => i.time == getCurrentDate())[0].status
    // ).then((res) => {
    //   if (res.data) selectedDayImages.value = res.data;
    //   if (res.data && res.data.length > 0) {
    //     tableData.value = res.data[0].skuInfos;
    //   }
    // });
    
  });
  getProcess();
  
});
const loadPdf = async (url:string,type:number) => {
  const loadingTask = getDocument(url);
  const pdf = await loadingTask.promise;

  const pageNumber = 1; // 预览第一页
  const page = await pdf.getPage(pageNumber);

  const canvas = pdfCanvas.value;
  const context = canvas.getContext('2d');
  const viewport = page.getViewport({ scale: 1.0 });
  canvas.height = viewport.height;
  canvas.width = viewport.width;
  const renderContext = {
    canvasContext: context,
    viewport: viewport
  };
  page.render(renderContext).promise;

  if(type==2){
    const page2 = await pdf.getPage(2);
    const canvas2 = pdfCanvas2.value;
    const context2 = canvas2.getContext('2d');
    const viewport2 = page2.getViewport({ scale: 1.0 });

    canvas2.height = viewport2.height;
    canvas2.width = viewport2.width;

    const renderContext2 = {
      canvasContext: context2,
      viewport: viewport2
    };

    page2.render(renderContext2);
  }


};
const refresh = () => {
  const loading = loadingStore(pinia);
  loading.showLoading();
  fetchAssetInfo(assetCode.value).then((res) => {
    if (res.success) {
      dataAcquisition.value = res.data;
    }
    loading.hideLoading();
  });
};
const processInfo = ref<any>([]);
const getProcess = () => {
  processTracking(assetCode.value).then((res) => {
    if (res.success) {
      processInfo.value = res.data;
    }
  });
};
const refreshIcon=()=>{
  const loading = loadingStore(pinia);
  loading.showLoading();
  fetchAssetBaseInfo(assetCode.value).then(res=>{
    loading.hideLoading()
    if(res.success){
      equipmentInformation.value = res.data;
    }

  })
}
let map = null;
const initMap = () => {
  AMapLoader.load({
    key: '86468d08da5e9e1ac3499ca77074cb50', // 申请好的Web端开发者Key，首次调用 load 时必填
    version: '2.0', // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
    plugins: [], // 需要使用的的插件列表，如比例尺'AMap.Scale'等
  })
      .then((AMap) => {
        // console.log(AMap)
        map = new AMap.Map('map', {
          viewMode: '2D', //  是否为3D地图模式
          zoom: 13, // 初始化地图级别
          center: [equipmentInformation.value.lng, equipmentInformation.value.lat], // 中心点坐标
          resizeEnable: true,
        });
        const marker = new AMap.Marker({
          position: new AMap.LngLat(equipmentInformation.value.lng, equipmentInformation.value.lat),
          // center: [120.4328403, 36.1608957]
        });
        map.add(marker);
        map.on('click', (e) => {
          console.log('click',e)
          isShowLookMap.value = true; // 点击地图后显示弹窗
          console.log(isShowLookMap.value)
        });
      })
      .catch((e) => {
        console.log(e);
      });
};
const getCurrentDate = () => {
  // 创建一个新的日期对象
  let today = new Date();

  // 获取年份
  let year = today.getFullYear();

  // 获取月份，月份从0开始，所以需要加1
  let month: any = today.getMonth() + 1;
  month = month < 10 ? '0' + month : month;

  // 获取日期
  let day: any = today.getDate();
  day = day < 10 ? '0' + day : day;

  // 格式化日期为 YYYY-MM-DD
  let formattedDate = year + '-' + month + '-' + day;

  return formattedDate;
};
const openBottom = () => {
  showAll.value = true;
  nextTick(() => {
    initChart();
  });
};
const initChart = () => {
  let xData: any = [];
  let data: any = [];
  // for (let i = 0; i <= 155; i++) {
  //   data.push(i)
  // }
  temperatureRecords(assetCode.value, limit.value).then((res) => {
    if (res.success) {
      xData = res.data.map((i) => i.formatHour);
      data = res.data.map((i) => i.temp);
      const chart = echarts.init(document.getElementById('line'));

      // 获取最大值并加10
      const maxTemperature = Math.max(...temperatures.map((item) => item.value)) + 10;

      chart.setOption({
        grid: {
          top: '10%',
          bottom: '15%',
          left: '5%',
          right: '5%',
        },
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            // 获取 x 轴坐标
            const xAxisValue = params[0].axisValue; // 获取 x 轴的值

            // 构建 tooltip 内容
            return `
            <div>
                <strong>${xAxisValue}</strong>
                <div>${params[0].marker} 温度: ${params[0].data} ℃</div>
            </div>
        `;
          },
        },
        xAxis: {
          type: 'category',
          data: xData,
          axisTick: {
            // 使刻度线与标签对齐
            alignWithLabel: true,
          },
          axisLabel: {
            margin: 10,
            fontSize: 12,
            interval: limit.value==7?23:95,
            // interval: (index: number) => {
            //   return xData[index].includes('(00时)') ? 0 : 'auto';
            // },
            rotate: 0,
            // formatter: function (value: any) {
            //   return value.includes('(00时)') ? value : '';
            // }
          },
        },
        yAxis: {
          type: 'value',
          max: 50,
        },
        dataZoom: [
          {
            type: 'inside',
            xAxisIndex: 0,
            startValue: 0,
            endValue: xData.length - 1,
          },
        ],
        series: [
          {
            name: '温度',
            type: 'line',
            data,
            lineStyle: {
              width: 2,
            },
            // 不显示圆点
            symbol: 'none',
          },
        ],
      });
      window.addEventListener('resize', function () {
        console.log('resize');
        // 重新调整图表大小
        chart.resize();
      });
    }
  });
};
const downloadPdf=(url:string,title:string)=>{

  const downloadElement = document.createElement("a");

  downloadElement.href = url;
  downloadElement.download = title; //下载后文件名
  document.body.appendChild(downloadElement);
  downloadElement.click(); //点击下载
  document.body.removeChild(downloadElement); //下载完成移除元素
}
const toAdvertising=()=>{
  fetchDetailList({pageNum:1,pageSize:10,assetCode:assetCode.value}).then(res=>{
    if(res.success){
      if(res.data.records.length>0){
        localStorage.setItem('advertisingItem', JSON.stringify(res.data.records[0]));
        router.push({
          path: '/Relocation/advertising-detail',
        });
      }else{
        ElMessage.error('未查询到相关投放申请')
      }
    }
  })
}
const repairToolitip=()=>{
  let content=''
  if(equipmentInformation.value.repairs){
    equipmentInformation.value.repairs.forEach(item=>{
      console.log(5552)
      console.log(item,'item')
      content+=(item.project+'('+item.status+');')
    })
  }
  return content
}
const repairToolitip2=()=>{
  let content=''
  if(equipmentInformation.value.repairs){
    if(equipmentInformation.value.repairs.length==0){
      content='没有维修'
    }else if(equipmentInformation.value.repairs.every(i=>i.status=='维修完成')){
      content ='维修完成'
    }
  }
  return content

}
const roles = Local.get('userInfo').roleIds;
const suojiDialogVisible = ref(false);
const suoJiShenQingIsShow = [8, 9, 10, 13, 14].some((item) => roles.includes(item)) ? true : false;
const jiesuojiTitme = ref('')
const ruleForm = reactive({
  lockReason: '',
  lockReasonShort: '1'
});
const ruleFormRef = ref<FormInstance>();
const rules = reactive<FormRules<typeof ruleForm>>({
  lockReason: [{ required: true, message: '请输入详细描述', trigger: 'blur' }],
  lockReasonShort:  [{ required: true, message: '请选择', trigger: 'blur' }],
});
const clickSuoJiButton = async () => {
  if(equipmentInformation.value.isLocator) {
    ElMessage({
      message: '当前冰箱是定位模块，不支持锁机',
      type: 'warning',
    });
    return
  }
  const params = {
    assetCode: assetCode.value,
  };
  const data = await deviceLockApplyCheck(params);
  if (data.data == false) {
    ruleForm.lockReason = '';
    ruleForm.lockReasonShort = '1'
    if (suoJiShenQingIsShow) {
      suojiDialogVisible.value = true;
      jiesuojiTitme.value = '锁机申请'
    } else {
      ElMessage.warning('没有锁机权限');
    }
  } else {
    ElMessage({
      message: '锁机审批中，无需重复提交',
      type: 'warning',
    });
  }
};
const suojiSubmitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate(async (valid) => {
    if (valid) {
      const params = {
        assetCode: assetCode.value,
        lockReason: ruleForm.lockReason,
        customerCode: equipmentInformation.value.shopCode,
        customerId: equipmentInformation.value.shopId,
        customerName: equipmentInformation.value.shopName,
        lockReasonShort: ruleForm.lockReasonShort,
        photoUrl: ''
      };
      if(jiesuojiTitme.value == '锁机申请') {
        const data = await deviceLockApplyCreate(params);
        suojiDialogVisible.value = false;
        if (data.success) {
          getFetchAssetBaseInfo();
          ElMessage({
            type: 'success',
            message: '申请成功',
          });
        }
      }
      if(jiesuojiTitme.value == '解锁申请') {
        const data = await deviceLockApplyCreateUnlock(params);
        suojiDialogVisible.value = false;
        if (data.success) {
          getFetchAssetBaseInfo();
          ElMessage({
            type: 'success',
            message: '申请成功',
          });
        }
      }

    } else {
      console.log('error submit!');
    }
  });
};
const clickJieSuoButton = async () => {
  if(equipmentInformation.value.isLocator) {
    ElMessage({
      message: '当前冰箱是定位模块，不支持锁机',
      type: 'warning',
    });
    return
  }
  // ElMessageBox.confirm('是否确认设备解锁?', '申请锁机', {
  // 	confirmButtonText: '确认',
  // 	cancelButtonText: '取消',
  // 	type: 'warning',
  // })
  // 	.then(async () => {
  // 		const params = {
  // 			assetCode: assetCode.value,
  // 		};
  // 		const data = await deviceLockApplyUnlock(params);
  // 		if (data.success) {
  // 			getFetchAssetBaseInfo();
  // 			ElMessage({
  // 				type: 'success',
  // 				message: '解锁成功',
  // 			});
  // 		}
  // 	})
  // 	.catch(() => {});
  const params = {
    assetCode: assetCode.value,
  };
  const data = await deviceLockApplyCheck(params);
  if (data.data == false) {
    ruleForm.lockReason = '';
    ruleForm.lockReasonShort = '1'
    suojiDialogVisible.value = true;
    jiesuojiTitme.value = '解锁申请'
  } else {
    ElMessage({
      message: '解锁审批中，无需重复提交',
      type: 'warning',
    });
  }
};
const getFetchAssetBaseInfo = async () => {
  const data = await fetchAssetBaseInfo(assetCode.value);
  equipmentInformation.value = data.data;
};
import myImage from '/src/views/Inventory/svg/biaozhanchenlietu.png'; 
const getDevSpecification = (val:any) => {
  if(val == '600单冷型N版' ) {
    return 'https://jmlfood-ams.obs.cn-north-4.myhuaweicloud.com/ams/app_resource/600%E5%9E%8B.png'
  } else if(val == '800单冷型N版' ) {
    return 'https://jmlfood-ams.obs.cn-north-4.myhuaweicloud.com/ams/app_resource/800%E5%9E%8B.png'
  } else if(val == '1200单冷型N版' ) {
    return 'https://jmlfood-ams.obs.cn-north-4.myhuaweicloud.com/ams/app_resource/1200%E5%9E%8B.png'
  } else if(val == '1200单冷自贩型' ) {
    return 'https://jmlfood-ams.obs.cn-north-4.myhuaweicloud.com/ams/app_resource/1200%E8%87%AA%E8%B4%A9%E5%9E%8B.png'
  } else {
    return myImage
  }
}
</script>
<style  lang="scss" scoped>
.csBg {
  background: #0a9498;
  color: #ffffff;
}
.lsBg {
  background: #a07a76;
  color: #ffffff;
}
.cxlBg {
  background: #19a72c;
  color: #ffffff;
}
.lbkBg {
  background: #ea071a;
  color: #ffffff;
}
.jkBg {
  background: #b60875;
  color: #ffffff;
}
.tbBg {
  background: #fd9a1d;
  color: #ffffff;
}
.sdsBg {
  background: #66f5d1;
  color: #ffffff;
}
.C1TBg {
  background: #f0ed59;
  color: #ffffff;
}
.mdszBg {
  background: #1d53c8;
  color: #ffffff;
}
.dingwei-top {
  display: flex;
  justify-content: space-between;
  background: #f8d5ff;
  border-radius: 4px 4px 0px 0px;
  font-size: 14px;
  padding: 6px 4px 4px;
  margin-bottom: 10px;
  .img{
    width: 16px;
    height: 16px;
    margin: 0 6px;
  }
}
.container {
  padding: 18px;
  height: calc(100vh - 50px);
  background: #f6f6f6;
  position: relative;
  .content {
    position: relative;
    display: flex;
    margin-bottom: 18px;
    height: calc(100% - 30px);
    .left-box {
      width: 25%;
      margin-right: 15px;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      .card {
        padding: 15px 14px;
        background: #ffffff;
        box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.27);
        border-radius: 2px;
        flex-grow: 1;
        height: calc(100vh - 160px);
        overflow-y: auto;
        &-name {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          margin-left: 5px;
          > div {
            font-size: 20px;
            font-weight: bold;
          }
        }
        &-code {
          color: #9b9b9b;
          font-size: 16px;
          margin-top: 10px;
          margin-left: 5px;
        }
        &-icons {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          margin-top: 10px;
        }
        &-icon {
          padding: 5px;
          background-color: white;
          box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.27);
          border-radius: 50%;
          img {
            width: 27px;
            height: 27px;
          }
        }
        &-icon2{
          padding: 7px;
          background-color: white;
          box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.27);
          border-radius: 50%;
          img {
            width: 22px;
            height: 22px;
          }
        }
        &-map {
          width: 100%;
          height: 250px;
          border-radius: 10px;
          margin-top: 10px;
        }
      }
      .icons {
        height: 20px;
        width: 20px;
        margin-right: 10px;
      }

      .header {
        font-size: 20px;
        color: #333333;
        font-weight: bold;
      }
      .header-fu {
        font-size: 20px;
        color: #cf0c0c;
        font-weight: bold;
      }
    }
    .right-box {
      width: calc(75% - 18px);
      display: flex;
      flex-direction: column;
      .right-box-content {
        flex-grow: 1;
        // height: calc(100vh - 200px);
        // overflow-y: auto;

      }
      .row-box {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 32px;
        .icons {
          height: 20px;
          width: 20px;
          margin-right: 10px;
        }
        .header {
          font-size: 20px;
          color: #333333;
          font-weight: bold;
        }
        .header-fu {
          font-size: 20px;
          color: #cf0c0c;
          font-weight: bold;
        }
      }
      .card-box {
        padding: 15px 14px;
        height: 340px;
        background: #ffffff;
        box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.27);
        border-radius: 2px;
        .col-box {
          .header {
            text-align: center;
            font-weight: bold;
            background: #ffd5d5;
            border-radius: 4px 4px 0px 0px;
            font-size: 16px;
            color: #cf0c0c;
            padding: 2px 0;
          }
          > .row-1 {
            background: #fff9f9;
            border-radius: 4px;
            padding: 15px;
            > .text-box {
              text-align: center;
              .value {
                font-size: 18px;
                color: #333333;
                font-weight: bold;
              }
              .lable {
                font-size: 12px;
                color: #333333;
              }
            }
          }
        }
        .col-box1 {
          .header {
            text-align: center;
            font-weight: bold;
            background: #d5f3ff;
            border-radius: 4px 4px 0px 0px;
            font-size: 16px;
            color: #0c94cf;
            padding: 2px 0;
          }
          > .row-1 {
            background: #f9fdff;
            border-radius: 4px;
            padding: 15px;
            > .text-box {
              text-align: center;
              .value {
                font-size: 18px;
                color: #333333;
                font-weight: bold;
              }
              .lable {
                font-size: 12px;
                color: #333333;
              }
            }
          }
        }
        .col-box2 {
          .header {
            text-align: center;
            font-weight: bold;
            background: #f8d5ff;
            border-radius: 4px 4px 0px 0px;
            font-size: 16px;
            color: #a60ccf;
            padding: 2px 0;
          }
          > .row-1 {
            background: #fef9ff;
            border-radius: 4px;
            padding: 15px;
            > .text-box {
              text-align: center;
              .value {
                font-size: 18px;
                color: #333333;
                font-weight: bold;
              }
              .lable {
                font-size: 12px;
                color: #333333;
              }
            }
          }
        }
        .type-select-box {
          width: 100%;
          text-align: right;
          margin-top: 10px;
        }
        .chart-box {
          height: 150px;
          // height: 176px;
          .legend-box {
            display: flex;
            justify-content: center;
            color: #999999;
            .legend-box-cen {
              display: flex;
              align-items: center;
              .icon-xiaoliang {
                display: inline-block;
                width: 15px;
                height: 15px;
                border-radius: 2px;
                background: #F2586E;
                margin: 0 10px;
              }
              .icons {
                width: 15px;
                height: 15px;
                margin: 0 10px;
              }
            }
          }
        }
      }
      .card-box2-w-is {
        width: calc(75% - 18px + 225px) ;
      }
      .card-box2-w-no {
        width: calc(75% - 18px) ;
      }
      .card-box2 {
        position: absolute;
        right: 0;
        display: flex;
        height: calc(100% - 440px);
        flex-grow: 1;
        background: #ffffff;
        border-radius: 8px;
        .left1 {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          // padding: 0 10px;
          width: 34px;
          height: 100%;
          font-size: 12px;
          color: #ffffff;
          line-height: 17px;
          text-align: center;
          border-radius: 8px 0px 0px 8px;
          background: #c71414;
          .text {
            padding: 0 10px;
          }
          .icons {
            width: 20px;
            height: 20px;
          }
        }
        .biaozhanchenlietu-box {
          padding: 10px 0 0 15px;
          width: 250px;
          text-align: center;
          .biaozhanchenlietu-img {
            height: 320px;
            
          }
          .name {
            font-size: 20px;
            color: #333333;
            font-weight: bold;
            text-align: center;
          }
        }
        .left2 {
          width: 15.7%;
          padding: 15px 0 0 15px;
          .image-box {
            position: relative;
            .img1 {
              // width: 170px;
              width: 100%;
              border-radius: 8px;
            }
            .zuoyou {
              position: absolute;
              bottom: 75px;
              left: 8px;
              width: 39px;
              height: 39px;
              line-height: 30px;
              text-align: center;
              background: rgba(0, 0, 0, 0.47);
              border-radius: 8px;
              color: #ffffff;
            }
            .hege {
              position: absolute;
              bottom: 75px;
              right: 8px;
              width: 48px;
              height: 48px;
            }
            .footer-box-img {
              position: absolute;
              padding: 4px;
              bottom: 2px;
              width: 100%;
              background: rgba(0, 0, 0, 0.21);
              border-radius: 0px 0px 8px 8px;
              font-size: 10px;
              color: #ffffff;
            }
            .type {
              position: absolute;
              display: flex;
              align-items: center;
              justify-content: center;
              width: 100%;
              padding: 4px 0;
              top: 20px;
              background-color: rgb(178 23 0 / 40%);
              color: #fff;
              text-align: center;
              // border: 4px solid red;
              border-radius: 10px;
              font-size: 16px;
              .jingshi {
                width: 30px;
                height: 30px;
                margin-right: 10px;
              }
            }
          }
          .no-img-data {
            margin-top: 50px;
            .test_box {
              text-align: left;
              .test_title {
                font-size: 12px;
                line-height: 20px;
              }
              .test_1 {
                color: #bfbfbf;
                font-size: 12px;
                line-height: 20px;
              }

            }
          }
          .button-box {
            display: flex;
            justify-content: space-between;
            margin-top: 5px;
            .button {
              padding: 0 10px;
              height: 25px;
              line-height: 25px;
              background: #bfbfbf;
              border-radius: 4px;
              color: #ffffff;
            }
            .jintou {
              width: 25px;
              height: 25px;
            }
          }
        }
        .divder-box {
          margin: 15px;
          width: 1px;
          height: calc(100% - 30px);
          background: #e3e3e3;
        }
        .content-box {
          width: 45%;
          padding: 15px 0 0;
          .row-box1 {
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 66px;
            .col-box {
              text-align: center;
              .value {
                font-size: 32px;
                color: #1a7f1e;
                height: 45px;
                line-height: 45px;
                height: 45px;
              }
              .value-tima {
                font-size: 32px;
                color: #CF0C0C;
                height: 45px;
                line-height: 45px;
                height: 45px;
              }
              .value-sumLayer {
                font-size: 32px;
                color: #333333;
                line-height: 45px;
                height: 45px;
                .dianwei {
                  font-size: 16px;
                }
              }
              .value-bishou {
                font-size: 32px;
                color: #333333;
                height: 45px;
                line-height: 45px;
                height: 45px;
              }
              .value-sumLayer {
                font-size: 32px;
                color: #333333;
                line-height: 45px;
                height: 45px;
                .dianwei {
                  font-size: 16px;
                }
              }
              .zong {
                font-size: 18px;
                color: #333333;
              }
              .danwei{
                color: #1a7f1e;
              }
              .lable-box {
                .lable-1 {
                  font-weight: bold;
                  font-size: 16px;
                  color: #333333;
                }
                .lable-2 {
                  font-size: 16px;
                  color: #333333;
                }
              }
            }
          }
          .divder-row-box {
            margin: 10px 0 10px;
            width: 100%;
            height: 1px;
            background: #e3e3e3;
          }
          .table-box {
            height: calc(100% - 140px);
          }
          .skuAbbName-style {
            display: flex;
            align-items: center;
            .kuai {
              display: inline-block;
              width: 10px;
              height: 10px;
              margin-right: 10px;
            }
          }
          .chanpinshangjiaCol {
            display: inline-block;
            width: 50px;
            height: 25px;
            line-height: 25px;
            text-align: center;
            border: 1px solid #e3e3e3;
            border-right: none;
            font-size: 12px;
          }
          .chanpinshangjiaCol:nth-child(9) {
            border-right: 1px solid #e3e3e3;
          }
        }
        .right-box-1 {
          width: 30%;
          .header-top {
            margin: 2px 0 0 0;
            .time {
              margin-right: 10px;
            }
            .time-select {
              width: 120px !important;
            }
          }
          .time-box {
            display: flex;
            flex-wrap: wrap;

            justify-content: flex-start;
            margin-left: 15px;

            .day-col {
              width: 14%;
              // height: 78px;
              text-align: center;
              padding: 5px;
              border-radius: 8px;
              cursor: pointer;
              box-sizing: border-box;
              .index {
                font-size: 16px;
              }
              .purity-90 {
                height: 14px;
                line-height: 14px;
                font-size: 14px;
                color: #c71414;
              }
              .noSugar-color-1 {
                color: #c71414;
              }
              .purity-50 {
                height: 14px;
                line-height: 14px;
                font-size: 14px;
                color: #971d1c;
              }
              .purity {
                height: 14px;
                line-height: 14px;
                font-size: 14px;
                color: #999;
              }
              .hengxian {
                // font-weight: bold;
                width: 100%;
                // height:4px;
                // line-height: 4px;
                .hengxianspan {
                  display: inline-block;
                  width: 20%;
                  height: 2px;
                  background: #919191;
                }
              }
            }
          }
          .calendar-prompt {
            margin-top: 0px;
            display: flex;
            align-items: center;
            justify-content: space-evenly;
            font-size: 12px;
          }
          .mt10 {
            margin-top: 10px;
          }
          .mt20 {
            margin-top: 20px;
          }
        }
      }
    }
  }
  .footer {
    position: absolute;
    width: 98%;
    bottom: 0;
    left: 1%;
    height: 30px;
    overflow-y: hidden;
    transition: height 0.5s;
    background-color: white;
    &-header {
      height: 30px;
      background: #c71414;
      border-top-left-radius: 7px;
      border-top-right-radius: 7px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}
// .nodataDisplay-box {
//   position: relative;
//   .type {
//     position: absolute;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     // width: 200px;
//     padding: 4px 0;
//     // top: 20px;
//     // left: 50%;
//     margin-left: -120px;
//     background-color: rgb(178 23 0 / 40%);
//     color: #fff;
//     text-align: center;
//     // border: 4px solid red;
//     border-radius: 10px;
//     font-size: 16px;
//     .jingshi {
//       width: 30px;
//       height: 30px;
//       margin-right: 10px;
//     }
//   }
// }
:deep(.el-drawer__header) {
  height: 30px;
  background: #c71414;
  border-top-left-radius: 7px;
  border-top-right-radius: 7px;
  display: flex;
  justify-content: center;
  align-items: center;
}
:deep(.el-drawer) {
  border-top-left-radius: 7px;
  border-top-right-radius: 7px;
  background-color: white !important;
}
.drawer-out {
  background-color: #f3f3f3;
  border-radius: 5px;
  padding: 20px;
  margin-top: 10px;
}
.all {
  height: 500px !important;
}
.fs {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
:deep(.el-dialog__header){
  padding-bottom: 0 !important;
}
.fb {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
:deep(.el-dialog) {
  border-radius: 5px;
  margin: 0 auto !important;
  position: absolute;

}
:deep(.el-dialog__body) {
  padding: 0 !important;
}
.red-point {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: #c71414;
  margin-left: 5px;
}
@mixin red-point-common($i) {
  width: $i + px;
  height: $i + px;
  border-radius: 50%;
  background-color: #c71414;
}
.red-point-10 {
  @include red-point-common(10);
}
.red-point-15 {
  @include red-point-common(15);
}
.red2-point-10 {
  @include red-point-common(10);
  background-color: #8e1c1c !important;
}
.red2 {
  color: #8e1c1c;
}
.green {
  color: #2c9c3b;
}
:deep(.el-collapse) {
  border: none !important;
}
:deep(.el-collapse-item) {
  background-color: #fff9f9 !important;
  border: none !important;
  margin-top: 5px;
  border-radius: 10px !important;
}
:deep(.el-collapse-item__header) {
  background-color: #fff9f9 !important;
  border: none !important;
}
:deep(.el-collapse-item__wrap) {
  border: none !important;
  background-color: white !important;
}
.c-gray {
  color: #a1a1a1;
  margin-left: 15px;
}
.fc {
  display: flex;
  justify-content: center;
  align-items: center;
}
.bold {
  font-weight: bold;
}
.expand {
  padding: 1px 5px;
  border-radius: 50%;
  border: 1px solid white;
  background-color: rgba(0, 0, 0, 0);
  color: white;
  transform: rotate(90deg);
  margin-left: 10px;
}
.drawer {
  display: flex;
  justify-content: flex-start;
  align-items: stretch;
  font-size: 16px;
  &-base {
    width: 18%;
    box-sizing: border-box;
    padding: 30px;
  }
  &-center {
    box-sizing: border-box;
    padding: 30px;
    width: 47%;
  }
  &-process {
    box-sizing: border-box;
    padding: 30px;
    width: 35%;
  }
}
#line {
  width: 100%;
  height: 200px;
  >div{
    width: 100% !important;
  }
}
.fbe {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
 
}
.lookMoreButton {
  cursor: pointer;
}
.footer-box {
  height: 30px;
  background: red;
}
.jiantou_fill {
  font-size: 24px;
  color: #999;
  cursor: pointer;
}
.jiantou_fill:hover {
  color: #991c1c;
}
.svg-icon-dian-yi {
  font-size: 18px;
  color: #991c1c;
}
.svg-icon-dian-wei {
  font-size: 18px;
  color: #991c1c;
}
.svg-icon-dian-no {
  font-size: 18px;
  color: #ffae00;
}
.svg-icon-dian-w {
  font-size: 18px;
  color: #919191;
}
.circle {
  min-width: 8px !important;
  min-height: 8px;
  border-radius: 50%;
  display: inline-block;
}
.circle1 {
  @extend .circle;
  background-color: #438e94;
}
.circle2 {
  @extend .circle;
  background-color: #991c1c;
}
.circle3 {
  @extend .circle;
  background-color: #ffae00;
}
.circle4 {
  @extend .circle;
  background-color: #919191;
}
.time-click {
  background: #c71414;
  color: #fff;
  .noSugar-color-1 {
    color: #ffffff !important;
  }
  .purity,
  .purity-90,
  .purity-50 {
    color: #fff !important;
  }
  .hengxian {
    // font-weight: bold;
    width: 100%;
    height: 18px;
    .hengxianspan {
      display: inline-block;
      width: 20%;
      height: 2px;
      background: #fff !important;
    }
  }
}
.fbs {
  display: flex;
  justify-content: space-between;
  align-items: stretch;
}
.red {
  color: #c71414;
}
.tc{
  text-align: center;
}
.fcb{
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.border-bottom{
  border-bottom: 1px solid #F2F5F4;
}
.mb20{
  margin-bottom: 20px;
}
.bold{
  font-weight: bold;
}
</style>
<style>
/* .layout-container .layout-main  {
	background-color: #ffffff !important;
  } */
</style>
