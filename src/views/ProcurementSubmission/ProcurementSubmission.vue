<template>
  <div>
    <div class="fb">
      <div class="flex align-content page-header">
        <div class="title">采购需求提报</div>
        <el-button type="primary" :icon="Plus" @click="openAdd" v-if="userInfo.roleIds.includes(1)||userInfo.roleIds.includes(13)||userInfo.roleIds.includes(14)">新增</el-button>
      </div>
      <PageMain>
        <el-badge :value="badges" :offset="[-8, 5]">
              <el-button class="m-1" @click="drawerShow = true">筛选</el-button>
        </el-badge>
        <el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>

        <el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="20%" class="drawer-box" :modal="false">
          <div class="drawer-body">
            <el-form class="form-box" label-position="top" label-width="auto">
              <el-form-item label="申请单号">
                <el-input v-model="searchData.code" placeholder="请输入申请单号" maxlength="50" clearable></el-input>
              </el-form-item>
              <el-form-item label="转化单号">
                <el-input v-model="searchData.transformOrderCode" placeholder="请输入转化单号" maxlength="50" clearable></el-input>

              </el-form-item>
              <el-form-item label="选择大区">
                <el-select v-model="searchData.partitionIdList" :disabled="userInfo.roleIds.includes(13)" class="w100" filterable multiple clearable collapse-tags collapse-tags-tooltip placeholder="选择大区">
                  <el-option v-for="item in orgOptions" :key="item.value" :label="item.label" :value="item.id" />
                </el-select>
              </el-form-item>
              <el-form-item label="单据状态">
                <el-select v-model="searchData.statusList" class="w100" multiple clearable collapse-tags collapse-tags-tooltip placeholder="请选择单据状态">
                  <el-option v-for="item in ProcurementTransStatusEnum.enumOptionList" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="年度">
                <el-select v-model="year" class="w100" filterable clearable placeholder="年度">
                  <el-option v-for="item in searchYears" :label="item" :value="item" :key="item"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="规格型号">
                <el-select v-model="searchData.devSpecificationList" filterable class="w100" multiple collapse-tags collapse-tags-tooltip clearable placeholder="规格型号">
                  <el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
              <el-form-item label="品牌">
                <el-select v-model="searchData.brandList" class="w100" filterable multiple collapse-tags-tooltip collapse-tags clearable placeholder="品牌">
                  <el-option v-for="item in searchBrandList" :key="item" :label="item" :value="item" />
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
        <el-table-column show-overflow-tooltip fixed label="序号" width="80">
          <template #default="{$index}">
            {{(searchData.pageNum-1)*searchData.pageSize+$index+1}}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="code" label="申请单号" width="180" align="center"></el-table-column>
        <el-table-column show-overflow-tooltip prop="statusName" label="申请状态" width="130" align="center">
          <template #default="{ row }">
            {{ isLine(row.statusName) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="regionName" label="大区" width="140" align="center">
          <template #default="{ row }">
            {{ isLine(row.partitionName) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="year" label="年度" width="140" align="center">
          <template #default="{ row }">
            {{ isLine(row.year) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="devSpecification" label="规格型号" width="140" align="center">
          <template #default="{ row }">
            {{ isLine(row.devSpecification) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="version" label="版本" width="100" align="center">
          <template #default="{ row }">
            {{ isLine(row.version) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="brand" label="品牌" width="100" align="center">
          <template #default="{ row }">
            {{ isLine(row.brand) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="num" label="数量（台）" width="150" align="center">
          <template #default="{ row }">
            {{ isLine(row.num) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="sendOutNum" label="发货申请数量（台）" min-width="220" align="center">
          <template #default="{ row }">
            {{ isLine(row.sendOutNum) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="checkAndAcceptNum" label="验收完成数量（台）" min-width="220" align="center">
          <template #default="{ row }">
            {{ isLine(row.checkAndAcceptNum) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="checkAndAcceptNum" label="审批流" min-width="150" align="center">
          <template #default="{ row }">
            <div class="link" @click="openHistory(row)">点击查看</div>
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="createByName" label="申请人" min-width="160" align="center">
          <template #default="{ row }">
            {{ isLine(row.createByName) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="createAt" label="创建时间" min-width="180" align="center">
          <template #default="{ row }">
            {{ isLine(row.createAt) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="approveCompleteTime" label="审批完成时间" min-width="180" align="center">
          <template #default="{ row }">
            {{ isLine(row.approveCompleteTime) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="updateAt" label="数据更新时间" min-width="180" align="center">
          <template #default="{ row }">
            {{ isLine(row.updateAt) }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="transformOrderCode" label="转化单单号" min-width="180" align="center">
          <template #default="{ row }">
            {{ isLine(row.transformOrderCode) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" fixed="right" align="center">
          <template #default="{row}">
            <div class="link" @click="openEdit(row)" v-if="userInfo.roleIds.includes(1)||userInfo.roleIds.includes(13)||userInfo.roleIds.includes(14)">编辑</div>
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
          :exportFuc="requisitionExport"
          :modelValue="showExport"
          @deleteVisible="showExport = false"
      >
      </ExportModal>
    </div>
    <el-dialog
        v-model="addShow"
        width="45%"
        title="新建采购需求提报"
        append-to-body
        destroy-on-close
        @close="addShow=false"
    >
      <div class="a">
        <el-form
            ref="addFormRef"
            :model="addBo"
            :rules="addRules"
        >
          <div class="add">
            <div class="fs">
              1、大区：
              <el-form-item prop="partitionId">
                <el-select class="w150px" v-model="addBo.partitionId" filterable placeholder="大区" @change="partitionChange">
                  <el-option v-for="item in addPartitions" :key="item.id" :label="item.deptName" :value="item.id" />
                </el-select>
              </el-form-item>

            </div>
            <div class="fs mt-15px">
              2、年度：
              <el-form-item prop="year">
                <el-select class="w150px" v-model="addBo.year" placeholder="年度">
                  <el-option v-for="item in addYears" :label="item" :value="item" :key="item"></el-option>
                </el-select>
              </el-form-item>

            </div>
            <div class="fb">
              <div class="fs mt-15px">3、需求计划   合计 <span class="color"></span>{{addBo.subList.reduce((total,item)=>{return total+item.num},0)}}台</div>
              <div class="color fs cursor-pointer" @click="addBo.subList.push(new SubListBo())">
                <el-icon color="#FF0004" size="14" class="mr-2px"><Plus></Plus></el-icon>
                <div>添加</div>
              </div>
            </div>

          </div>
          <el-table
              border
              :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '14px', }"
              :row-style="{ backgroundColor: '#F3F3E5' }"
              :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '14px', fontWeight: 'bold', color: '#333333' }"
              :data="addBo.subList"
              style="width: 100%; overflow-x: auto; text-align: center;margin-top: 20px"
              max-height="300px"
          >
            <el-table-column type="index" label="序号" min-width="80" show-overflow-tooltip align="center"></el-table-column>
            <el-table-column label="规格型号" prop="" min-width="150"  align="center">
              <template #default="{row,$index}">
                <el-form-item
                    :prop="`subList[${$index}].devSpecification`"
                    :rules="subListRules.devSpecification"
                    style="margin-bottom: 0;"
                >
                  <el-select v-model="row.devSpecification" @change="devSpecificationChange($event,row)" clearable placeholder="请选择规格型号" filterable>
                    <el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
                  </el-select>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="品牌" prop="" min-width="150" align="center">
              <template #default="{row,$index}">
                <el-form-item
                    :prop="`subList[${$index}].brand`"
                    :rules="subListRules.brand"
                    style="margin-bottom: 0;"
                >
                  <el-select v-model="row.brand" :disabled="!row.devSpecification" clearable placeholder="品牌" @change="getVersion(row)">
                    <el-option v-for="item in brandList" :key="item" :label="item" :value="item" />
                  </el-select>
                </el-form-item>

              </template>
            </el-table-column>
            <el-table-column label="版本" prop="" min-width="150"  align="center">
              <template #default="{row,$index}">
                <el-form-item
                    :prop="`subList[${$index}].version`"
                    :rules="subListRules.version"
                    style="margin-bottom: 0;"
                >
                  <el-select v-model="row.version" clearable placeholder="版本">
                    <el-option v-for="item in row.versions" :key="item" :label="item" :value="item" />
                  </el-select>
                </el-form-item>

              </template>
            </el-table-column>
            <el-table-column label="数量" prop="" min-width="140" align="center">
              <template #header>
                <div>数量 <span class="color">(≥5台)</span></div>
              </template>
              <template #default="{row,$index}">
                <el-form-item
                    :prop="`subList[${$index}].num`"
                    :rules="subListRules.num"
                    style="margin-bottom: 0;"
                >
                  <el-input-number class="w100" v-model="row.num" :min="5" controls-position="right"></el-input-number>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column prop="" label="" min-width="80" align="center">
              <template #default="{$index}">
                <el-icon class="cursor-pointer" @click="addBo.subList.splice($index,1)" size="16"  color="#AAADB4"><Delete></Delete></el-icon>
              </template>
            </el-table-column>

          </el-table>
          <div class="fc mt-30px">
            <el-button @click="addShow=false">取消</el-button>
            <el-button type="primary" class="ml-10px" @click="addSubmit">提交</el-button>
          </div>
        </el-form>
      </div>

    </el-dialog>
    <el-dialog
        v-model="editShow"
        width="35%"
        title="采购需求提报-编辑"
        append-to-body
        destroy-on-close
        @close="editShow=false"
    >
      <div class="fs">
        <div class="w50">申请单号: {{editBo.code}}</div>
        <div class="w50">大区: {{editBo.partitionName}}</div>
      </div>
      <div class="fs mt-15px">
        <div class="w50">申请状态: {{editBo.statusName}}</div>
        <div class="w50">年度: {{editBo.year}}</div>
      </div>
      <div class="fs mt-15px">
        <div class="w50">品牌: {{editBo.brand}}</div>
        <div class="w50">规格型号: {{editBo.devSpecification}}</div>
      </div>
      <div class="fs mt-15px">
        <div class="w50">版本: {{editBo.version}}</div>
      </div>
      <div class="fs mt-15px">
        数量:
        <el-input-number
            class="select-width ml-10px"
            controls-position="right"
            :min="0"
            v-model="num"
            v-if="numEdit"
        >
        </el-input-number>
        <div v-else> {{editBo.num}}</div>
        <el-select class="w150px ml-10px" v-model="partitionId" placeholder="选择交换大区" @change="exchange" v-if="numEdit&&editBo.status==50">
          <el-option v-for="item in partitions" :label="item.deptName" :value="item.id" :key="item.id"></el-option>
        </el-select>
        <div v-if="editBo.status==30||(editBo.status==50&&(userInfo.roleIds.includes(1)||userInfo.roleIds.includes(14)))">
<!--          <div class="link ml-10px" v-if="numEdit" @click="saveNum">保存</div>-->
          <div class="link ml-10px" v-if="!numEdit" @click="numEdit=true;num=editBo.num">编辑</div>
        </div>

      </div>
      <div class="fcg mt-60px">
        <el-button type="info" @click="editShow=false">关闭</el-button>
        <el-button type="warning" v-if="editBo.status==10" @click="cancel(editBo.id,60)">取消申请</el-button>
        <el-button type="danger" v-if="editBo.status==30&&(userInfo.roleIds.includes(1)||userInfo.roleIds.includes(13)||userInfo.roleIds.includes(14))" @click="cancel(editBo.id,70)">作废申请</el-button>
        <el-button type="primary" v-if="numEdit" @click="saveNum">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog v-model="historyVisible" title="审批详情" width="35%" align-center class="dialog-liucheng">
      <div class="row-box">
        <div class="text">单号:{{ selectRow.code }}</div>
        <div class="text mb-20px mt-5px">状态:{{ selectRow.statusName}}</div>
        <el-timeline>
          <el-timeline-item
              v-for="(activity, index) in histories"
              :key="index"
              :class="activity.status != '2' ? 'timeline-item' : 'timeline-item-succeed'"
          >
            {{ activity.approveUserName }}
            <div style="display: flex; justify-content: space-between;">
              <div>
                <div class="mt-2 status">{{ ApprovalStatusEnum.Status[activity.status]||'未知状态' }}</div>
              </div>
              <div v-if="activity.time" :class="activity.duration > 86400 ? 'time-color' : ''">
                {{ activity.time }} <span v-if="activity.step !== 1">{{ '(审批时长: ' + getTime(activity.duration) + ')' }}</span>
              </div>

            </div>
            <div v-if="activity.remark && activity.status !== 1" class="remark">审批意见：{{ activity.remark }}</div>
            <template #dot>
              <img class="img" src="../ApprovalCenter/img/jml.png">
              <img v-if="activity.status == '2'" src="../ApprovalCenter/img/icon_pass.png" class="icon">
            </template>
          </el-timeline-item>
        </el-timeline>
      </div>
    </el-dialog>

  </div>
</template>

<script setup lang="ts" name="采购需求提报">
import PurchaseOrderPo from '/@/views/PurchaseOrder/bo/PurchaseOrderPo';
import AmsPurchasingOrderVo from '/@/views/PurchaseOrder/bo/AmsPurchasingOrderVo';
import ProcurementTransStatusEnum from "/@/dictionaries/ProcurementTransStatusEnum";

import {
  getbrand,
  getOrder,
  orderExport,
  getSpecification,
} from '/@/api/equipment_procurement';
import BrandItem from '/@/views/PurchaseOrder/bo/BrandItem';
import { useRouter } from 'vue-router';
import {Local} from "/@/utils/storage";
import {Plus,Delete} from "@element-plus/icons-vue";
import SubmissionSubmitBo from "/@/views/ProcurementSubmission/bo/SubmissionSubmitBo";
import {
  getAllSalesPartition,
  requisitionChangeNum,
  requisitionCreate, requisitionDetailByPid,
  requisitionExport, requisitionFetchRegion, requisitionFetchVersion,
  requisitionQueryList,
  requisitionSearchYearList, requisitionUpdateStatus,
  requisitionYearList
} from "/@/api/procurement";
import SubmissionListBo from "/@/views/ProcurementSubmission/bo/SubmissionListBo";
import SubListBo from "/@/views/ProcurementSubmission/bo/SubListBo";
import {ElMessage, ElMessageBox} from "element-plus";
import ProcurementTransSubmitBo from "/@/views/ProcurementTransformation/bo/ProcurementTransSubmitBo";
import {getDeptList} from "/@/api/relocation";
import ApprovalStatusEnum from "../../dictionaries/ApprovalStatusEnum";
import {getAllSalesRegion} from "/@/api/common";
import {partitionInfoListByRegionId} from "/@/api/cannibalize";
import {configControllerAmsConfigBrand} from "/@/api/PurchasingManagement";


const userInfo = Local.get('userInfo');
const drawerShow = ref(false);
//获取筛选品牌
const searchBrandList = ref<Array<BrandItem>>([]);
//品牌
const brandList = ref<Array<BrandItem>>([]);
//型号
const modelList = ref<Array<string>>([]);
//导出表格名称
const exportName = ref<string>('');
const tableData = ref<Array<AmsPurchasingOrderVo>>([]);
const searchData = ref<SubmissionListBo>(new SubmissionListBo());
const showExport = ref<boolean>(false);
const loading = ref<boolean>(false);
const total = ref<number>(0);
const addShow = ref<Boolean>(false);
const addBo=ref(new SubmissionSubmitBo())
const addYears=ref([])
const searchYears=getYearArray()
const partitions=ref([])
const route = useRoute();
const year=ref<any>('')
const historyVisible=ref(false)
const selectRow=ref({})
const num=ref(5)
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
  if(userInfo.roleIds.includes(13)){
    searchData.value.regionIdList=[userInfo.regionId]
  }
  if(route.query.code&&typeof route.query.code=='string'){
    searchData.value.transformOrderCode=route.query.code
  }
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();
  year.value = currentMonth + 2 > 12 ? currentYear + 1 : currentYear;
  getDeptLists()
  await selectBtn();
  // const { data } = await getbrand(1);
  // brandList.value = data;
  const { data: spec } = await getSpecification(1);
  modelList.value = spec
  requisitionYearList().then(res=>res.success&&(addYears.value=res.data))
  // requisitionSearchYearList().then(res=>res.success&&(searchYears.value=res.data))
  getsearchBrandList()

});
const orgOptions=ref([])
const getDeptLists = async (p0?: null) => {
  const data = await getAllSalesPartition();
  orgOptions.value = data.data.map((res: any, index: any) => {
    res.value = res.id;
    res.label = res.deptName;
    return res;
  });
};
const partitionChange=(e:any)=>{
  if(userInfo.roleIds.includes(1)||userInfo.roleIds.includes(14)){
    if(e){
      const item=addPartitions.value.find(i=>i.id==e)
      if(item){
        addBo.value.regionId=item.parentId
      }else{
        addBo.value.regionId=null
      }
    }else{
      addBo.value.regionId=null
    }
  }

}
const exchange=(e)=>{
  if(e){
    const item=partitions.value.find(i=>i.id==e)
    if(item){
      regionId.value=item.parentId
    }else{
      regionId.value=null
    }
  }else{
    regionId.value=null
  }
}
const devSpecificationChange=(e:any,row:any)=>{
  if(e){
    const params = {
      reportFlag: 1,
      devSpecification: e
    }
    configControllerAmsConfigBrand(params).then(res=>{
      if(res.success){
        brandList.value=res.data
      }
    })
  }else{
    row.brand=null
  }

}
const getsearchBrandList = () => {
  const params = {
     
    }
  configControllerAmsConfigBrand(params).then(res=>{
      if(res.success){
        searchBrandList.value=res.data
      }
    })
  
}
const brandChange = (e: any) => {
  console.log(e);
  const arr = brandList.value.filter((x: BrandItem) => {
    return x.brand == e;
  });
  if (arr.length > 0) {
    modelList.value = arr[0].specifications;
  }
  searchData.value.devSpecification = null;
};
const selectApi = async () => {
  loading.value = true;
  if(year.value){
    searchData.value.yearList=[year.value]
  }else{
    searchData.value.yearList=[]
  }
  const { data } = await requisitionQueryList(searchData.value);
  tableData.value = data.records;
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
          key !== 'yearList'
      ) {
        console.log(key,searchData.value[key],'key')
        nonEmptyCount++;
      }
    }
  }
  if(year.value){
    nonEmptyCount++;
  }
  return nonEmptyCount;
});
const reset = () => {
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();
  year.value = currentMonth + 2 > 12 ? currentYear + 1 : currentYear;
  searchData.value = new SubmissionListBo();
  if(userInfo.roleIds.includes(13)){
    searchData.value.regionIdList=[userInfo.regionId]
  }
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
const addSubmit=async ()=>{
  await addFormRef.value.validate()
  requisitionCreate(addBo.value).then(res=>{
    if(res.success){
      ElMessage.success('添加成功')
      addShow.value=false
      selectApi()
    }
  })
}
const editBo=ref<any>({})
const editShow=ref(false)
const numEdit=ref(false)
const regionId=ref<any>('')
const partitionId=ref('')
const openEdit=(row:any)=>{
  editBo.value=Object.assign({},row);
  editShow.value=true
  regionId.value=''
  partitionId.value=''
  num.value=editBo.value.num
  numEdit.value=false
  // requisitionFetchRegion(row.regionId).then(res=>res.success&&(regions.value=res.data))
  requisitionFetchRegion(row.partitionId).then(res=>res.success&&(partitions.value=res.data))
}
const cancel=(id:string,status:number)=>{
  ElMessageBox.confirm(`确定要${status==60?'取消':'作废'}吗`,'提示',{
    confirmButtonText: '是',
    cancelButtonText: '否',
    type: 'warning',
  }).then(()=>{
    requisitionUpdateStatus(id,status).then(res=>{
      if(res.success){
        ElMessage.success('操作成功')
        editShow.value=false
        selectApi()
      }
    })
  })
}
const saveNum=()=>{
  requisitionChangeNum({id:editBo.value.id,num:num.value,regionId:regionId.value,partitionId:partitionId.value}).then(res=>{
    if(res.success){
      ElMessage.success('保存成功')
      editBo.value.num=num.value
      numEdit.value=false
      editShow.value=false
      selectApi()
    }
  })
}
const getVersion=(row:any)=>{
  if(row.devSpecification&&row.brand){
    requisitionFetchVersion(row.brand,row.devSpecification).then(res=>{
      if(res.success){
        row.versions=res.data
      }
    })
  }
}
const clickExport = () => {
  if(total.value>30000){
    ElMessage.warning('最多导出30000条，请联系系统人员')
    return
  }
  exportName.value = (year.value?year.value:'') + '采购需求提报.xls';
  showExport.value = true;
};
const router = useRouter();
const toDetail = (row: AmsPurchasingOrderVo) => {
  localStorage.setItem('invoiceItem', JSON.stringify(row));
  router.push({
    path: '/equipment_procurement/purchase-detail',
    query: {
      id: row.id,
      assetCode: row.assetCode,
      orderNum: row.orderNum,
    },
  });
};
const histories=ref([])
const openHistory=(row:any)=>{
  selectRow.value=row;
  historyVisible.value=true;
  requisitionDetailByPid(row.processId).then(res=>{
    res.success&&(histories.value=res.data.approveHistories||[])

  })
}
const addPartitions=ref([])
const openAdd=()=>{
  addShow.value=true;
  addBo.value=new SubmissionSubmitBo()

  if(userInfo.roleIds.includes(13)){
    partitionInfoListByRegionId({regionId:userInfo.regionId}).then(res=>{
      if(res.success){
        addPartitions.value=res.data.map(i=>{
          return {
            id:i.deptId,
            deptName:i.deptName
          }
        })
        if(addPartitions.value.length==1){
          addBo.value.partitionId=addPartitions.value[0].id
        }
      }
    })
    addBo.value.regionId=userInfo.regionId
  }else{
    getAllSalesPartition().then(res=>{
      if(res.success){
        addPartitions.value=res.data
      }
    })
  }
}
const addFormRef = ref()

// 验证规则
const addRules = reactive({
  partitionId: [
    { required: true, message: '请选择大区', trigger: 'change' }
  ],
  year: [
    { required: true, message: '请选择年度', trigger: 'change' }
  ],
  subList: [
    {
      validator: (rule:any, value:any, callback:any) => {
        if (!value || value.length === 0) {
          callback(new Error('请至少添加一条需求计划'))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ]
})

// 子项验证规则
const subListRules = reactive({
  devSpecification: [
    { required: true, message: '请选择规格型号', trigger: 'change' }
  ],
  brand: [
    { required: true, message: '请选择品牌', trigger: 'change' }
  ],
  version: [
    { required: true, message: '请选择版本', trigger: 'change' }
  ],
  num: [
    { required: true, message: '请输入数量', trigger: 'blur' },
    {
      validator: (rule:any, value:any, callback:any) => {
        if (value < 5) {
          callback(new Error('单行数量必须≥5'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
})
function getYearArray() {
  const now = new Date();
  const currentYear = now.getFullYear();

  // 当前月份加2后的年度
  const futureYear = new Date(now.setMonth(now.getMonth() + 2)).getFullYear();
  console.log([...new Set([currentYear, futureYear])])
  // 去重并返回
  return [...new Set([currentYear, futureYear])];
}
const getTime = (val: any) => {
  // return dayjs.duration(val, 'seconds').format('HH:mm:ss');
  let h = parseInt(val / 60 / 60);
  let m = parseInt((val / 60) % 60);
  let s = parseInt(val % 60);
  //三元表达式 补零 如果小于10 则在前边进行补零 如果大于10 则不需要补零
  h = h < 10 ? '0' + h : h;
  m = m < 10 ? '0' + m : m;
  s = s < 10 ? '0' + s : s;
  // console.log('小时',  `${h}:${m}:${s}`)
  return `${h}:${m}:${s}`;
};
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
.input-width {
  width: 240px;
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
.fc{
  display: flex;
  justify-content: center;
  align-items: center;
}
.fcg{
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}
.fs{
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.link {
  color: blue;
  text-decoration: underline;
  cursor: pointer;
}
.w50{
  width: 50%;
}
.a{
  :deep(.cell){
    overflow: visible !important;
    padding-bottom: 10px;
  }
}
.timeline-item-succeed {
  :deep(.el-timeline-item__tail) {
    // background: #438e94;
    border-left: 2px solid rgba(190, 10, 10, 1) !important;
  }
  .img {
    width: 100%;
    border-radius: 50%;
    border: 2px solid rgba(190, 10, 10, 1);
  }
}
.timeline-item {
  :deep(.el-timeline-item__tail) {
    // background: #438e94;
    border-left: 2px solid #e8e8e8 !important;
  }
  .img {
    width: 100%;
    border-radius: 50%;
    border: none;
  }
}
:deep(.el-timeline-item__dot) {
  position: absolute;
  left: -15px;
  height: 40px;
  width: 40px;
}
:deep(.el-timeline-item__dot .icon) {
  position: absolute;
  height: 15px;
  width: 15px;
  left: 26px;
  top: 28px;
}
:deep .el-timeline-item__wrapper {
  padding-left: 40px !important;
}
:deep .el-drawer.rtl {
  position: fixed !important;
  height: calc(100% - 135px) !important;
  top: 135px !important;
  right: 0;
}
</style>
<style>
.el-dialog__title{
  font-weight: bold !important;
}
</style>
