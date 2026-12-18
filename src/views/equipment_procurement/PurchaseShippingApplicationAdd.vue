<template>
	<div>
        <PageMain class="page-centent header-box">
            <div class="title">采购发货申请-新建</div>
            <div class="centent-box">
                <div class="title-1 mb-20px f-j-c-s-b">
                    <div>
                        1、大区：
                        <el-select v-model="regionId" clearable placeholder="请选择大区" filterable class="select-class" @change="changeRegionId">
                            <el-option v-for="item in regionIdOption" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                    </div>
                    <el-button type="primary" @click="clickRefreshButton()">刷新</el-button>
                </div>
                <el-table 
                    class="mb-10px"
                    :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
                    :row-style="{ backgroundColor: '#F3F3E5' }"
                    :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
                    :data="regionIdTableData" 
                    max-height="45vh"
                    style="width: 100%">
                    <el-table-column type="index" label="序号" width="120" />
                    <el-table-column prop="devSpecification" label="规格型号" min-width="180" align="center">
                        <template #default="scope">
                             {{ scope.row.devSpecification }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="brand" label="品牌" min-width="180" align="center">
                        <template #default="scope">
                             {{ scope.row.brand }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="version" label="版本" min-width="180" align="center">
                        <template #default="scope">
                             {{ scope.row.version }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="remainNum" label="剩余可发货数量(台)" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.remainNum }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="remainNum1" label="当前页面填写数量(台)" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.remainNum1 }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="remainNum2" label="当前页面剩余可填写数量(台)" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.remainNum2 }}
                        </template>
                    </el-table-column>
                </el-table>
                <div class="title-1 mb-20px f-j-c-s-b">
                    <div>
                        2、仓库：
                        <!-- <el-select v-model="virtuallyId" clearable placeholder="请选择仓库" filterable style="width: 400px;" @change="changeVirtuallyId">
                            <el-option v-for="item in warehouseOption" :key="item.id" :label="item.virtuallyName" :value="item.id" />
                        </el-select> -->
                        <el-select v-model="virtuallyId" clearable placeholder="请选择仓库" filterable class="select-class" @change="changeVirtuallyId">
                            <el-option v-for="item in warehouseOption" :key="item.id" :label="item.virtuallyName" :value="item.id" />
                        </el-select>
                    </div>
                </div>
                <div class="card-box mb-20px">
                    <el-row class="mb-20px">
                        <el-col :span="8"><span class="h-color">E站编号：</span><span>{{ ueryVirtuallyData.warehouseCode }}</span></el-col>
                        <el-col :span="8"><span class="h-color">营业部：</span><span>{{ ueryVirtuallyData.deptName  }}</span></el-col>
                        <el-col :span="8"><span class="h-color">E站类型：</span><span>{{ ueryVirtuallyData.type  }}</span></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="8"><span class="h-color">E站名称：</span><span>{{ ueryVirtuallyData.name  }}</span></el-col>
                        <el-col :span="8"><span class="h-color">营业部E站编号：</span><span>{{ ueryVirtuallyData.virtuallyCode  }}</span></el-col>
                        <el-col :span="8"><span class="h-color">E站地址：</span><span>{{ ueryVirtuallyData.address  }}</span></el-col>
                    </el-row>
                </div>
                <div class="flex justify-content-space-between  mb-20px">
                    <div class="title-1">3.发货信息 <span style="color: red;">*每行的数量≥1台</span></div>
                    <div class="flex-align-content-center add-button" @click="clickAddManFacturer()"><el-icon :size="14" color="red"><Plus /></el-icon> <span>增加行</span></div>
                </div>
                <el-table 
                    :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
                    :row-style="{ backgroundColor: '#F3F3E5' }"
                    :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
                    :data="addTableData" 
                    max-height="45vh"
                    style="width: 100%">
                    <el-table-column  prop="index"  label="序号" width="120" />
                    <el-table-column prop="devSpecification" label="规格型号" min-width="180" align="center">
                        <template #default="scope">
                            <el-select v-model="scope.row.devSpecification" clearable placeholder="请选择规格型号" filterable  @change="clickDevSpecificationRow(scope.row, scope.$index)">
                                <el-option v-for="item in devSpecificationOption" :key="item.value" :label="item.label" :value="item.value" />
                            </el-select>
                        </template>
                    </el-table-column>
                    <el-table-column prop="brand" label="品牌" min-width="180" align="center">
                        <template #default="scope">
                            <el-select v-model="scope.row.brand" clearable placeholder="请选择品牌" filterable @change="clickBrandRow(scope.row, scope.$index)">
								<el-option v-for="item in brandOption" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
                           
                        </template>
                    </el-table-column>
                    <el-table-column prop="version" label="版本" min-width="180" align="center">
                        <template #default="scope">
                            <el-select v-model="scope.row.version" clearable placeholder="请选择版本" filterable @change="clickVersionRow(scope.row, scope.$index)">
                                <el-option v-for="item in versionOption" :key="item.value" :label="item.label" :value="item.value" />
                            </el-select>
                           
                        </template>
                    </el-table-column>
                    <el-table-column prop="num" label="数量(台)" min-width="180" align="center">
                        <template #default="scope">
                             <el-input-number v-model="scope.row.num" :precision="0" :step="1" step-strictly :min="1" :max="50000" @change="clickNumRow(scope.row)">
                            </el-input-number>
                        </template>
                    </el-table-column>
                    <el-table-column prop="remark" label="备注" min-width="180" align="center">
                        <template #default="scope">
                            <el-input v-model="scope.row.remark"  placeholder="备注" maxlength="50"/>
                        </template>
                    </el-table-column>
                     <el-table-column  min-width="180" align="center">
                        <template #default="scope">
                           <el-icon class="cursor-pointer" v-if="scope.$index != 0" @click="clickDelete(scope.row,scope.$index)"><Delete /></el-icon>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="footer-box">
                <el-button type="info" @click="clickCancelButton()">取消</el-button>
                <el-button type="primary" @click="clickCommitButton()">提交</el-button>
            </div>
        </PageMain>
    </div>
