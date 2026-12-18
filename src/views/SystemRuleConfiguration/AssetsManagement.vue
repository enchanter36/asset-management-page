<template>
    <div>
        <div class="flex align-content page-header ">
            <div class="title">资产管理</div>
            <!-- <el-button type="primary" size="small">申请</el-button> -->
            <!-- <el-button type="info" @click="importButton" size="small">导入</el-button> -->
            
        </div>
        <div class="tabs-box">
            <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
                <el-tab-pane label="设备采购" name="first" >
                    <el-card class="box-card">
                        <div class="title">
                            <span>一、厂商信息</span>
                            <el-button v-if="manufacturerInformatioEditShow" type="primary" @click="clickManufacturerInformatioEditShow()">编辑</el-button>
                            <el-button v-else type="primary" @click="clickManufacturerInformatioSaveShow">保存</el-button>
                        </div>
                        <el-table border :data="tableData" style="width: 100%" :header-cell-class-name="tableHeaderClassName">
                            <el-table-column
				show-overflow-tooltip prop="date" label="厂商编码" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="name" label="厂商名称" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="address" label="厂商简称" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="date" label="税号" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="name" label="开户银行" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="address" label="银行账户" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="date" label="单位地址" min-width="180" align="center"  >
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="name" label="电话" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="address" label="状态" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="date" label="保证金" min-width="180" align="center">
                                <el-table-column
				show-overflow-tooltip prop="name" label="年度" min-width="180" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="总额" min-width="180" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="罚款" min-width="180" align="center" >
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="余额" min-width="180" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="name" label="更新时间" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                        </el-table>
                        <div class="title">
                            <span>二、型号价格</span>
                            <el-button v-if="modelPriceEditShow" type="primary" @click="clickModelPriceEditShow()">编辑</el-button>
                            <el-button v-else type="primary" @click="clickModelPriceSaveShow()">保存</el-button>
                        </div>
                        <el-table border :data="tableData" style="width: 100%" :row-class-name="tableRowClassName"  :header-cell-class-name="tableHeaderClassName1">
                            <el-table-column
				show-overflow-tooltip prop="date" label="厂商简称" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="modelPriceEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="厂家型号" label="厂家型号" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="modelPriceEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="规格型号" label="规格型号" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="modelPriceEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="单价(未税)" label="单价(未税)" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="modelPriceEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="生效日期" label="生效日期" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="modelPriceEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="失效日期" label="失效日期" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="modelPriceEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                        </el-table>
                        <div class="title">三、订单规则</div>
                        <div class="tishi"><el-icon class="icon-style" :size="20"><WarningFilled /></el-icon>订单规则: 量产：D+45，预约订单转正式订单也是45天；现货：默认D+10，下单时可以改</div>
                        <div class="dingdan-row">
                            <span>量产到货天数:</span>
                            <el-input class="input-width" type="number" v-model="input" :min="0" />
                            <el-button type="primary" link>编辑</el-button>
                            <el-button type="primary" link>保存</el-button>
                        </div>
                        <div class="dingdan-row">
                            <span>现货到货天数:</span>
                            <el-input class="input-width" type="number" v-model="input" :min="0" />
                            <el-button type="primary" link>编辑</el-button>
                            <el-button type="primary" link>保存</el-button>
                        </div>
                        <div class="title">四、逾期罚款规则</div>

                        <div class="tishi"><el-icon class="icon-style" :size="20"><WarningFilled /></el-icon>逾期罚款规则: (0.5%/天)超100天保证金全扣</div>
                        <div class="dingdan-row">
                            <span>扣款规则:</span>
                            <el-input class="input-width" type="number" v-model="input" :min="0" /> %/天 超
                            <el-input class="input-width" type="number" v-model="input" :min="0" /> 天保证金全扣
                            <el-button type="primary" link>编辑</el-button>
                            <el-button type="primary" link>保存</el-button>
                        </div>
                    </el-card>
                </el-tab-pane>
                <el-tab-pane label="配送规则" name="second">
                    <el-card class="box-card">
                        <div class="title">
                            <span>一、配送费用结算规则</span>
                            <el-button v-if="manufacturerInformatioEditShow" type="primary" @click="clickManufacturerInformatioEditShow()">编辑</el-button>
                            <el-button v-else type="primary" @click="clickManufacturerInformatioSaveShow">保存</el-button>
                        </div>
                        <el-table border :data="tableData" style="width: 100%" :header-cell-class-name="tableHeaderClassName2">

                            <el-table-column
				show-overflow-tooltip prop="address" label="型号" min-width="140" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="date" label="配送" min-width="140" align="center">
                                <el-table-column
				show-overflow-tooltip prop="name" label="单台基准价" min-width="140" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="距离倍数" min-width="140" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="起送台数" min-width="140" align="center" >
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="date" label="清洁包装" min-width="140" align="center">
                                <el-table-column
				show-overflow-tooltip prop="name" label="价格(台/次)" min-width="140" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="考核时效(天)" min-width="140" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="date" label="清洁包装(外观翻新)" min-width="140" align="center">
                                <el-table-column
				show-overflow-tooltip prop="name" label="价格(台/次)" min-width="140" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="考核时效(天)" min-width="140" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="name" label="生效日期" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="name" label="失效日期" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                        </el-table>
                        <div class="peisongtishi">
                            <div class="row1"><el-icon class="icon-style" :size="20"><WarningFilled /></el-icon>标准:  (单台基准价*距离倍数)</div>
                            <div class="row2">加急：1、待配送台数未达到起送台数：(单台基准价*距离倍数) * (起送台数/当前待台数) *（标准时效/加急时效）     2、待配送台数达到起送台数：(单台基准价*距离倍数)*（标准时效/加急时效）</div>
                        </div>
                        <div class="title">
                            <span>二、距离倍数计算规则</span>
                            <!-- <el-button v-if="manufacturerInformatioEditShow" type="primary" @click="clickManufacturerInformatioEditShow()">编辑</el-button>
                            <el-button v-else type="primary" @click="clickManufacturerInformatioSaveShow">保存</el-button> -->
                        </div>
                        <el-table border :data="tableData" style="width: 100%" :header-cell-class-name="tableHeaderClassName3">
                            <el-table-column
				show-overflow-tooltip prop="date" label="距离倍数(配送、在店维修(非计次))" min-width="140" align="center">
                                <el-table-column
				show-overflow-tooltip prop="name" label="序号" min-width="140" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="起始公里数(≥)" min-width="140" align="center">
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="结束公里数(≥)" min-width="140" align="center" >
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="倍数" min-width="140" align="center" >
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                                <el-table-column
				show-overflow-tooltip prop="name" label="考核时效(时)" min-width="140" align="center" >
                                    <template #default="scope">
                                        <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                        <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                    </template>
                                </el-table-column>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="name" label="生效日期" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                            <el-table-column
				show-overflow-tooltip prop="name" label="失效日期" min-width="180" align="center">
                                <template #default="scope">
                                    <div v-if="manufacturerInformatioEditShow">{{ scope.row.date }}</div>
                                    <el-input v-else v-model="scope.row.date" placeholder="请输入" />
                                </template>
                            </el-table-column>
                        </el-table>
                    </el-card>
                </el-tab-pane>
            </el-tabs>
        </div>
        
    </div>
