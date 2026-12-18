<template>
	<div class="pd">
        <div class="hader-top">
            <div class="title">E站信息-编辑</div>
            <el-button type="primary" v-if="baseInfo.state == '0'"  @click="clickCooperation('取消合作')">取消合作</el-button>
            <el-button type="primary" v-if="baseInfo.state == '1'"  @click="clickCooperation('恢复合作')">恢复合作</el-button>
        </div>
        <div class="card">
            <div class="card-title">1、维护E站基础信息</div>
            <div class="top-content">
				<el-form :inline="true" :model="baseInfo" :rules="rules" class="demo-form-inline" label-width="100px">
                    <el-row>
                        <el-col :span="6">
                            <el-form-item label="战区">
                                <el-select
                                    v-model="baseInfo.regionId"
                                    placeholder="请选择"
                                    clearable
                                    disabled
                                    class="select-width-ez"
                                >
                                    <el-option
                                        v-for="item in regionOptions"
                                        :key="item.id"
                                        :label="item.deptName"
                                        :value="item.id"
                                    />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="E站编号">
                                 <el-input v-model="baseInfo.warehouseCode" disabled placeholder="请输入" maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="E站名称" >
                                 <el-input v-model="baseInfo.name"  placeholder="请输入" maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="E站类型" >
                                <el-select
                                    v-model="baseInfo.type"
                                    placeholder="请选择"
                                    clearable
                                    disabled
                                    class="select-width-ez"
                                    
                                    @change="changeType"
                                >
                                    <el-option
                                        v-for="item in typeOptions"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                    />
                                </el-select>
                            </el-form-item>
                        </el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6">
                            <el-form-item label="E站归属">
                                <el-select
                                    v-model="baseInfo.belongTo"
                                    placeholder="请选择"
                                    clearable
                                    disabled
                                    class="select-width-ez"
                                >
                                    <el-option
                                        v-for="item in belongToOptions"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                    />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="E站地址" >
                                 <el-input v-model="baseInfo.address" placeholder="请输入" clearable  class="input-dizhi">
                                     <template #append>
                                        <el-button :icon="Search" @click="searchMap"/>
                                    </template>
                                 </el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="经度">
                                <el-input v-model="baseInfo.lon" disabled placeholder="请输入" maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6">
                            <el-form-item label="纬度">
                                <el-input v-model="baseInfo.lat" disabled placeholder="请输入" maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="省市区县">
                                <el-input v-model="pCD"  clearable disabled class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="服务商电话">
                                <el-input v-model="baseInfo.mobile" placeholder="请输入" maxlength="11" clearable  class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="服务商名称">
                                <el-input v-model="baseInfo.wmName" placeholder="请输入" maxlength="50" clearable  class="select-width-ez"/>
                            </el-form-item>     
                        </el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6">
                            <el-form-item label="库位数">
                                 <el-input-number
                                    v-model="baseInfo.warehouseNum"
                                    :min="0"
                                    :step="1"
                                    step-strictly
                                    controls-position="right"
                                    class="select-width-ez"
                                />
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="锁定库位数">
                                 <el-input v-model="baseInfo.lockNum" disabled placeholder="请输入" maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="已使用库位数">
                                 <el-input v-model="baseInfo.useNum" disabled placeholder="请输入" maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="状态">
                                 <el-input v-model="baseInfo.stateName" disabled placeholder="请输入" maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6">
                            <el-form-item label="创建人">
                                <el-input v-model="baseInfo.createByName" disabled placeholder="请输入" maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="创建时间">
                                 <el-input v-model="baseInfo.createAt" disabled placeholder="请输入" maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="更新人">
                                 <el-input v-model="baseInfo.updateByName" disabled  maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="更新时间">
                                 <el-input v-model="baseInfo.updateAt" disabled  maxlength="50" clearable class="select-width-ez"/>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
			</div>
        </div>
        <div class="card">
            <div class="card-title">2、维护营业部及覆盖城市</div>
            <div class="top-content">
                <div v-for="(item,index) of departments" :key="index" class="card-box">
                    <el-row class="mb-2">
                        <el-col :span="20" class="col-row">
                            <el-select
                                v-if="!item.id"
                                v-model="item.departmentId"
                                placeholder="选择营业部"
                                filterable
                                clearable
                                class="select-width-ez mb-2 mr-2"
                            >      
                                <el-option
                                    v-for="item in departmentOptions"
                                    :key="item.id"
                                    :label="item.deptName"
                                    :value="item.id"
                                />
                            </el-select>
                            <span class="test">{{ item.departmentName }}</span> <span class="test">{{ item.virtuallyCode }}</span>
                            <span class="youxiao" v-if="item.state == 0">有效</span>
                            <span class="wuxiao" v-if="item.state == 1">无效</span>
                            <el-button type="primary" v-if="!item.id"  @click="clickDelectDepartmentsRow(index)">删除</el-button>
                        </el-col>  
                        <el-col :span="4" class="right-box">
                            <el-button v-if="item.state === 1" type="primary"  @click="item.state = 0 ">启用</el-button>
                            <el-button v-if="item.state === 0" type="primary" @click="item.state = 1 " >禁用</el-button>
                        </el-col>
                    </el-row>
                        
                    <el-table
                        border
                        :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '14px' }"
                        :row-style="{ backgroundColor: '#F3F3E5' }"
                        :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '14px', fontWeight: 'bold', color: '#333333' }"
                        :data="item.coverages"
                        style="width: 100%"
                        max-height="70vh"
                    >
                        <el-table-column show-overflow-tooltip label="省" min-width="100" align="center">
                            <template #default="{ row, $index  }">
                               
                                <el-select v-model="row.provinceCode" :disabled="getdisabled(row)" :loading="loading" filterable clearable placeholder="请选择"  :size="'default'" @change="(visible) => changeProvinceCode(visible, row, $index)" @visible-change="(visible) => visibleChangeProvinceCode(visible, row)">
                                    <el-option
                                    v-for="item in row.provinceOptions"
                                    :key="item.code"
                                    :label="item.name"
                                    :value="item.code"
                                    />
                                </el-select>
                            </template>
                        </el-table-column>
                        <el-table-column show-overflow-tooltip label="市" min-width="100" align="center">
                            <template #default="{ row, $index  }">
                                <el-select v-model="row.cityCode" :disabled="getdisabled(row)" :loading="loading" filterable clearable placeholder="请选择"  :size="'default'" @change="(visible) => changeCityCode(visible, row, $index)" @visible-change="(visible) => visibleChangeCityCode(visible, row)">
                                    <el-option
                                    v-for="item in row.cityOptions"
                                    :key="item.code"
                                    :label="item.name"
                                    :value="item.code"
                                    />
                                </el-select>
                            </template>
                        </el-table-column>
                        <el-table-column show-overflow-tooltip label="区县" min-width="100" align="center">
                            <template #default="{ row, $index  }">
                                <el-select v-model="row.areaCode" :disabled="getdisabled(row)" :loading="loading" filterable clearable placeholder="请选择"  :size="'default'" @change="(visible) => changeAreaCode(visible, row, $index)" @visible-change="(visible) => visibleChangeAreaCode(visible, row)">
                                    <el-option
                                    v-for="item in row.areaOptions"
                                    :key="item.code"
                                    :label="item.name"
                                    :value="item.code"
                                    />
                                </el-select>
                            </template>
                        </el-table-column>
                        <el-table-column show-overflow-tooltip  label="距离系数" min-width="120" align="center">
                            <template #default="scope">
                                <el-input-number
                                    v-model="scope.row.coefficient"
                                    :disabled="getdisabled(scope.row)"
                                    :min="0.1"
                                    :step="0.1"
                                    :precision="1"
                                    step-strictly
                                    controls-position="right"
                                    :size="'default'"
                                />
                            </template>
                        </el-table-column>
                        <el-table-column show-overflow-tooltip label="服务时效(天)" min-width="120" align="center">
                            <template #default="scope">
                                <el-input-number
                                    v-model="scope.row.serviceTime"
                                    :disabled="getdisabled(scope.row)"
                                    :min="1"
                                    :step="1"
                                    step-strictly
                                    controls-position="right"
                                    :size="'default'"
                                />
                            </template>
                        </el-table-column>
                        <el-table-column show-overflow-tooltip  label="生效日期" min-width="160" align="center">
                            <template #default="scope">
                                <el-date-picker
                                    v-model="scope.row.start"
                                    :disabled="getdisabled(scope.row)"
                                    type="date"
                                    placeholder="请选择"
                                    :size="'default'"
                                    value-format="YYYY-MM-DD"
                                    :disabled-date="(date) => disabledStartDate(date)"
                                    @change="() => handleStartChange(scope.row)"
                                />
                            </template>
                        </el-table-column>
                        <el-table-column show-overflow-tooltip  label="失效日期" min-width="160" align="center">
                            <template #default="scope">
                                <el-date-picker
                                    :key="'end' + new Date()"
                                    v-model="scope.row.end"
                                    :disabled="getdisabledEnd(scope.row)"
                                    type="date"
                                    placeholder="请选择"
                                    :size="'default'"
                                    value-format="YYYY-MM-DD"
                                    :disabled-date="(date) => disabledEndDate(date, scope.row.start)"
                                />
                            </template>
                        </el-table-column>
                        <el-table-column show-overflow-tooltip label="操作" min-width="80" fixed="right" align="center" >
                            <template #default="{ row, $index  }">
                                <el-button v-if="row.state == '待生效' || !row.id" type="primary" link @click="clickDelectCoveragesRow(item.coverages,$index)">删除</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                    <el-button class="mt-2" type="primary" size="default" link @click="clickCoveragesRow(item.coverages)">+ 添加覆盖城市</el-button>
                </div> 
                <el-button type="primary" size="default" @click="clickDepartments()">添加营业部</el-button>
			</div>
        </div>
		<div class="card" v-if="baseInfo.type == 'E站A'">
            <div class="card-title">3、维护仓储费用</div>
            <div class="top-content">
                <el-table
                    border
                    :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '14px' }"
                    :row-style="{ backgroundColor: '#F3F3E5' }"
                    :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '14px', fontWeight: 'bold', color: '#333333' }"
                    :data="storageFees"
                    style="width: 100%"
                    max-height="70vh"
                >
                    <el-table-column show-overflow-tooltip prop="taxIncludedPrice" label="含税价格(元)" min-width="100" align="center">
                        <template #default="scope">
                            <el-divider v-if="scope.row.taxIncludedPrice == undefined" style="width: 20%; margin-left: 40%" />

                            <span>{{ scope.row.taxIncludedPrice }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="taxExcludedPrice" label="未税价格(元)" min-width="100" align="center">
                        <template #default="scope">
                            <el-input-number
                                v-model="scope.row.taxExcludedPrice"
                                :disabled="getdisabled(scope.row)"
                                :min="0"
                                :step="0.01"
                                :precision="2"
                                step-strictly
                                controls-position="right"
                                :size="'default'"
                                @change="(data) => changeTaxExcludedPrice(data, scope.row)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="taxRate" label="税率(%)" min-width="100" align="center">
                        <template #default="scope">
                            <el-input-number
                                v-model="scope.row.taxRate"
                                :disabled="getdisabled(scope.row)"
                                :min="0"
                                :max="100"
                                :step="1"
                                step-strictly
                                controls-position="right"
                                :size="'default'"
                                @change="(data) => changeRaxRate(data, scope.row)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="state" label="生效日期" min-width="180" align="center">
                        <template #default="scope">
                            <el-date-picker
                                v-model="scope.row.start"
                                :disabled="getdisabled(scope.row)"
                                type="date"
                                placeholder="请选择"
                                :size="'default'"
                                value-format="YYYY-MM-DD"
                                :disabled-date="(date) => disabledStartDate(date)"
                                @change="() => handleStartChange(scope.row)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="state" label="失效日期" min-width="180" align="center">
                        <template #default="scope">
                            <el-date-picker
                                :key="'end' + new Date()"
                                 :disabled="getdisabledEnd(scope.row)"
                                v-model="scope.row.end"
                                type="date"
                                placeholder="请选择"
                                :size="'default'"
                                value-format="YYYY-MM-DD"
                                :disabled-date="(date) => disabledEndDate(date, scope.row.start)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip label="操作" min-width="80" fixed="right" align="center" >
                        <template #default="{ row, $index  }">
                            <el-button  v-if="row.state == '待生效' || !row.id" type="primary" link @click="clickDelectStorageFeesRow($index)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-button class="mt-2" type="primary" size="default" link @click="clickStorageFeesRow()">+ 添加新行</el-button>
			</div>
        </div>
        <!-- <div class="card">
            <div class="card-title">4、移机费用</div>
            <div class="top-content">

			</div>
        </div> -->
        <div class="card" v-if="baseInfo.type == 'E站A'">
            <div class="card-title">4、清洁包装费用</div>
            <div class="top-content">
                <el-table
                    border
                    :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '14px' }"
                    :row-style="{ backgroundColor: '#F3F3E5' }"
                    :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '14px', fontWeight: 'bold', color: '#333333' }"
                    :data="cleanPackingFees"
                    style="width: 100%"
                    max-height="70vh"
                >
                    <el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="100" align="center">
                        <template #default="scope">
                            <el-select
                                v-if="!scope.row.id"
                                v-model="scope.row.specification"
                                placeholder="选择规格型号"
                                clearable
                            >      
                                <el-option
                                    v-for="item in specificationOptions"
                                    :key="item"
                                    :label="item"
                                    :value="item"
                                />
                            </el-select>
                            <span v-else>{{ scope.row.specification }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="taxIncludedPrice" label="含税价格(元)" min-width="100" align="center">
                        <template #default="scope">
                            <el-divider v-if="scope.row.taxIncludedPrice == undefined" style="width: 20%; margin-left: 40%" />

                            <span>{{ scope.row.taxIncludedPrice }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="taxExcludedPrice" label="未税价格(元)" min-width="100" align="center">
                        <template #default="scope">
                            <el-input-number
                                v-model="scope.row.taxExcludedPrice"
                                :disabled="getdisabled(scope.row)"
                                :min="0"
                                :step="0.01"
                                :precision="2"
                                step-strictly
                                controls-position="right"
                                :size="'default'"
                                @change="(data) => changeTaxExcludedPrice(data, scope.row)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="taxRate" label="税率(%)" min-width="100" align="center">
                        <template #default="scope">
                            <el-input-number
                                v-model="scope.row.taxRate"
                                :disabled="getdisabled(scope.row)"
                                :min="0"
                                :max="100"
                                :step="1"
                                step-strictly
                                controls-position="right"
                                :size="'default'"
                                @change="(data) => changeRaxRate(data, scope.row)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="state" label="生效日期" min-width="180" align="center">
                        <template #default="scope">
                            <el-date-picker
                                v-model="scope.row.start"
                                :disabled="getdisabled(scope.row)"
                                type="date"
                                placeholder="请选择"
                                :size="'default'"
                                value-format="YYYY-MM-DD"
                                :disabled-date="(date) => disabledStartDate(date)"
                                @change="() => handleStartChange(scope.row)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="state" label="失效日期" min-width="180" align="center">
                        <template #default="scope">
                            <el-date-picker
                                :key="'end' + new Date()"
                                v-model="scope.row.end"
                                :disabled="getdisabledEnd(scope.row)"
                                type="date"
                                placeholder="请选择"
                                :size="'default'"
                                value-format="YYYY-MM-DD"
                                :disabled-date="(date) => disabledEndDate(date, scope.row.start)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip label="操作" min-width="80" fixed="right" align="center" >
                        <template #default="{ row, $index  }">
                            <el-button  v-if="row.state == '待生效' || !row.id" type="primary" link @click="clickDelectCleanPackingFeesRow($index)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-button class="mt-2" type="primary" size="default" link @click="clickCleanPackingFeesRow()">+ 添加新行</el-button>
			</div>
        </div>
        <div class="card" v-if="baseInfo.type == 'E站A'">
            <div class="card-title">5、计次维修费用</div>
            <div class="top-content">
                <el-table
                    border
                    :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '14px' }"
                    :row-style="{ backgroundColor: '#F3F3E5' }"
                    :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '14px', fontWeight: 'bold', color: '#333333' }"
                    :data="renovateFees"
                    style="width: 100%"
                    max-height="70vh"
                >
                    <el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="100" align="center">
                        <template #default="scope">
                            <el-select
                                v-if="!scope.row.id"
                                v-model="scope.row.specification"
                                placeholder="选择规格型号"
                                clearable
                            >      
                                <el-option
                                    v-for="item in specificationOptions"
                                    :key="item"
                                    :label="item"
                                    :value="item"
                                />
                            </el-select>
                            <span v-else>{{ scope.row.specification }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="taxIncludedPrice" label="含税价格(元)" min-width="100" align="center">
                        <template #default="scope">
                            <el-divider v-if="scope.row.taxIncludedPrice == undefined" style="width: 20%; margin-left: 40%" />

                            <span>{{ scope.row.taxIncludedPrice }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="taxExcludedPrice" label="未税价格(元)" min-width="100" align="center">
                        <template #default="scope">
                            <el-input-number
                                v-model="scope.row.taxExcludedPrice"
                                :disabled="getdisabled(scope.row)"
                                :min="0"
                                :step="0.01"
                                :precision="2"
                                step-strictly
                                controls-position="right"
                                :size="'default'"
                                @change="(data) => changeTaxExcludedPrice(data, scope.row)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="taxRate" label="税率(%)" min-width="100" align="center">
                        <template #default="scope">
                            <el-input-number
                                v-model="scope.row.taxRate"
                                :disabled="getdisabled(scope.row)"
                                :min="0"
                                :max="100"
                                :step="1"
                                step-strictly
                                controls-position="right"
                                :size="'default'"
                                @change="(data) => changeRaxRate(data, scope.row)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="state" label="生效日期" min-width="180" align="center">
                        <template #default="scope">
                            <el-date-picker
                                v-model="scope.row.start"
                                :disabled="getdisabled(scope.row)"
                                type="date"
                                placeholder="请选择"
                                :size="'default'"
                                value-format="YYYY-MM-DD"
                                :disabled-date="(date) => disabledStartDate(date)"
                                @change="() => handleStartChange(scope.row)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip prop="state" label="失效日期" min-width="180" align="center">
                        <template #default="scope">
                            <el-date-picker
                                :key="'end' + new Date()"
                                :disabled="getdisabledEnd(scope.row)"
                                v-model="scope.row.end"
                                type="date"
                                placeholder="请选择"
                                :size="'default'"
                                value-format="YYYY-MM-DD"
                                :disabled-date="(date) => disabledEndDate(date, scope.row.start)"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column show-overflow-tooltip label="操作" min-width="80" fixed="right" align="center" >
                        <template #default="{ row, $index  }">
                            <el-button  v-if="row.state == '待生效' || !row.id" type="primary" link @click="clickDelectRenovateFeesRow($index)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-button class="mt-2" type="primary" size="default" link @click="clickRenovateFeesRow()">+ 添加新行</el-button>
			</div>
        </div>
        <div class="footer-box">
            <el-button type="info" @click="clickClousButton()">取消</el-button>
            <el-button type="primary" @click="clicklSubmitButton()">提交</el-button>
        </div>
        <el-dialog v-model="addressShow" title="选择地址" width="35%" append-to-body destroy-on-close>
            <div id="container" class="map" style="height: 280px; border-radius: 5px"></div>
            <el-radio-group v-model="radio">
                <el-radio v-for="(item, index) in resultAddress" :value="item.id" :key="item.id">
                    {{ index + 1 + ' ' + item.pname + item.cityname + item.adname + item.address }}
                </el-radio>
            </el-radio-group>
            <div class="btn-row">
                <el-button @click="addressShow = false">取消</el-button>
                <el-button type="primary" style="margin-left: 40px" @click="selectAddress">确定</el-button>
            </div>
        </el-dialog>
	</div>
</template>

<script setup lang="ts" >
import { 
    getCurrentUserRegion , 
    getAllDepartmentsByRegion, 
    getLinkedProvinceCityArea,
    amsConfigSpecification
} from '/@/api/common';
import {
	fetchEshopInfoApi
} from '/@/api/cgsq';
import {
    createInfo,
    manageEditInfoEcho,
    editInfo,
    manageRecoverCooperation,
    manageDelete
} from '/@/api/WareHouse';
const router = useRouter();
import { Search } from '@element-plus/icons-vue'
import { Local } from '../../utils/storage';
import { ElMessage } from 'element-plus';

import AMapLoader from '@amap/amap-jsapi-loader';
window._AMapSecurityConfig = {
	securityJsCode: 'e3bf10a01ba9d202367c014ecb28729e', // 安全密钥
};
const userInfo = Local.get('userInfo');
const addressShow = ref(false)
const radio = ref(null);
const resultAddress = ref<any>([]);
const MapInstance = ref<any>(null);
const lonLat = ref();
const pCD = ref();
const baseInfo = ref<any>({ // 清洁包装费用
  address: '', // E站地址
  belongTo: '', // 	E站归属
  province: '', // 省
  city: '', // 市
  district: '', // 区
  id: '', // E站id
  lat: '', // 纬度
  lon: '', // 经度
  lonOrLat: '',// 经纬度
  mobile: '', // 服务商电话
  name: '', // E站名称
  regionId: '', // 战区id
  type: '', // 	E站类型
  warehouseCode: 0, // E站编号
  warehouseNum: null, // 	库位数
  wmName: '', // 	服务商名称
})
const cleanPackingFees = ref<any>([]) // // 清洁包装费用
const departments = ref<any>([
    {
        departmentId: '', // 营业部id
        departmentName: '', // 营业部名称
        virtuallyCode: '',
        stateStr: '',
        state: '',
        id: '',
        coverages: [
            {
                area: '', // 	区县名称
                areaCode: '', // 区县编号
                city: '', //  	市名称
                cityCode: '', // 市编号
                province: '', //  	省名称
                provinceCode: '', // 省编号
                serviceTime: 2, // 	服务时效
                start: null, // 生效日期
                state: '',  // 状态
                coefficient: 1, // 距离系数
                end: null, // 失效日期
                id: null,// 	覆盖城市id
            }
        ] // 覆盖城市

    }
]) // // 营业部及覆盖城市
const renovateFees = ref<any>([]) // // 计次翻新费用
const departmentsRowIndex = ref(0) // 索引
const storageFees = ref<any>([
    {
        taxRate: '',
        taxIncludedPrice: null,
        taxExcludedPrice: '',
        start: null,
        end: null,
        id: null
    }
]) // // 仓储费用
const regionOptions = ref<any>([])
const departmentOptions = ref<any>([]) // 营业部
const provinceOptions = ref<any>([]) // 省
const cityOptions = ref<any>([]) // 市
const areaOptions = ref<any>([]) // 县、区
const typeOptions =  ref<any>([]) // E站类型
const belongToOptions = ref<any>([]) // E站归属
const belongToOptionsY = ref<any>([]) // 原始E站归属
const specificationOptions = ref<any>([]) // 计次维修费用
const loading = ref(false)
const options = ref<any>([])
const rules = reactive({
    regionId: [
        { required: true, message: '请选择战区', trigger: 'change' }
    ],
    name: [
        { required: true, message: '请输入E站名称', trigger: 'blur' }
    ],
    type: [
        { required: true, message: '请选择E站类型', trigger: 'change' }
    ],
    belongTo: [
        { required: true, message: '请选择E站归属', trigger: 'change' }
    ],
    address: [
        { required: true, message: '请选择E站地址', trigger: 'change' }
    ],
    lonOrLat: [
        { required: true, message: 'E站经纬度不能为空', trigger: 'change' }
    ],
    provinceCityDistrictName: [
        { required: true, message: '省市区县不能为空', trigger: 'change' }
    ],
    warehouseNum: [
        { required: true, message: '请输入库位数', trigger: 'change' }
    ],
    mobile: [
        { required: true, message: '请输入服务商电话', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'input' }

    ],
    wmName: [
        { required: true, message: '请输入服务商名称', trigger: 'change' }
    ]
})
const searchMap = () => {
	addressShow.value = true;
	nextTick(() => {
		loadMap();
	});
};
const loadMap = () => {
    // 9e15a1874b0a406a4f25efaf95d812ab
	AMapLoader.load({
		key: '7bd139a7104ba521daec31c25dde9bbb', //key值
		version: '1.4.15',
		plugins: ['AMap.PlaceSearch'],
	})
		.then((AMap) => {
			const mapInstance = new AMap.Map('container', {
				viewMode: '2D',
				zoom: 11,
				center: [113.984358, 35.288668],
				layers: [new AMap.TileLayer.Satellite(), new AMap.TileLayer.RoadNet()],
			});
			mapInstance.on('click', (e: any) => {
				const lng = e.lnglat.getLng();
				const lat = e.lnglat.getLat();
				console.log(lng, lat);
			});
			MapInstance.value = mapInstance;
			nextTick(() => {
				const placeSearch = new AMap.PlaceSearch({
					city: '',
					map: MapInstance.value,
				});
				console.log(baseInfo.value.address);
				placeSearch.search(baseInfo.value.address, (status: any, result: any) => {
					console.log('ass', result);
					if (status === 'complete' && result.info === 'OK') {
						const pois = result.poiList.pois;
						resultAddress.value = pois;
						if (pois.length > 0) {
							const { location } = pois[0];
							MapInstance.value.setCenter(location);
						}
					} else {
						ElMessage.error('搜索失败或无结果');
					}
				});
			});
		})
		.catch((e) => {
			console.log(e);
		});
};
const selectAddress = () => {
	let info: any = {};
	resultAddress.value.forEach((item: any) => {
		if (item.id == radio.value) {
			info = item;
		}
	});
	// baseInfo.value = Object.assign(baseInfo.value, {
	// 	address: info.pname + info.cityname + info.adname + info.address,
	// 	countyCode: info.adcode + '000000',
	// 	lat: info.location.lat,
	// 	lon: info.location.lng,
	// });
    baseInfo.value.address = info.pname + info.cityname + info.adname + info.address
    baseInfo.value.province = info.pname
    baseInfo.value.city = info.cityname
    baseInfo.value.district = info.adname
    baseInfo.value.lon = info.location.lng
    baseInfo.value.lat = info.location.lat
	lonLat.value = info.location.lat + ',' + info.location.lng;
	pCD.value = info.pname + info.cityname + info.adname;
	addressShow.value = false;
	nextTick(() => {
		radio.value = null;
		resultAddress.value = [];
	});
};
const detailData = ref<any>({});

const route = useRoute();
// 获取今日凌晨时间
const getTodayZero = () => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return today.getTime()
}
const todayTime = getTodayZero()
// ========== 生效日期禁用规则：禁止历史日期 ==========
const disabledStartDate = (date: any) => {
  
  return date.getTime() < todayTime
}
// ========== 失效日期禁用规则：不能小于生效日期 ==========
const disabledEndDate = (date:any, startStr: any) => {
    // 先拦截历史日期
    if (date.getTime() < todayTime) return true
    // 没有生效日期，全部未来可选
    if (!startStr) return false

    // ✅关键：把生效日期也置为当天0点，消除时分秒干扰
    const startDate = new Date(startStr)
    startDate.setHours(0,0,0,0)
    const startTime = startDate.getTime()

    // 失效日期 严格小于生效日期就禁用，【等于可以选】
    return date.getTime() < startTime
}
// 生效日期
const handleStartChange = (row:any) => {
    if (!row.end) return
    if (new Date(row.end) < new Date(row.start)) {
        row.end = ''
    } else {
    }
}
const handleEndChange = (row:any) => {
    if (!row.end) return
    if (new Date(row.end) < new Date(row.start)) {

        row.end = ''
        ElMessage.error('不能小于生效日期');
    } else {
    }
}
//==================== 维护营业部及覆盖城市 =====================
// 添加覆盖城市
const clickCoveragesRow = (val:any) => {
    val.push(
        {
            area: '', // 	区县名称
            areaCode: '', // 区县编号
            city: '', //  	市名称
            cityCode: '', // 市编号
            province: '', //  	省名称
            provinceCode: '', // 省编号
            serviceTime: 2, // 	服务时效
            start: '', // 生效日期
            state: '',  // 状态
            coefficient: 1, // 距离系数
            end: '', // 失效日期
            id: '',// 	覆盖城市id
        }
    )
}
// 添加营业部
const clickDepartments = () => {
    departments.value.push({
        departmentId: '', // 营业部id
        departmentName: '', // 营业部名称
        virtuallyCode: '',
        stateStr: '',
        state: '',
        id: '',
        coverages: [
            {
                area: '', // 	区县名称
                areaCode: '', // 区县编号
                city: '', //  	市名称
                cityCode: '', // 市编号
                province: '', //  	省名称
                provinceCode: '', // 省编号
                serviceTime: 2, // 	服务时效
                start: null, // 生效日期
                state: '',  // 状态
                coefficient: 1, // 距离系数
                end: null, // 失效日期
                id: null,// 	覆盖城市id
            }
        ] // 覆盖城市
    })
}
// 获取E站信息详情
const getmanageEditInfoEcho = () => {
	const params = {
		warehouseId: route.query.id
	}
	manageEditInfoEcho(params).then(res => {
        console.log('eeeeeeeeee', res.data)
        baseInfo.value = res.data.baseInfo
        baseInfo.value.stateName = res.data.baseInfo.state == 0 ? '有效' : res.data.baseInfo.state == 1 ? '无效' : '', // 	状态
        departments.value = res.data.departments.map(item => {
            item.coverages.forEach((itemp:any) => {
                itemp.provinceOptions = [{code: itemp.provinceCode,name : itemp.province}]
                itemp.cityOptions = [{code: itemp.cityCode,name : itemp.city}]
                itemp.areaOptions = [{code: itemp.areaCode,name : itemp.area}]
            })
            return item
        })
        storageFees.value = res.data.storageFees
        cleanPackingFees.value = res.data.cleanPackingFees
        renovateFees.value = res.data.renovateFees
        lonLat.value = res.data.baseInfo.lat + ',' + res.data.baseInfo.lon;
	    pCD.value =  res.data.baseInfo.province + ',' + res.data.baseInfo.city + ',' +  res.data.baseInfo.district;
        // baseInfo.value = {
        //     address: res.data.warehouseVo.address, // E站地址
        //     belongTo: res.data.warehouseVo.belongTo, // 	E站归属
        //     province: res.data.warehouseVo.province, // 省
        //     city: res.data.warehouseVo.city, // 市
        //     district: res.data.warehouseVo.county, // 区
        //     id: res.data.warehouseVo.id, // E站id
        //     lat: res.data.warehouseVo.lat, // 纬度
        //     lon: res.data.warehouseVo.lon, // 经度
        //     lonOrLat: res.data.warehouseVo.lat + ',' + res.data.warehouseVo.lon,// 经纬度
        //     mobile: res.data.warehouseVo.mobile, // 服务商电话
        //     name: res.data.warehouseVo.name, // E站名称
        //     regionId:  Number(res.data.warehouseVo.regionId), // 战区id
        //     type: res.data.warehouseVo.type, // 	E站类型
        //     warehouseCode: res.data.warehouseVo.warehouseCode, // E站编号
        //     warehouseNum: res.data.warehouseVo.warehouseNum, // 	库位数
        //     wmName: res.data.warehouseVo.wmName, // 	服务商名称
        //     lockNum: res.data.warehouseVo.lockNum, // 	锁定库位置
        //     useNum: res.data.warehouseVo.useNum, // 	使用库位置
        //     state: res.data.warehouseVo.state, // 	状态
        //     stateName: res.data.warehouseVo.state == 0 ? '有效' : res.data.warehouseVo.state == 1 ? '无效' : '', // 	状态
        //     createByName: res.data.warehouseVo.createByName, // 	创建人
        //     createAt: res.data.warehouseVo.createAt, // 	创建时间
        //     updateByName: res.data.warehouseVo.updateByName, // 	更新人
        //     updateAt: res.data.warehouseVo.updateAt, // 	创建时间
        // }
        // departments.value = []
        // const coverageMap:any = {};
        // res.data.distancePos.forEach((item:any) => {
        // const code = item.virtuallyCode;
        // if (!coverageMap[code]) {
        //     coverageMap[code] = [];
        // }
        //     coverageMap[code].push(item);
        // });
        // departments.value = res.data.virtuallyVos.map((item:any) => {
        //    return {
        //         departmentId: item.deptId,
        //         departmentName: item.deptName,
        //         virtuallyCode: item.virtuallyCode,
        //         stateStr: item.stateStr,
        //         state: item.state,
        //         id: item.id,
        //         coverages: coverageMap[item.virtuallyCode] || [] // 若无匹配则空数组
        //    }
        // })

        getAllDepartmentsByRegions()
        // departments.value = 
	})
}
// 删除行
const clickDelectCoveragesRow = (row:any, index:any) => {
    row = row.splice(index, 1)

}
// 维护仓储费用 删除行
const clickDelectStorageFeesRow = (index:any) => {
   storageFees.value.splice(index, 1)
}
// 清洁包装费用 删除行
const clickDelectCleanPackingFeesRow = (index:any) => {
    cleanPackingFees.value.splice(index, 1)
}
// 维护营业部及覆盖城市 删除
const clickDelectDepartmentsRow = (index:any) => {
    if(index == 0 && departments.value.length == 1) {
        departments.value = [
            {
                departmentId: '', // 营业部id
                departmentName: '', // 营业部名称
                coverages: [
                    {
                        area: '', // 	区县名称
                        areaCode: '', // 区县编号
                        city: '', //  	市名称
                        cityCode: '', // 市编号
                        province: '', //  	省名称
                        provinceCode: '', // 省编号
                        serviceTime: 2, // 	服务时效
                        start: null, // 生效日期
                        state: '',  // 状态
                        coefficient: 1, // 距离系数
                        end: null, // 失效日期
                        id: null,// 	覆盖城市id
                    }
                ] // 覆盖城市
            }
        ]
    } else  {
        departments.value.splice(index, 1)
    }
}
// 计次维修费用
const clickDelectRenovateFeesRow = (index:any) => {
    renovateFees.value.splice(index, 1)
}
// 有效战区
const getCurrentUserRegions = () => {
    getCurrentUserRegion({state: 1}).then(res => {
        regionOptions.value = res.data
        console.log('xxxxxxxxxxxxxxxx', res)
    })
}
// 有效营业部
const getAllDepartmentsByRegions = () => {
    getAllDepartmentsByRegion({state: 1, regionId: baseInfo.value.regionId}).then(res => {
        departmentOptions.value = res.data
    })
}
// 获取省市区
const getLinkedProvinceCityAreas = (province:any, city:any, district:any, row:any) => {
    console.log('wwwwwwwwwww', row)
    loading.value = true
    const params = {
        province: province,
        city: city,
        district: district
    }
    getLinkedProvinceCityArea(params).then(res => {
        loading.value = false
        row.provinceOptions = res.data.provinceList
        row.cityOptions = res.data.cityList
        row.areaOptions = res.data.districtList
        if(province && !city && !district) {

            console.log('1111111111')
        }
        if( city ) {
            row.province = res.data.province.name
            row.provinceCode = res.data.province.code
            row.city = res.data.city.name
            row.cityCode = res.data.city.code
            console.log('2222222222')
        }
        if(district) {
            console.log('3333333333', res.data)
            row.province = res.data.province.name
            row.provinceCode = res.data.province.code
            row.city = res.data.city.name
            row.cityCode = res.data.city.code
            row.area = res.data.district.name
            row.areaCode = res.data.district.code
        }
    })
}
// 省
const changeProvinceCode = (e:any, row:any, index:any) => {
    console.log('eeeeeeeee', e)
    console.log('rrrrrrrrr', row)
    departmentsRowIndex.value = index
    row.province = e ? row.provinceOptions.filter((res:any) => res.code == e)[0].name : ''
    getLinkedProvinceCityAreas(row.province, '', '', row)
}
const visibleChangeProvinceCode = (e:any, row:any) => {
    if(e) {
        getLinkedProvinceCityAreas(row.province, '', '', row)
    }

}
// 市
const changeCityCode = (e:any, row:any, index:any) => {
     departmentsRowIndex.value = index
    row.city = e ? row.cityOptions.filter((res:any) => res.code == e)[0].name : ''
    getLinkedProvinceCityAreas(row.province, row.city, '', row)
}
const visibleChangeCityCode = (e:any, row:any) => {
    if(e) {
        getLinkedProvinceCityAreas(row.province, row.city, '', row)
    }
}
// 县区
const changeAreaCode = (e:any, row:any, index:any) => {
    departmentsRowIndex.value = index
    row.area = e ? row.areaOptions.filter((res:any) => res.code == e)[0].name : ''
    getLinkedProvinceCityAreas(row.province, row.city, row.area, row)
}
const visibleChangeAreaCode = (e:any, row:any) => {
    if(e) {
        getLinkedProvinceCityAreas(row.province, row.city, row.area, row)
    }
}

const fetchEshopInfo = async () => {
	const { data } = await fetchEshopInfoApi();
	const outputObject: any = {};
	for (const key in data) {
		if (data.hasOwnProperty(key)) {
			outputObject[key] = data[key].map((item: any) => ({ label: item, value: item }));
		}
	}
    typeOptions.value = outputObject.types
    belongToOptionsY.value = outputObject.belongTos
};
const changeType = (e:any) => {
    console.log('e', e)
    if(e == 'E站B') {
        belongToOptions.value = [
            { label: '经销商', value: '经销商' }
        ]
    } else if(e == 'E站A') {
        belongToOptions.value =  belongToOptionsY.value.filter((item:any) => item.label !== '经销商')
    }
}
// 含税价格
const changeTaxExcludedPrice  = (e:any, row:any) => {
    let taxPrice = row.taxExcludedPrice * (1 + (row.taxRate / 100))
    row.taxIncludedPrice = Math.round(taxPrice * 100) / 100;
    Math.round(taxPrice * 100) / 100
    console.log('wwwwwwwwwwwwwwww', e)
    console.log('wwwwwwwwwwwwwwwwrow', row)
}
// 税率
const changeRaxRate = (e:any, row:any) => {
    let taxPrice = row.taxExcludedPrice * (1 + (row.taxRate / 100))
    row.taxIncludedPrice = Math.round(taxPrice * 100) / 100;
    console.log('wwwwwwwwwwwwwwww', e)
    console.log('wwwwwwwwwwwwwwwwrow', row)
}
// 获取型号
const getamsConfigSpecification = () => {
    amsConfigSpecification().then(res => {
        specificationOptions.value = res.data
    })
}
// 提交
const clicklSubmitButton = () => {
    const params = {
        baseInfo: baseInfo.value,
        cleanPackingFees: baseInfo.value.type == 'E站A' ? cleanPackingFees.value : [],
        departments: departments.value,
        renovateFees: baseInfo.value.type == 'E站A' ?  renovateFees.value : [],
        storageFees: baseInfo.value.type == 'E站A' ?  storageFees.value : [],
        warehouseId: baseInfo.value.id
    }
    editInfo(params).then(res => {
        router.push({
			path: '/EStation/warehouse',
		});
    })
}
// 取消
const clickClousButton = () => {
    router.push({
        path: '/EStation/warehouse',
    });
}
// 仓储费用 添加行
const clickStorageFeesRow = () => {
    storageFees.value.push({
        taxRate: '',
        taxIncludedPrice: null,
        taxExcludedPrice: '',
        start: null,
        end: null,
        id: null 
    })
}
// 清洁包装费用 添加行
const clickCleanPackingFeesRow = () => {
    cleanPackingFees.value.push({
        specification: '',
        taxRate: '',
        taxIncludedPrice: null,
        taxExcludedPrice: '',
        start: null,
        end: null
    })
}
// 计次维修费用 添加行
const clickRenovateFeesRow = () => {
    renovateFees.value.push({
        specification: '',
        taxRate: '',
        taxIncludedPrice: null,
        taxExcludedPrice: '',
        start: null,
        end: null
    })
}
const getdisabled = (row:any) => {
    if(row.id) {
        if(row.state == '待生效') {
            return false
        } else  {
            return true
        }
    } else {
        return false
    }
    console.log('eeeeeeeeeeeeeeeeeee', row)
}
const getdisabledEnd = (row:any) => {
    if(row.id) {
        console.log('')
        if(row.state == '待生效' || row.state == '生效中') {
            return false
        } else  {
            return true
        }
    } else {
        return false
    }
}
const clickCooperation = (val:any) => {
    if(val == '取消合作') {
        let params = {
            id: baseInfo.value.id
        }
        manageDelete(params).then(res => {
            if(res.success) {
                ElMessage.success(res.data)
                getmanageEditInfoEcho()
            }
            
        })
    } else if(val == '恢复合作') {
        if(!baseInfo.value.mobile) {
            ElMessage.warning('请输入服务商电话')
            return
        }
         if(!baseInfo.value.wmName) {
            ElMessage.warning('请输入服务商名称')
            return
        }
        
        let params = {
            providerMobile: baseInfo.value.mobile,
            providerName: baseInfo.value.wmName,
            warehouseId: baseInfo.value.id
        }
        manageRecoverCooperation(params).then(res => {
             if(res.success) {
                ElMessage.success(res.data)
                getmanageEditInfoEcho()
            }
        })
    }
}
onMounted(async () => {
    getmanageEditInfoEcho()
	getCurrentUserRegions()
    // getLinkedProvinceCityAreas('', '', '', '')
    fetchEshopInfo()
    getamsConfigSpecification()

    baseInfo.value.type = [13].some(item => userInfo.roleIds.includes(item)) ? 'E站B' :  [34].some(item => userInfo.roleIds.includes(item)) ? 'E站A' : ''
    baseInfo.value.belongTo = [13].some(item => userInfo.roleIds.includes(item)) ? 'E站B' : ''
    if(baseInfo.value.type == 'E站B') {
        belongToOptions.value = [
            { label: '经销商', value: '经销商' }
        ]
    } else if(baseInfo.value.type == 'E站A') {
        belongToOptions.value =  belongToOptionsY.value.filter((item:any) => item.label !== '经销商')
    }

// v-if="[1,13,14].some(item => userInfo.roleIds.includes(item)) ? true : false"

});

</script>

<style scoped lang="scss">
.youxiao {
    margin-right: 10px;
    width: 68px;
    height: 40px;
    line-height: 40px;
    text-align: center;
    background: #6DD400;
    border-radius: 4px;
    color: #FFFFFF;
    
}
.wuxiao {
    margin-right: 10px;
    width: 68px;
    height: 40px;
    line-height: 40px;
    text-align: center;
    background: #FAAD14;
    border-radius: 4px;
    color: #FFFFFF;
}   
.hader-top {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    .title {
        font-weight: 600;
        font-size: 22px;
        color: #333333;
    }
}
.top-content {
	border-radius: 7px;
	flex-wrap: wrap;
    margin: 10px 0;
	&-item {
		width: 20%;
		font-size: 14px;
		margin: 15px;
		display: inline-block;
	}
	&-item-f {
		width: 20%;
		font-size: 14px;
		margin: 0px 15px 15px 15px;
		display: inline-block;
	}
}
.card {
	border: 1px solid white;
	background-color: #F3F3E5;
	border-radius: 10px;
	padding: 15px;
	box-sizing: border-box;
    margin-bottom: 20px;
	&-title {
		font-size: 18px;
		font-weight: bold;
        padding-bottom: 15px;
        border-bottom: 1px solid #E3E3E3;
	}
	&-desc {
		font-size: 16px;
		margin-left: 15px;
	}
}
.pd {
	padding: 20px;
}

.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
.select-width-ez {
    background: #FFFFFF;
    width: 280px;
}
.input-dizhi {
    width: 675px;
    background: #FFFFFF;
}
.right-box {
    text-align: right;
}
.card-box {
    padding: 16px 20px;
    margin-bottom: 10px;
    background: rgba($color: #FFFFFF, $alpha: 0.4);
    .col-row {
        display: flex;
        align-items: center;
        font-weight: 500;
        font-size: 18px;
        .test {
            display: inline-block;
            height: 25px;
            line-height: 25px;
            margin-right: 10px;
        }
        
    }
}

.footer-box {
    width: 100%;
    text-align: center;
}
</style>