</template>
<script setup lang="ts">
import {  Plus, Delete } from '@element-plus/icons-vue';
import { dayjs,UploadProps, ElMessage, ElMessageBox, CascaderProps } from 'element-plus';
import {
    shipmentQueryVirtuallyList,
    shipmentQueryRemainShipmentList,
    shipmentSubmit
} from '/@/api/equipment_procurement'
import {
    getCurrentUserPartition 
} from '/@/api/common'
import {
	fetchBrandListApi,
	fetchSpecificationListApi,
    fetchVersionListApi
} from '/@/api/fridgeConfig'
const router = useRouter();
const regionId = ref('') // 大区id
const virtuallyId = ref('') // 	营业部E站id
const regionIdOption = ref<any>([])
const warehouseOption = ref<any>([])
const regionIdTableData = ref<any>([])
const ueryVirtuallyListOption = ref<any>([])
const ueryVirtuallyData = ref<any>({})
const devSpecificationOption = ref<any>({})
const brandOption = ref<any>({})
const addTableData = ref<any>([
    {
        brand: '',
        devSpecification: '',
        num: 5,
        remark: '',
        version: '',
        index: 1
    }
])
const approver = ref()
const versionOption = ref()
const clickAddManFacturer = () => {
    if(addTableData.value.length < regionIdTableData.value.length) {
        addTableData.value.push({
            brand: '',
            devSpecification: '',
            num: 5,
            remark: '',
            version: '',
            index:  addTableData.value.length + 1
        })
    } else {
        ElMessage({
			message: '发货信息不能在添加行了',
			type: 'warning',
		})
        return
    }
    
}
// 获取大区
const getCurrentUserPartitions = () => {
    getCurrentUserPartition().then(res => {
        regionIdOption.value = res.data.map((item:any) => {
            return {
                value: item.id,
                label: item.deptName
            }
        })
    })
}
const arrDistinctByProp = (arr:any,prop:any) => {
    return arr.filter(function(item: { [x: string]: any; },index: any,self: any[]){
        return self.findIndex(el=>el[prop]==item[prop])===index
    })
}
// 大区下数量
const getshipmentQueryRemainShipmentList = () => {
    const params = {
        partitionId: regionId.value
    }
    shipmentQueryRemainShipmentList(params).then(res => {
        regionIdTableData.value = res.data.map((item:any) => {
            item.dbv = item.devSpecification + item.brand + item.version
            item.remainNum1 = 0
            item.remainNum2 = item.remainNum
            return item 
        })
        brandOption.value = res.data.map((item:any,index:any) => {
			return {
				label: item.brand,
				value: item.brand
			}
		})
        devSpecificationOption.value = res.data.map((item:any) => {
			return {
				label: item.devSpecification,
				value: item.devSpecification
			}
		})
        versionOption.value = res.data.map((item:any) => {
			return {
				label: item.version,
				value: item.version
			}
		})
        brandOption.value = arrDistinctByProp(brandOption.value, 'label')
        devSpecificationOption.value = arrDistinctByProp(devSpecificationOption.value, 'label')
        versionOption.value = arrDistinctByProp(versionOption.value, 'label')
        if( addTableData.value.length> 0) {
            regionIdTableData.value =     regionIdTableData.value.map((item:any) => {
                addTableData.value.map((resp:any) => {
                    resp.dbv = resp.devSpecification + resp.brand + resp.version
                    if(item.dbv == resp.dbv) {
                        if(  item.remainNum1 >= item.remainNum  ) {
                            if(resp.num > item.remainNum) {
                                resp.num = item.remainNum
                                item.remainNum1 = resp.num
                                item.remainNum2 = 0
                                ElMessage({
                                    message: '剩余数量不足',
                                    type: 'warning',
                                })
                            } else {
                                item.remainNum1 = resp.num 
                                item.remainNum2 =  item.remainNum - resp.num
                            }
                        
                        
                            
                        } else {
                            item.remainNum1 = resp.num 
                            item.remainNum2 =  item.remainNum - resp.num
                        }
                    }
                })
                console.log('bbbbbbbbbb', item)
                
                return item
            })
        }
    })
}
// 大区修改
const changeRegionId = (e:any) => {
   
    if(e) {
        getshipmentQueryRemainShipmentList()
        getshipmentQueryVirtuallyList()
         virtuallyId.value = ''
        warehouseOption.value = []
        ueryVirtuallyData.value= {}
    } else {
        virtuallyId.value = ''
        regionIdTableData.value = []
        warehouseOption.value = []
         ueryVirtuallyData.value= {}
    }
}
// 营业部E站
const getshipmentQueryVirtuallyList = () => {
    
    const params = {
        partitionId: regionId.value
    }
    shipmentQueryVirtuallyList(params).then(res => {
        warehouseOption.value = res.data
    })
}
// 仓库修改
const changeVirtuallyId = (e:any) => {
    virtuallyId.value = e
    if(e) {
        ueryVirtuallyData.value = warehouseOption.value.filter((item:any) => item.id == e)[0]
    } else {
        ueryVirtuallyData.value = {}
    }
}
//获取品牌
const getfetchBrandListApi = () => {
	fetchBrandListApi().then(res => {
		brandOption.value = res.data.map((item:any) => {
			return {
				label: item,
				value: item
			}
		})
	})
}
//获取型号
const getfetchSpecificationListApi = () => {
	fetchSpecificationListApi().then(res => {
		devSpecificationOption.value = res.data.map((item:any) => {
			return {
				label: item,
				value: item
			}
		})
	})
}
// 获取版本
const getfetchVersionListApi = () => {
    fetchVersionListApi().then(res => {
		versionOption.value = res.data.map((item:any) => {
			return {
				label: item,
				value: item
			}
		})
	})
}