</template>
<script lang="ts" setup name="资产管理">
import { ref } from 'vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { WarningFilled } from '@element-plus/icons-vue';
import type { TabsPaneContext } from 'element-plus'
const manufacturerInformatioEditShow = ref(true)
const modelPriceEditShow = ref(true)
const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: '6465489556548548',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: '646548955668',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: '64654895565468',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: '64654898545568',
  },
]
const activeName = ref('first')
const input = ref()
const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event)
}
const clickManufacturerInformatioEditShow = () => {
    manufacturerInformatioEditShow.value = false
}
const clickManufacturerInformatioSaveShow = () => {
    manufacturerInformatioEditShow.value = true
}
const clickModelPriceEditShow = () => {
    modelPriceEditShow.value = false
}
const clickModelPriceSaveShow = () => {
    modelPriceEditShow.value = true
}
const tableHeaderClassName = ({row, rowIndex, column }) => {
    if(['厂商编码', '厂商名称', '厂商简称', '税号', '开户银行', '银行账户', '单位地址', '电话', '状态', '更新时间'].indexOf(column.label) > -1 && rowIndex === 0) {
        return 'table-header-class-name1'
    } else if(['保证金'].indexOf(column.label) > -1 && rowIndex === 0) {
        return 'table-header-class-name2'
    } else if(['年度', '总额', '罚款' ,'余额'].indexOf(column.label) > -1 && rowIndex === 1) {
        return 'table-header-class-name3'
    }
    // return 'table-header-class-name1'
}
const tableHeaderClassName1 = ({row, rowIndex, column }) => {
    if(['厂商简称', '厂家型号', '规格型号', '单价(未税)', '生效日期', '失效日期'].indexOf(column.label) > -1 && rowIndex === 0) {
        return 'table-header-class-name1'
    }
}
const tableHeaderClassName2 = ({row, rowIndex, column }) => {
    if(['型号', '生效日期', '失效日期'].indexOf(column.label) > -1 && rowIndex === 0) {
        return 'table-header-class-name1'
    } else if(['配送'].indexOf(column.label) > -1 && rowIndex === 0) {
        return 'table-header-class-name2'
    } else if(['单台基准价', '距离倍数', '起送台数'].indexOf(column.label) > -1 && rowIndex === 1) {
        return 'table-header-class-name3'
    }  else if(['清洁包装'].indexOf(column.label) > -1 && rowIndex === 0) {
        return 'table-header-class-name4'
    } else if(['价格(台/次)', '考核时效(天)'].indexOf(column.label) > -1 && rowIndex === 1) {
        return 'table-header-class-name5'
    }  else if(['清洁包装(外观翻新)'].indexOf(column.label) > -1 && rowIndex === 0) {
        return 'table-header-class-name6'
    } else if(['价格(台/次)', '考核时效(天)'].indexOf(column.label) > -1 && rowIndex === 1) {
        return 'table-header-class-name7'
    }
}
const tableHeaderClassName3 = ({row, rowIndex, column }) => {
    if(['生效日期', '失效日期'].indexOf(column.label) > -1 && rowIndex === 0) {
        return 'table-header-class-name1'
    } else if(['距离倍数(配送、在店维修(非计次))'].indexOf(column.label) > -1 && rowIndex === 0) {
        return 'table-header-class-name2'
    } else if(['序号', '起始公里数(≥)', '结束公里数(≥)', '倍数', '考核时效(时)'].indexOf(column.label) > -1 && rowIndex === 1) {
        return 'table-header-class-name3'
    }
}
interface User {
    date: string
    name: string
    address: string
}

