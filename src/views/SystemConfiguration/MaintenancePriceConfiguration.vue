<template>
    <div>
        <div class="flex align-content page-header justify-content-space-between">
            <div  class="flex align-items-center">
                <div class="title">维修价格配置</div>
                <el-button v-if="[1,34].some(item => userInfo.roleIds.includes(item)) ? true : false" type="primary" size="small" @click="addVisible = true">新建</el-button>
            </div>
            <div>
                <el-badge :value="badges" :offset="[-8, 5]">
                    <el-button class="m-1" @click="clickdrawerShow()">筛选</el-button>
                </el-badge>
                <el-button v-if="[1,34].some(item => userInfo.roleIds.includes(item)) ? true : false" type="warning" class="m-1" @click="importButton()" >导入</el-button>
                <el-button type="primary" class="m-1" @click="clickExport()" >导出</el-button>
            </div>
            <el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
                <div class="drawer-body">
                    <el-form class="form-box" label-position="top" label-width="auto">
                        <el-form-item label="E站名称">
                            <el-select
                                v-model="listQuery.invName"
                                placeholder="请选择"
                                :remote-method="invCodeRemoteMethod"
                                :loading="deptLoading"
                                filterable
                                remote
                                remote-show-suffix
                                 :debounce="300" 
                            >
                                <el-option v-for="item in EOptions" :key="item.id" :label="item.name + '(' + item.warehouseCode + ')'" :value="item.name" />
                            </el-select>
                        </el-form-item>
                        <el-form-item label="E站编号">
                            <el-select
                                v-model="listQuery.invCode"
                                placeholder="请选择"
                                :remote-method="invNameRemoteMethod"
                                :loading="deptLoading"
                                filterable
                                remote
                                remote-show-suffix
                                 :debounce="300" 
                            >
                                <el-option v-for="item in EOptions" :key="item.id" :label="item.warehouseCode" :value="item.warehouseCode" />
                            </el-select>
                        </el-form-item>
                        <el-form-item label="E站归属">
                            <el-select
                                collapse-tags
                                :max-collapse-tags="2"
                                multiple
                                filterable
                                v-model="listQuery.belongTos"
                                clearable
                                class="w100"
                                placeholder="E站归属"
                            >
                                <el-option v-for="item in belongTosOptions" :key="item" :label="item" :value="item" />
                            </el-select>
                        </el-form-item>
                        <el-form-item label="选择状态">
                            <el-select v-model="listQuery.states" multiple clearable placeholder="选择状态">
                                <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
                            </el-select>
                        </el-form-item>
                    </el-form>
                    <div class="drawer-footer">
                        <el-button type="primary" @click="clickSearch()">查询</el-button>
                        <el-button type="info" @click="clickResetButton('重置')">重置</el-button>
                    </div>
                </div>
            </el-drawer>
        </div>
        
        <PageMain class="page-centent">
            <el-table
                border
                :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
                :row-style="{ backgroundColor: '#F3F3E5' }"
                :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
                :data="tableData"
                v-loading="loading"
                style="width: 100%"
                max-height="calc(100vh - 220px)"
            >
                <el-table-column
                show-overflow-tooltip type="index" :index="fetchIndex" label="序号" min-width="80" align="center"> </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="invCode" label="冰箱厂商" min-width="160" align="center">
                    <template #default="scope">
                        <el-divider v-if="scope.row.invCode == undefined" style="width: 20%; margin-left: 40%" />

                        <span>{{ scope.row.invCode }}</span>
                    </template>
                </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="invName" label="规格型号" min-width="160" align="center" />
                <el-table-column
                show-overflow-tooltip prop="belongTo" label="维修类型" min-width="160" align="center" />
                <el-table-column
                show-overflow-tooltip prop="taxIncludedPrice" label="维修项目" min-width="160" align="center" />
                <el-table-column
                show-overflow-tooltip prop="taxExcludedPrice" label="计次维修" min-width="160" align="center">
                    <template #default="scope">
                        <el-divider v-if="scope.row.taxExcludedPrice == undefined" style="width: 20%; margin-left: 40%" />

                        <span>{{ scope.row.taxExcludedPrice }}</span>
                    </template>
                </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="taxRate" label="含税价格(元)" min-width="140" align="center" >
                    <template #default="scope">
                        <el-divider v-if="scope.row.taxRate == undefined" style="width: 20%; margin-left: 40%" />

                        <span>{{ scope.row.taxRate  * 100}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="taxRate" label="未税价格(元)" min-width="140" align="center" >
                    <template #default="scope">
                        <el-divider v-if="scope.row.taxRate == undefined" style="width: 20%; margin-left: 40%" />

                        <span>{{ scope.row.taxRate  * 100}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="taxRate" label="税率(元)" min-width="120" align="center" >
                    <template #default="scope">
                        <el-divider v-if="scope.row.taxRate == undefined" style="width: 20%; margin-left: 40%" />

                        <span>{{ scope.row.taxRate  * 100}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="taxRate" label="店主报修" min-width="120" align="center" >
                    <template #default="scope">
                        <el-divider v-if="scope.row.taxRate == undefined" style="width: 20%; margin-left: 40%" />

                        <span>{{ scope.row.taxRate  * 100}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="taxRate" label="店主报修" min-width="120" align="center" >
                    <template #default="scope">
                        <el-divider v-if="scope.row.taxRate == undefined" style="width: 20%; margin-left: 40%" />

                        <span>{{ scope.row.taxRate  * 100}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="taxRate" label="业务报修" min-width="120" align="center" >
                    <template #default="scope">
                        <el-divider v-if="scope.row.taxRate == undefined" style="width: 20%; margin-left: 40%" />

                        <span>{{ scope.row.taxRate  * 100}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="taxRate" label="自动报修" min-width="120" align="center" >
                    <template #default="scope">
                        <el-divider v-if="scope.row.taxRate == undefined" style="width: 20%; margin-left: 40%" />

                        <span>{{ scope.row.taxRate  * 100}}</span>
                    </template>
                </el-table-column>
                <el-table-column
                show-overflow-tooltip prop="start" label="生效日期" min-width="220" align="center" />
                <el-table-column
                show-overflow-tooltip prop="end" label="失效日期" min-width="220" align="center" />
                <el-table-column
                show-overflow-tooltip prop="state" label="状态" min-width="120" align="center" />
                <el-table-column
                show-overflow-tooltip prop="createByName" label="创建人" min-width="100" align="center" />
                <el-table-column
                show-overflow-tooltip prop="createAt" label="创建时间" min-width="220" align="center" />
                <el-table-column
                show-overflow-tooltip prop="updateByName" label="更新人" min-width="100" align="center" />
                <el-table-column
                show-overflow-tooltip prop="updateAt" label="更新时间" min-width="220" align="center" />

                <el-table-column
                show-overflow-tooltip label="操作" min-width="150" align="center" fixed="right">
                    <template #default="scope">
                        
                        <div v-if="[1,34].some(item => userInfo.roleIds.includes(item)) ? true : false">
                            <el-button
                                v-if="scope.row.state == '生效中' || scope.row.state == '待生效'"
                                class="edit-button"
                                type="primary"
                                link
                                @click="clickEditButton(scope.row, scope.$index)"
                                >编辑</el-button
                            >
                        </div>
                    </template>
                </el-table-column>
            </el-table>
            <div v-if="tableData.length > 0" class="pagination-container">
                <el-pagination
                    v-model:current-page="listQuery.pageNum"
                    background
                    :page-sizes="[10, 20, 30, 40]"
                    prev-text="上一页"
                    next-text="下一页"
                    :page-size="listQuery.pageSize"
                    layout="slot, prev, pager, next,sizes"
                    :total="total"
                    @size-change="handleSizeChange"
                    @current-change="handleCurrentChange"
                >
                    <span style="font-weight: 500; margin-right: 15px">共 {{ total }} 条 </span>
                    <button type="button" class="btn-prev" @click="firstPage">
                        <span>首页</span>
                    </button>
                </el-pagination>
            </div>
        </PageMain>
        <ExportModal
            v-if="showExport"
            :name="exportModalName()"
            :query="listQuery"
            :exportFuc="storageFeeExport"
            :modelValue="showExport"
            @deleteVisible="showExport = false"
        ></ExportModal>
        <maintenancePriceImport
            v-if="isVisiblemaintenancePriceImport"
            :isVisible="isVisiblemaintenancePriceImport"
            @deleteVisible="isVisiblemaintenancePriceImport = false"
        ></maintenancePriceImport>
        <el-dialog v-model="addVisible" :close-on-click-modal="false" :show-close="false" :title="addRuleForm.id ? '维修价格配置-编辑' : '维修价格配置-新建'" width="50%" :before-close="handleCloseAdd">
            <div>
                 <el-form
                    ref="ruleFormRef"
                    style="max-width: 600px"
                    :model="addRuleForm"
                    label-width="auto"
                    :rules="rules"
                >
                    <el-form-item label="冰箱厂商" prop="invCode">
                        <el-select
                            v-model="addRuleForm.invCode"
                            placeholder="请选择"
                            :remote-method="invCodeRemoteMethod"
                            :loading="deptLoading"
                            filterable
                            remote
                            remote-show-suffix
                            :debounce="300" 
                            :disabled="getdisabled()"
                            @change="invCodeChange"
                        >
                            <el-option v-for="item in EOptions" :key="item.id" :label="item.warehouseCode" :value="item.warehouseCode" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="规格型号" prop="invId">
                        
                        <el-select
                            v-model="addRuleForm.invId"
                            placeholder="请选择"
                            :remote-method="invNameRemoteMethod"
                            :loading="deptLoading"
                            filterable
                            remote
                            remote-show-suffix
                            :debounce="300" 
                            :disabled="getdisabled()"
                            @change="invNameChange"
                        >
                            <el-option v-for="item in EOptions" :key="item.id" :label="item.name + '(' + item.warehouseCode + ')'" :value="item.warehouseCode" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="维修类型" prop="invId">
                        <el-select
                            v-model="addRuleForm.invId"
                            placeholder="请选择"
                            :remote-method="invNameRemoteMethod"
                            :loading="deptLoading"
                            filterable
                            remote
                            remote-show-suffix
                            :debounce="300" 
                            :disabled="getdisabled()"
                            @change="invNameChange"
                        >
                            <el-option v-for="item in EOptions" :key="item.id" :label="item.name + '(' + item.warehouseCode + ')'" :value="item.warehouseCode" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="维修项目" prop="belongTo">
                        <el-input v-model="addRuleForm.belongTo" />
                    </el-form-item>
                    <el-form-item label="计次维修" prop="belongTo">
                        <el-radio-group v-model="addRuleForm.invId">
                            <el-radio value="1" size="large">是</el-radio>
                            <el-radio value="2" size="large">否</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="含税价格" prop="taxIncludedPrice">
                        <el-input v-model="addRuleForm.taxIncludedPrice" readonly/>
                    </el-form-item>
                    <el-form-item label="未税价格" prop="taxExcludedPrice">
                        <el-input-number
                            v-model="addRuleForm.taxExcludedPrice"
                            :min="0"
                            :step="0.01"
                            :precision="2"
                            step-strictly
                            controls-position="right"
                            :size="'default'"
                            :disabled="getdisabled()"
                            @change="(data) => changeTaxExcludedPrice(data)"
                        /> <span class="ml-2"> 元</span>
                    </el-form-item>
                    <el-form-item label="税率" prop="taxRate">
                        <el-input-number
                            v-model="addRuleForm.taxRate"
                            :min="0"
                            :max="100"
                            :step="1"
                            step-strictly
                            controls-position="right"
                            :size="'default'"
                            :disabled="getdisabled()"
                            @change="(data) => changeRaxRate(data)"
                        /> <span class="ml-2"> %</span>
                    </el-form-item>
                    <el-form-item label="店主报修" prop="belongTo">
                        <el-radio-group v-model="addRuleForm.invId">
                            <el-radio value="1" size="large">是</el-radio>
                            <el-radio value="2" size="large">否</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="业务报修" prop="belongTo">
                        <el-radio-group v-model="addRuleForm.invId">
                            <el-radio value="1" size="large">是</el-radio>
                            <el-radio value="2" size="large">否</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="自动报修" prop="belongTo">
                        <el-radio-group v-model="addRuleForm.invId">
                            <el-radio value="1" size="large">是</el-radio>
                            <el-radio value="2" size="large">否</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="生效日期" prop="start">
                        <el-date-picker
                            v-model="addRuleForm.start"
                            type="date"
                            placeholder="请选择"
                            :size="'default'"
                            value-format="YYYY-MM-DD"
                            :disabled-date="(date) => disabledStartDate(date)"
                            :disabled="getdisabled()"
                            @change="() => handleStartChange()"
                        />
                    </el-form-item>
                    
                    <el-form-item label="失效日期" prop="end">
                        <el-date-picker
                            v-model="addRuleForm.end"
                            type="date"
                            placeholder="请选择"
                            :size="'default'"
                            value-format="YYYY-MM-DD"
                            :disabled-date="(date) => disabledEndDate(date)"
                        />
                    </el-form-item>
                </el-form>
            </div>
            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="handleCloseAdd(ruleFormRef)">取消</el-button>
                    <el-button type="primary" @click="handleConfirm(ruleFormRef)" > 确定 </el-button>
                </span>
            </template>
        </el-dialog>
    </div>
</template>
<script setup lang="ts" name="维修价格配置">

import {
    storageFeePageList,
    storageFeeQueryWarehouse,
    storageFeeQueryBelongTos,
    storageFeeExport,
    storageFeeAdd,
    storageFeeEdit
}   from '/@/api/WarehouseCostAllocation';
const shopInfo = ref<any>({});
const maintenancePriceImport = defineAsyncComponent(() => import('./components/maintenancePrice_import.vue'));
import { Search, Download, Upload } from '@element-plus/icons-vue';
import router from '/@/router';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref } from 'vue';
import { Local } from '../../utils/storage';
const userInfo = Local.get('userInfo');
const ruleFormRef = ref()
const addRuleForm = ref<any>({
    belongTo: '',
    invCode: null,
    invName: null,
    invId: null,
    taxExcludedPrice: '',
    taxIncludedPrice: null,
    taxRate: '',
    end: null,
    start: null,
    state: null,
    id: null
})
const loading = ref(false);
const deptLoading = ref(false)
const isVisiblemaintenancePriceImport = ref(false)
const addVisible = ref(false)
const EOptions = ref<any>([])
const belongTosOptions = ref<any>([])
    
const statusOptions = ref<any>([
    {
        value: '待生效',
        label: '待生效',
    },
    {
        value: '生效中',
        label: '生效中',
    },
    {
        value: '已失效',
        label: '已失效',
    },
]);
const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
    pageNum: 1,
    pageSize: 20,
    belongTos: [],
    invCode: '',
    invName: '',
    states: ['生效中']
});
const badges = computed(() => {
    let count = 0;
    if (listQuery.value.belongTos.length > 0) count++;
    if (listQuery.value.invCode) count++;
    if (listQuery.value.invName) count++;
    if (listQuery.value.states.length > 0) count++;
    return count ? count : '';
});
const rules = reactive({
    invCode: [
        { required: true, message: '请选择E站编号', trigger: 'change' }
    ],
    invId: [
        { required: true, message: '请选择E站名称', trigger: 'change' }
    ],
    // belongTo: [
    //     { required: true, message: '请选择E站归属', trigger: 'change' }
    // ],
    // taxExcludedPrice: [
    //     { required: true, message: '请选择E站地址', trigger: 'change' }
    // ],
    taxExcludedPrice: [
        { required: true, message: '请选择未税价格', trigger: 'change' }
    ],
    taxRate: [
        { required: true, message: '请选择税率', trigger: 'change' }
    ],
    
    start: [
        { required: true, message: '请选择生效日期', trigger: 'change' }
    ],
    end: [
        { required: true, message: '请选择失效日期', trigger: 'change' }
    ]
})
// 获取列表
const getstorageFeePageList = async () => {
    loading.value = true;
    const data = await storageFeePageList(listQuery.value);
    tableData.value = data.data.rows;
    total.value = data.data.total;
    loading.value = false;
    drawerShow.value = false;
}
// E站归属
const getstorageFeeQueryBelongTos = () => {
    storageFeeQueryBelongTos().then(res => {
        belongTosOptions.value = res.data
    })
}

const invCodeRemoteMethod = async (query: any) => {
    if (query) {
        deptLoading.value = true;
        try {
            const params = {
                warehouseCode: query
            };
            const { data } = await storageFeeQueryWarehouse(params);
            EOptions.value = data
        } finally {
            deptLoading.value = false;
        }
    } else {
        EOptions.value = []
    }
};
const invNameRemoteMethod = async (query: any) => {
    if (query) {
        deptLoading.value = true;
        try {
            const params = {
                name: query
            };
            const { data } = await storageFeeQueryWarehouse(params);
            EOptions.value = data
        } finally {
            deptLoading.value = false;
        }
    } else {
        EOptions.value = []
    }
};


const drawerShow = ref(false);

const clickSearch = () => {
    listQuery.value.pageNum = 1
    getstorageFeePageList()
};
const clickResetButton = (val: any) => {
    listQuery.value.belongTos = [],
    listQuery.value.invCode = '',
    listQuery.value.invName = '',
    listQuery.value.states = ['生效中']
    if (val === '重置') {
        clickSearch();
    }
};
const clickdrawerShow = () => {
    drawerShow.value = true;
};

// 获取今日凌晨时间
const getTodayZero = () => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return today.getTime()
}
const todayTime = getTodayZero()
const disabledStartDate = (date: any) => {
  
  return date.getTime() < todayTime
}
// ========== 失效日期禁用规则：不能小于生效日期 ==========
const disabledEndDate = (date:any) => {
     // 先拦截所有历史日期
    if (date.getTime() < todayTime) return true

    // 没有选生效日期，只限制历史，未来日期全部可选
    if (!addRuleForm.value.start) return false

    // 有生效日期，不能早于生效日期
    const startTime = new Date(addRuleForm.value.start).getTime()
    return date.getTime() < startTime
}
// 生效日期
const handleStartChange = () => {
    if (!addRuleForm.value.end) return
    if (new Date(addRuleForm.value.end) < new Date(addRuleForm.value.start)) {
        addRuleForm.value.end = null
    } else {
    }
}
const changeTaxExcludedPrice = (data:any) => {
    let taxPrice = addRuleForm.value.taxExcludedPrice * (1 + (addRuleForm.value.taxRate / 100) )
    addRuleForm.value.taxIncludedPrice = Math.round(taxPrice * 100) / 100;
}
const changeRaxRate = (data:any) => {
    let taxPrice = addRuleForm.value.taxExcludedPrice * (1 + (addRuleForm.value.taxRate / 100)  )
    addRuleForm.value.taxIncludedPrice = Math.round(taxPrice * 100) / 100;
}
const invCodeChange  = (val:any) => {
    const item = EOptions.value.find((res:any) => res.warehouseCode == val)
    addRuleForm.value.invCode = item.warehouseCode
    addRuleForm.value.invName = item.name
    addRuleForm.value.belongTo = item.belongTo
    console.log('wwwwwwwwwwwwwwwww', val)
    
    addRuleForm.value.invId = item.warehouseCode
    // console.log('rrrrrrrrrrrrrrrrr', addRuleForm.value)
}
const invNameChange = (val:any) => {
    const item = EOptions.value.find((res:any) => res.warehouseCode == val)
    addRuleForm.value.invCode = item.warehouseCode
    addRuleForm.value.invName = item.name
    addRuleForm.value.belongTo = item.belongTo
}
const getdisabled = () => {
    if(addRuleForm.value.id) {
        if(addRuleForm.value.state == '待生效') {
            return false
        } else  {
            return true
        }
    } else {
        return false
    }
    console.log('eeeeeeeeeeeeeeeeeee', row)
}
const handleConfirm =  async (formEl:any) => {
  if (!formEl) return
  await formEl.validate((valid:any, fields:any) => {
    if (valid) {
      console.log('submit!')
      if(!addRuleForm.value.id) {
        const params = {
            belongTo: addRuleForm.value.belongTo,
            invCode: addRuleForm.value.invCode,
            invName: addRuleForm.value.invName,
            taxExcludedPrice: addRuleForm.value.taxExcludedPrice,
            taxIncludedPrice: addRuleForm.value.taxIncludedPrice,
            taxRate: addRuleForm.value.taxRate,
            end: addRuleForm.value.end,
            start: addRuleForm.value.start
        }
        storageFeeAdd(params).then(res => {
            ElMessage.success({
                message: '新建成功',
                type: 'success',
            });
            getstorageFeePageList();
            addVisible.value = false
        })
      } else {
        
        const params = {
            belongTo: addRuleForm.value.belongTo,
            invCode: addRuleForm.value.invCode,
            invName: addRuleForm.value.invName,
            taxExcludedPrice: addRuleForm.value.taxExcludedPrice,
            taxIncludedPrice: addRuleForm.value.taxIncludedPrice,
            taxRate: addRuleForm.value.taxRate,
            end: addRuleForm.value.end,
            start: addRuleForm.value.start,
            id:  addRuleForm.value.id
        }
        storageFeeEdit(params).then(res => {
            ElMessage.success({
                message: '编辑成功',
                type: 'success',
            });
            getstorageFeePageList();
            addVisible.value = false
        })
      }
      

    } else {
      console.log('error submit!', fields)
    }
  })
}
const handleCloseAdd = (formEl:any) => {
  if (!formEl) return
  formEl.resetFields()
  addRuleForm.value = {
    belongTo: '',
    invCode: null,
    invName: null,
    invId: null,
    taxExcludedPrice: '',
    taxIncludedPrice: null,
    taxRate: '',
    end: null,
    start: null,
    state: null,
    id: null
  }
  addVisible.value = false
}
onMounted(() => {

    getstorageFeePageList()
    getstorageFeeQueryBelongTos()
    

});
// 自定义索引序号
const fetchIndex = (index: number) => {
    const pageNum = listQuery.value.pageNum;
    const pageSize = listQuery.value.pageSize;
    return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
    listQuery.value.pageSize = val;
    getstorageFeePageList();
};
const handleCurrentChange = (val: any) => {
    listQuery.value.pageNum = val;
    getstorageFeePageList();
};
const firstPage = () => {
    listQuery.value.pageNum = 1;
    getstorageFeePageList();
};

const importButton =() => {
    isVisiblemaintenancePriceImport.value = true
}
const clickExport = () => {
    if (total.value > 30000) {
        isEditRowSave();
    } else {
        showExport.value = true;
    }
};

const isEditRowSave = () => {
    ElMessageBox.confirm('超出后提示“最多导出30000条，请联系系统人员?', '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning',
    })
        .then(() => {
            
        })
        .catch(() => {});
};

const clickEditButton = (row: any, index: any) => {
    addVisible.value = true
    addRuleForm.value.belongTo = row.belongTo
    addRuleForm.value.invCode = row.invCode
    addRuleForm.value.invName = row.invName
    addRuleForm.value.invId = row.invCode
    addRuleForm.value.state = row.state
    addRuleForm.value.start = row.start
    addRuleForm.value.end = row.end
    addRuleForm.value.taxExcludedPrice = row.taxExcludedPrice
    addRuleForm.value.taxIncludedPrice = row.taxIncludedPrice
    addRuleForm.value.taxRate = row.taxRate * 100
    addRuleForm.value.id = row.id
    
};


const exportModalName = () => {
    let name = '';
    name += 'AMS-维修价格配置' + dayjs().format('YYYY-MM-DD') + '.xls';
    return name;
};
</script>
<style scoped>
.auto-width-select .el-select-dropdown {
    width: auto !important;
}
</style>

<style lang="scss" scoped>
:deep(.el-drawer.rtl) {
    height: calc(100% - 135px) !important;
    top: 135px !important;
}
:deep(.el-dialog__footer) {
    text-align: center;
}
.page-header {
    padding: 20px 20px 0 20px;
    font-size: 28px;
    font-weight: bold;
    display: flex;
    align-items: center;
    .title {
        font-size: 22px;
        font-weight: bold;
        margin-right: 10px;
    }
}
.input-width {
    width: 200px;
}
.page-centent {
    text-align: center;
    .edit-button {
        color: #0091ff;
    }
    .edit-button:active {
        color: #0091ff;
    }
    .pagination-container {
        display: inline-block;
        margin-top: 20px;
    }
}
</style>
