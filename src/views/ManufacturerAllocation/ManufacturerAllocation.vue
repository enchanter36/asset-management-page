<template>
  <div>

    <PageMain>
      <el-row>
        <el-col :span="18">
          <div class="flex align-content page-header">
            <div class="title">厂商分配比例</div>
          </div>
        </el-col>
        <el-col :span="6" align="right">
          <el-badge :value="badges" :offset="[-8, 5]">
            <el-button class="m-1" @click="drawerShow = true">筛选</el-button>
          </el-badge>
          <el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
        </el-col>
      </el-row>
      <el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
        <div class="drawer-body">
          <el-form class="form-box" label-position="top" label-width="auto">
            <el-form-item label="备产计划年度">
              <el-select class="w100" v-model="searchData.year" placeholder="备产计划年度">
                <el-option v-for="item in searchYears" :label="item" :value="item" :key="item"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="冰箱厂商">
              <el-select v-model="searchData.manufacturers" class="w100" filterable multiple collapse-tags-tooltip collapse-tags clearable placeholder="冰箱厂商">
                <el-option :label="item" :value="item" v-for="item of manufacturerList" :key="item" />
              </el-select>
            </el-form-item>
            <el-form-item label="规格型号">
              <el-select v-model="searchData.devSpecifications" filterable multiple collapse-tags-tooltip collapse-tags clearable class="w100" placeholder="规格型号">
                <el-option v-for="item in modelList" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
            <el-form-item label="版本">
              <el-select v-model="searchData.versions" multiple collapse-tags-tooltip collapse-tags class="w100" filterable clearable placeholder="版本">
                <el-option v-for="item in versions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
            <el-form-item label="品牌">
              <el-select v-model="searchData.brands" class="w100"  filterable multiple collapse-tags-tooltip collapse-tags clearable placeholder="品牌">
                <el-option v-for="item in brandList" :key="item.brand" :label="item.brand" :value="item.brand" />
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
    <PageMain>
      <el-table
          border
          :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
          :row-style="{ backgroundColor: '#F3F3E5' }"
          :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
          :data="tableData"
          style="width: 100%"
          v-loading="loading"
          max-height="calc(100vh - 1.2rem)"
      >
        <el-table-column show-overflow-tooltip fixed label="序号" width="80">
          <template #default="{$index}">
            {{(searchData.pageNum-1)*searchData.pageSize+$index+1}}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="year" label="备产年度" min-width="140" align="center"></el-table-column>
        <el-table-column show-overflow-tooltip prop="devSpecification" label="规格型号" min-width="160" align="center"></el-table-column>
        <el-table-column show-overflow-tooltip prop="version" label="版本" min-width="140" align="center"></el-table-column>
        <el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="140" align="center"></el-table-column>
        <el-table-column show-overflow-tooltip prop="manufacturer" label="冰箱厂商" min-width="140" align="center"></el-table-column>
        <el-table-column prop="winBidRatio" label="中标比例（%）" min-width="170" align="center" show-overflow-tooltip></el-table-column>
        <el-table-column prop="allocationRatio" label="分配比例（%）" min-width="170" align="center" show-overflow-tooltip></el-table-column>
        <el-table-column prop="deviationRatio" label="偏差比例（%）" min-width="170" align="center" show-overflow-tooltip></el-table-column>
        <el-table-column prop="demandNum" label="需求数量（台）" min-width="170" align="center" show-overflow-tooltip></el-table-column>
        <el-table-column prop="allocationNum" label="分配数量（台）" min-width="170" align="center" show-overflow-tooltip></el-table-column>
        <el-table-column prop="purchaseOrderNum" label="采购订单数量（台）" min-width="190" align="center" show-overflow-tooltip></el-table-column>
        <el-table-column prop="orderRatio" label="下单比例（%）" min-width="170" align="center" show-overflow-tooltip></el-table-column>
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

    <ExportModal
        v-if="showExport"
        :name="exportName"
        :query="query"
        :exportFuc="manufacturerAllocationExport"
        :modelValue="showExport"
        @deleteVisible="showExport = false"
    >
    </ExportModal>
  </div>
</template>

<script setup lang="ts" name="厂商分配比例">
import { useRouter } from 'vue-router';
import { getInvoiceList, invoiceExport } from '/@/api/cgsq';
import {getbrand, getManufacturer, getManufacturerId, getSpecification} from '/@/api/equipment_procurement';
import {fetchManufacturerListApi, fetchVersionListApi} from "/@/api/fridgeConfig";
import ManufacturerAllocationListBo from "/@/views/ManufacturerAllocation/bo/ManufacturerAllocationListBo";
import {manufacturerAllocationExport, queryManufacturerAllocationList} from "/@/api/PurchasingManagement";


const drawerShow = ref(false);
const searchYears=getYearArray()
const badges = computed(() => {
  let count = 0;
  if (searchData.value.invoiceState) count++;
  if (searchData.value.start) count++;
  if (searchData.value.manufacturerId) count++;
  if (searchData.value.virtuallyId) count++;
  return count ? count : '';
});

const tableData = ref([]);
//型号
const modelList = ref<Array<string>>([]);
const brandList = ref<Array<string>>([]);
const versions = ref<any>([])
//厂商
const manufacturerList = ref([]);
const searchData = ref<any>(new ManufacturerAllocationListBo);
const query = ref<any>(new ManufacturerAllocationListBo);
const exportName = ref<any>('');
const loading = ref(false);
const total = ref<number>(0);
const showExport = ref<boolean>(false);
const route = useRoute();
const userInfo = ref<any>({});

onMounted(() => {
  getFilter()
  selectBtn();
});
const getFilter=async ()=>{
  getVersion()
  const { data } = await fetchManufacturerListApi();
  manufacturerList.value = data;
  const { data:brand } = await getbrand();
  brandList.value = brand;
  const { data: spec } = await getSpecification();
  modelList.value = spec
}
const getVersion=()=>{
  fetchVersionListApi().then(res=>{
    res.success&&(versions.value=res.data)
  })
}
const selectApi = async () => {
  loading.value = true;
  const { data } = await queryManufacturerAllocationList(searchData.value);
  tableData.value = data.rows;
  total.value = data.total;
  loading.value = false;
};

const selectBtn = () => {
  searchData.value.pageNum = 1;
  selectApi();
  drawerShow.value = false;
};
function getYearArray() {
  const now = new Date();
  const currentYear = now.getFullYear();

  // 当前月份加2后的年度
  const futureYear = new Date(now.setMonth(now.getMonth() + 2)).getFullYear();
  console.log([...new Set([currentYear, futureYear])])
  // 去重并返回
  return [...new Set([currentYear, futureYear])];
}
const reset = () => {
  searchData.value = new ManufacturerAllocationListBo();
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
  query.value = JSON.parse(JSON.stringify(searchData.value));
  //@ts-ignore
  delete query.value.pageSize;
  //@ts-ignore
  delete query.value.pageNum;
  exportName.value = '今麦郎厂商分配比例.xls';
  showExport.value = true;
};
</script>

<style scoped>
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
  width: 200px;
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
.ss {
  width: 160px !important;
  background: #fffbfb !important;
}
</style>
