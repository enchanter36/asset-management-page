<template>
  <div>
    <div class="fb">
      <div class="flex align-content page-header">
        <div class="title">采购需求转化</div>
        <!--        <el-button type="primary" :icon="Plus" @click="toAdd" v-if="userInfo.roleIds.includes(1)||userInfo.roleIds.includes(14)">新增</el-button>-->
      </div>
      <PageMain>
        <el-badge :value="badges" :offset="[-8, 5]">
          <el-button class="m-1" @click="drawerShow = true">筛选</el-button>
        </el-badge>
        <el-button v-if="userInfo.roleIds.includes(1)||userInfo.roleIds.includes(14)" type="primary" class="m-1" @click="openAdd">新建</el-button>
        <el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>

        <el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="20%" class="drawer-box" :modal="false">
          <div class="drawer-body">
            <el-form class="form-box" label-position="top" label-width="auto">
              <el-form-item label="申请单号">
                <el-input v-model="searchData.code" placeholder="请输入申请单号" maxlength="50" clearable></el-input>
              </el-form-item>
              <el-form-item label="单据状态">
                <el-select v-model="searchData.statusList" class="w100" collapse-tags collapse-tags-tooltip multiple clearable placeholder="请选择单据状态">
                  <el-option v-for="item in [...ProcurementTransStatusEnum.enumOptionList.slice(0, 2), ...ProcurementTransStatusEnum.enumOptionList.slice(4,6)]" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="年度">
                <el-select v-model="searchData.year" class="w100" filterable clearable placeholder="年度">
                  <el-option v-for="item in years" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
              <el-form-item label="到货月度">
                <el-select v-model="searchData.arrivalMonthList" multiple filterable collapse-tags-tooltip collapse-tags class="w100" clearable placeholder="到货月度">
                  <el-option v-for="item in 12" :key="item" :label="String(item).padStart(2, '0')" :value="String(item).padStart(2, '0')" />
                </el-select>
              </el-form-item>
            </el-form>
            <div class="drawer-footer">
              <el-button type="primary" @click="selectBtn()">查询</el-button>
              <el-button type="info" @click="reset()">重置</el-button>
            </div>
          </div>
        </el-drawer>
      </PageMain>
    </div>


    <PageMain>
      <el-table
          border
          :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
          :row-style="{ backgroundColor: '#F3F3E5' }"
          :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
          :data="tableData"
          style="width: 100%; overflow-x: auto; text-align: center"
          max-height="calc(100vh - 320px)"
      >
        <el-table-column show-overflow-tooltip label="序号" width="80">
          <template #default="{$index}">
            {{(searchData.pageNum-1)*searchData.pageSize+$index+1}}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="code" label="申请单号" width="180" align="center">
          <template #default="{row}">
            <div :class="(row.status!=20&&row.status!=60)?'link':''" @click="toDetail(row)">{{row.code}}</div>
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="status" label="申请状态" width="130" align="center">
          <template #default="{ row }">
            {{ isLine(ProcurementTransStatusEnum.Status[row.status]) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="year" label="年度" width="140" align="center">
          <template #default="{ row }">
            {{ isLine(row.year) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="arrivalMonth" label="到货月份" width="140" align="center">
          <template #default="{ row }">
            {{ isLine(row.arrivalMonth) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="num" label="需求数量（台）" width="180" align="center">
          <template #default="{ row }">
            {{ isLine(row.num) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="deliverNum" label="发货申请数量（台）" width="220" align="center">
          <template #default="{ row }">
            {{ isLine(row.deliverNum) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="acceptanceNum" label="验收完成数量（台）" width="220" align="center">
          <template #default="{ row }">
            {{ isLine(row.acceptanceNum) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="applyUserName" label="申请人" width="180" align="center">
          <template #default="{ row }">
            {{ isLine(row.applyUserName) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="createAt" label="创建时间" width="180" align="center">
          <template #default="{ row }">
            {{ isLine(row.createAt) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="approveCompleteTime" label="审批完成时间" width="180" align="center">
          <template #default="{ row }">
            {{ isLine(row.approveCompleteTime) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="updateAt" label="数据更新时间" width="180" align="center">
          <template #default="{ row }">
            {{ isLine(row.updateAt) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="" fixed="right" label="操作" width="130" align="center">
          <template #default="{ row }">
            <div class="link" @click="transformationCancel(row.id)" v-if="userInfo.roleIds.includes(1)||userInfo.roleIds.includes(14)">取消</div>
          </template>
        </el-table-column>

      </el-table>
      <div class="fenye">
        <div class="pagination-container">
          <el-pagination
              :current-page="searchData.pageNum"
              background
              :page-sizes="[10, 20, 30, 40]"
              prev-text="上一页"
              next-text="下一页"
              :page-size="searchData.pageSize"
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
      </div>
    </PageMain>
    <div>
      <ExportModal
          v-if="showExport"
          :name="exportName"
          :query="searchData"
          :exportFuc="transExportList"
          :modelValue="showExport"
          @deleteVisible="showExport = false"
      >
      </ExportModal>
    </div>
    <el-dialog v-model="addShow" title="选择待转化的需求提报单" width="60%" destroy-on-close append-to-body>
      <div class="filter">
        <el-select v-model="dialogData.partitionIdList" :disabled="userInfo.roleIds.includes(13)" class="select-width" filterable multiple clearable collapse-tags collapse-tags-tooltip placeholder="选择大区">
          <el-option v-for="item in orgOptions" :key="item.value" :label="item.label" :value="item.id" />
        </el-select>
        <el-select v-model="dialogData.brandList" class="select-width"  filterable multiple collapse-tags-tooltip collapse-tags clearable placeholder="品牌">
          <el-option v-for="item in brandList" :key="item.brand" :label="item.brand" :value="item.brand" />
        </el-select>
        <el-select v-model="dialogData.devSpecificationList" filterable class="select-width" multiple collapse-tags collapse-tags-tooltip clearable placeholder="设备规格">
          <el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
        </el-select>
        <el-select v-model="dialogData.versionList" multiple collapse-tags-tooltip collapse-tags class="select-width" clearable placeholder="版本">
          <el-option v-for="item in versions" :key="item" :label="item" :value="item" />
        </el-select>
        <el-select v-model="dialogData.yearList" class="select-width" multiple collapse-tags-tooltip collapse-tags filterable clearable placeholder="年度">
          <el-option v-for="item in searchYears" :label="item" :value="item" :key="item"></el-option>
        </el-select>
        <el-input v-model="dialogData.code" class="select-width" placeholder="需求提报单号" maxlength="50" clearable></el-input>
        <el-button type="primary" @click="dialogBtn">查询</el-button>
        <el-button @click="dialogReset">重置</el-button>
      </div>
      <div class="mt-20px">
        <span class="selection-count">已选择 {{ selectedRows.length }} 条</span>
      </div>
      <el-table
          ref="tableRef"
          :data="dialogTableData"
          style="width: 100%"
          @selection-change="handleSelectionChange"
          max-height="420"
          row-key="code"
      >
        <el-table-column type="selection" width="55"/>
        <el-table-column prop="code" label="需求提报单号" min-width="180"  align="center"/>
        <el-table-column prop="partitionName" label="大区" min-width="100" align="center"/>
        <el-table-column prop="year" label="年度" min-width="100" align="center" />
        <el-table-column prop="brand" label="品牌" min-width="100" align="center" />
        <el-table-column prop="devSpecification" label="规格型号" min-width="150" align="center" />
        <el-table-column prop="version" label="版本" min-width="100" align="center" />
        <el-table-column prop="num" label="数量" min-width="100" align="center"></el-table-column>
      </el-table>
      <div class="fenye">
        <div class="pagination-container">
          <el-pagination
              :current-page="dialogData.pageNum"
              background
              :page-sizes="[10, 20, 30, 40]"
              prev-text="上一页"
              next-text="下一页"
              :page-size="dialogData.pageSize"
              layout="slot, prev, pager, next,sizes"
              :total="dialogTotal"
              @size-change="dialogHandleSizeChange"
              @current-change="dialogHandleCurrentChange"
          >
            <span style="font-weight: 500; margin-right: 15px">共 {{ dialogTotal }} 条 </span>
            <button type="button" class="btn-prev" @click="selectBtn">
              <span>首页</span>
            </button>
          </el-pagination>
        </div>
      </div>
      <div class="mt-20px fc">
        <el-button @click="addShow=false">取消</el-button>
        <el-button type="primary" @click="toAdd" :disabled="selectedRows.length==0">确定</el-button>
      </div>

    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="采购需求转化">
import PurchaseOrderPo from '/@/views/PurchaseOrder/bo/PurchaseOrderPo';
import AmsPurchasingOrderVo from '/@/views/PurchaseOrder/bo/AmsPurchasingOrderVo';

import {
  getbrand,
  getOrder,
  orderExport,
  getSpecification,
} from '/@/api/equipment_procurement';
import BrandItem from '/@/views/PurchaseOrder/bo/BrandItem';
import { useRouter } from 'vue-router';
import {Local} from "/@/utils/storage";
import {Delete, Plus} from "@element-plus/icons-vue";
import {
  getAllSalesPartition, requisitionFetchVersion,
  requisitionQueryList,
  requisitionSearchYearList,
  transCancel,
  transExportList,
  transQueryList
} from "/@/api/procurement";
import ProcurementTransformationBo from "/@/views/ProcurementTransformation/bo/ProcurementTransformationBo";
import ProcurementTransStatusEnum from "/@/dictionaries/ProcurementTransStatusEnum";
import ProcurementTransSubmitBo from "/@/views/ProcurementTransformation/bo/ProcurementTransSubmitBo";
import {ElMessage, ElMessageBox} from "element-plus";
import SubmissionListBo from "/@/views/ProcurementSubmission/bo/SubmissionListBo";
import {fetchVersionListApi} from "/@/api/fridgeConfig";


const userInfo = Local.get('userInfo');
const drawerShow = ref(false);
//导出表格名称
const exportName = ref<string>('');
const tableData = ref<Array<AmsPurchasingOrderVo>>([]);
const searchData = ref<ProcurementTransformationBo>(new ProcurementTransformationBo());
const showExport = ref<boolean>(false);
const loading = ref<boolean>(false);
const total = ref<number>(0);
const route = useRoute();
const disableCurrent = (time: any) => {
  return time.getTime() > Date.now() + 7 * 24 * 60 * 60 * 1000;
};

const isLine = (x: any) => {
  if (x == null || x == '') {
    return '-';
  } else {
    return x;
  }
};
onMounted(async () => {
  // requisitionSearchYearList().then(res=>res.success&&(years.value=res.data))
  getVersion()
  getDeptLists()
  await selectBtn();
  const { data } = await getbrand();
  brandList.value = data;
  const { data: spec } = await getSpecification(1);
  modelList.value = spec
});
const years=getYearArray()
const selectApi = async () => {
  loading.value = true;
  const { data } = await transQueryList(searchData.value);
  tableData.value = data.rows;
  total.value = data.total;
  loading.value = false;
};
const selectBtn = async () => {
  searchData.value.pageNum = 1;
  await selectApi();
  drawerShow.value = false;
};

const badges = computed(() => {
  let nonEmptyCount = 0;
  for (const key in searchData.value) {
    if (searchData.value.hasOwnProperty(key)) {
      const value = searchData.value[key];
      if (
          value !== null &&
          value !== undefined &&
          (Array.isArray(value) ? value.length > 0 : value !== '') &&
          key !== 'pageNum' &&
          key !== 'pageSize' &&
          key !== 'type'
      ) {
        nonEmptyCount++;
      }
    }
  }
  return nonEmptyCount;
});
const reset = () => {
  searchData.value = new ProcurementTransformationBo();
  selectApi();
};
const handleSizeChange = (x: number) => {
  searchData.value.pageSize = x;
  selectApi();
};
const handleCurrentChange = (x: number) => {
  searchData.value.pageNum = x;
  selectApi();
};
const firstPage = () => {
  searchData.value.pageNum = 1;
  selectApi();
};

const clickExport = () => {
  if(total.value>30000){
    ElMessage.warning('最多导出30000条，请联系系统人员')
    return
  }

  exportName.value = (searchData.value.year||'') + '采购需求转化.xls';
  showExport.value = true;
};
const transformationCancel=(id:string)=>{
  ElMessageBox.confirm('确定要取消吗?', '提示', {
    confirmButtonText: '是',
    cancelButtonText: '否',
    type: 'warning',
  }).then(()=>{
    transCancel(id).then(res=>{
      res.success&&ElMessage.success('操作成功')
    })
  })
}
function getYearArray() {
  const now = new Date();
  const currentYear = now.getFullYear();
  // 当前月份加2后的年度
  const futureYear = new Date(now.setMonth(now.getMonth() + 2)).getFullYear();
  // 去重并返回
  return [...new Set([currentYear, futureYear])];
}
const router = useRouter();
const toDetail = (row: any) => {
  if(row.status!=20&&row.status!=60){
    router.push({
      path: '/equipment_procurement/TransformationDetail',
      query: {
        id: row.id,
        processId:row.processId
      },
    });
  }
};
const addShow=ref(false)
const dialogData=ref(new SubmissionListBo([30]))
const year=ref<any>('')
const dialogTableData=ref<any>([])
const dialogTotal=ref<any>(0)
const dialogLoading=ref<any>(false)
const searchYears=getYearArray()
const orgOptions=ref([])
const brandList = ref<Array<BrandItem>>([]);
//型号
const modelList = ref<Array<string>>([]);
const selectedRows = ref<any>([])
const versions = ref<any>([])
const selectAll = ref(false)
const getVersion=()=>{
  fetchVersionListApi().then(res=>{
    res.success&&(versions.value=res.data)
  })
}
const handleSelectionChange = (selection: any) => {
  console.log(1,selection)
  selectedRows.value = selection
  selectAll.value = selection.length === tableData.value.length && tableData.value.length > 0
}
const openAdd=()=>{
  addShow.value=true
  dialogData.value=new SubmissionListBo([30])
  dialogTableData.value=[]
  dialogTotal.value=0
  dialogBtn()
}
const dialogApi=async ()=>{
  dialogLoading.value = true;
  // if(year.value){
  //   dialogData.value.yearList=[year.value]
  // }else{
  //   dialogData.value.yearList=[]
  // }
  const { data } = await requisitionQueryList(dialogData.value);
  dialogTableData.value = data.records;
  dialogTotal.value = data.total;
  loading.value = false;
}
const dialogBtn=()=>{
  dialogData.value.pageNum=1
  dialogApi()
}
const dialogReset = () => {
  dialogData.value = new SubmissionListBo([30]);
  dialogApi();
};
const dialogHandleSizeChange = (x: number) => {
  dialogData.value.pageSize = x;
  dialogApi();
};
const dialogHandleCurrentChange = (x: number) => {
  dialogData.value.pageNum = x;
  dialogApi();
};
const getDeptLists = async (p0?: null) => {
  const data = await getAllSalesPartition();
  orgOptions.value = data.data.map((res: any, index: any) => {
    res.value = res.id;
    res.label = res.deptName;
    return res;
  });
};
const toAdd=()=>{
  addShow.value=false;
  router.push({
    path:"/equipment_procurement/AddTransformation",
    query:{
      ids:JSON.stringify(selectedRows.value.map(i=>i.id))
    }
  })
}
</script>

<style scoped lang="scss">
:deep(.search-type .el-input-group__prepend) {
  width: 40%;
  padding: 0;
}
.page-header {
  padding: 20px 20px 0 20px;
  font-size: 28px;
  font-weight: bold;
  display: flex;
  align-items: center;
  .title {
    margin-right: 10px;
    font-size: 22px;
    font-weight: bold;
  }
}
.input-width {
  width: 240px;
}
.pagination-container {
  display: flex;
  justify-content: center;
  align-content: center;
  margin-top: 20px;
}
.link {
  color: blue;
  text-decoration: underline;
  cursor: pointer;
}
.fb{
  display: flex;
  justify-content: space-between;
  align-items:center;
}
.fc{
  display: flex;
  justify-content: center;
  align-items: center;
}
.w150px{
  width: 220px;
}
.add{
  font-weight: bold;
  //font-size: 15px;
}
.color{
  color: #FF0004;
}
.link {
  color: blue;
  text-decoration: underline;
  cursor: pointer;
}
.filter{
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}
</style>
<style>
.el-dialog__title{
  font-weight: bold !important;
}
</style>