const tableRowClassName = ({row, rowIndex,} : { row: User, rowIndex: number }) => {
    console.log('row', row)
    console.log('rowIndex', rowIndex)
    if ((rowIndex + 1) % 2 === 0) {
        return 'success-row';
    }
    return '';
}

</script>
<style lang="scss" scoped>

:deep(.el-tabs__item) {
    font-size: 24px !important;
    margin-bottom: 10px !important;
    color: #999999 !important;
    font-weight: bold;
}
:deep(.el-tabs__item.is-active ) {
    color: #333333 !important;
}
:deep(.el-tabs__nav-wrap::after) {
    background-color: #f8f8f8 !important;
}
:deep(.el-card.is-always-shadow ) {
    box-shadow: none !important;
}
:deep(.el-card) {
    border: none !important;
}
.page-header {
    padding: 20px 20px 0 20px;
    font-size: 28px;
    font-weight: bold;
}
.tabs-box {
    padding: 10px 20px 0 20px;
    // font-size: 24px;
    font-weight: 400;
}
.box-card {
    .title {
        display: flex;
        justify-content: space-between;
        font-weight: 600;
        font-size: 24px;
        margin: 10px 0;
    }
    .tishi {
        display: flex;
        align-items: center;
        background: #EFEFEF;
        height: 54px;
        line-height: 54px;
        font-size: 16px;
        font-weight: 600;
        color: #333333;
        .icon-style {
            margin: 0 10px;
            color: #979797;
            //padding: 0 20px;
        }

    }
    
    .peisongtishi {
        margin-top: 10px;
        background: #EFEFEF;
        padding: 15px;
        font-size: 16px;
        font-weight: 600;
        color: #333333;
        .row1 {
            display: flex;
            align-items: center;
            .icon-style {
                display: inline-block;
                width: 30px;
                color: #979797;
            }
        }
        .row2 {
            padding-left: 30px;
        }
    }
    .dingdan-row {
        display: flex;
        align-items: center;
        margin: 10px 0;
        .input-width {
            width: 100px;
            margin: 0 10px;
        }
    }
}
</style>
<style>
.table-header-class-name1 {
    color: #333333;
    background: #EFEFEF !important;
}
.table-header-class-name2 {
    color: #333333;
    background: #FAE0E0 !important;
}
.table-header-class-name3 {
    color: #333333;
    background: #FFF7F7 !important;
}
.table-header-class-name4 {
    color: #333333;
    background: #E0FAEB !important;
}
.table-header-class-name5 {
    color: #333333;
    background: #F7FFF7 !important;
}
.table-header-class-name6 {
    color: #333333;
    background: #E0F8FA !important;
}
.table-header-class-name7 {
    color: #333333;
    background: #F7FFFE !important;
}
.success-row {
    background: #FFF7F7 !important;
}
</style>