const clickRefreshButton = () => {
    if(!regionId.value) {
        ElMessage({
			message: '请选择大区',
			type: 'warning',
		})
        return
    }
    getshipmentQueryRemainShipmentList()
}
const clickDelete = (row:any,index:any) => {
    addTableData.value.splice(index, 1)
    addTableData.value.map((item:any,index: number) => {
        item.index = index + 1
    })
    changeNum(row,index)
}
const clickCancelButton = () => {
    router.push({
		path: '/equipment_procurement/PurchaseShippingApplication',
		query: {
			// processId: val.processId,
			// id: val.id,
		},
	});
}
const clickCommitButton = () => {
    if(!regionId.value) {
        ElMessage({
			message: '请选择大区',
			type: 'warning',
		})
        return
    }
    if(!virtuallyId.value) {
        ElMessage({
			message: '请选择仓库',
			type: 'warning',
		})
        return
    }
    const params = {
        partitionId: regionId.value,
        virtuallyId: virtuallyId.value,
        invoiceInfoBos:  addTableData.value
    }
    shipmentSubmit(params).then(res => {
        router.push({
            path: '/equipment_procurement/PurchaseShippingApplication',
            query: {
                // processId: val.processId,
                // id: val.id,
            },
        });
    })
}
const clickDevSpecificationRow = (row:any, index:any) => {
    changeNum(row,index)
}
const clickBrandRow = (row:any, index:any) => {
    changeNum(row,index)
}
const clickVersionRow = (row:any, index:any) => {
    changeNum(row,index)
}
const clickNumRow = (row:any, index:any) => {
    changeNum(row,index)
   
    
}
const changeNum = (row:any, index:any) => {
    if(row.brand && row.devSpecification && row.version) {
        regionIdTableData.value =     regionIdTableData.value.map((item:any) => {
            addTableData.value.map((resp:any) => {
                resp.dbv = resp.devSpecification + resp.brand + resp.version
                if(item.dbv == resp.dbv) {
                    if(  item.remainNum1 >= item.remainNum  ) {
                        if(resp.num > item.remainNum) {
                             resp.num = item.remainNum
                            item.remainNum1 = resp.num
                            item.remainNum2 = 0
                             ElMessage({
                                message: '剩余数量不足',
                                type: 'warning',
                            })
                        } else {
                             item.remainNum1 = resp.num 
                            item.remainNum2 =  item.remainNum - resp.num
                        }
                       
                       
                        
                    } else {
                        if(item.remainNum < resp.num ) {
                             ElMessage({
                                message: '剩余数量不足',
                                type: 'warning',
                            })
                        } else {
                            item.remainNum1 = resp.num 
                            item.remainNum2 =  item.remainNum - resp.num
                        }

                    }
                }
            })
            console.log('bbbbbbbbbb', item)
            
            return item
        })
    }
}

onMounted(() => {
	getCurrentUserPartitions()
    
});
</script>

<style lang="scss" scoped>
.select-class {
    width: 200px;
}
.h-color {
    color: #a8abb2;
}
.verificationImg {
    width: 180px;
    height: 48px;
}
.page-centent {
    .title {
		margin-right: 10px;
		font-size: 22px;
		font-weight: bold;
        margin-bottom: 14px;
	}
    .centent-box {
        padding: 24px 40px;
        border: 1px solid #ffffff;
		border-radius: 4px;
		background: #f3f3e5;
		width: 100%;
		height: calc(100vh - 200px);
		overflow-y: auto;
        .add-button {
            display: flex;
            align-items: center;
            color: red;
            cursor: pointer;
        }
        .title-1 {
            font-weight: 600;
            font-size: 20px;
        }
        .card-box {
            padding: 24px 32px;
            width: 100%;

            border: 1px solid #D8D8D8;
        }
    }
    .footer-box {
        padding-top: 20px;
        display: flex;
        justify-content: center;
    }
}
</style>