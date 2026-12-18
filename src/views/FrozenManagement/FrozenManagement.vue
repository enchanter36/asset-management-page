<template>
  <div>
    <div class="flex align-content page-header">
      <div class="title">冰冻管理报表</div>
    </div>
    <PageMain>
      <el-row>
        <el-col :span="18">
          <el-radio-group v-model="searchData.type" @change="typeChange" size="large">
            <el-radio-button :value="2">
              <template #default>
                <div class="fc">
                  <span>冰冻率</span>
                  <el-tooltip
                      effect="dark"
                      content="上架台数/应上架台数"
                      placement="top"
                  >
                    <el-icon class="ml5" :size="14" :color="searchData.type==2?'#ffffff':'#9C9A97'">
                      <QuestionFilled />
                    </el-icon>
                  </el-tooltip>
                </div>
              </template>
            </el-radio-button>
            <el-radio-button :value="1">
              <template #default>
                <div class="fc">
                  <span>上架台数</span>
                  <el-tooltip
                      effect="dark"
                      content="本月有该品牌的冰箱数量"
                      placement="top"
                  >
                  <el-icon class="ml5" :size="14" :color="searchData.type==1?'#ffffff':'#9C9A97'">
                    <QuestionFilled />
                  </el-icon>
                  </el-tooltip>
                </div>
              </template>
            </el-radio-button>
            <el-radio-button :value="5">
              <template #default>
                <div class="fc">
                  <span>台均排面数</span>
                  <el-tooltip
                      effect="dark"
                      content="设备上架条码平均排面"
                      placement="top"
                  >
                    <el-icon class="ml5" :size="14" :color="searchData.type==5?'#ffffff':'#9C9A97'">
                      <QuestionFilled />
                    </el-icon>
                  </el-tooltip>
                </div>
              </template>
            </el-radio-button>
            <el-radio-button label="台均排面占比" :value="4">
              <template #default>
                <div class="fc">
                  <span>台均排面占比</span>
                  <el-tooltip
                      effect="dark"
                      content="设备上架条码平均纯度"
                      placement="top"
                  >
                    <el-icon class="ml5" :size="14" :color="searchData.type==4?'#ffffff':'#9C9A97'">
                      <QuestionFilled />
                    </el-icon>
                  </el-tooltip>
                </div>
              </template>
            </el-radio-button>
            <el-radio-button :value="3">
              <template #default>
                <div class="fc">
                  <span>台均条码数</span>
                  <el-tooltip
                      effect="dark"
                      content="设备上架平均条码数"
                      placement="top"
                  >
                    <el-icon class="ml5" :size="14" :color="searchData.type==3?'#ffffff':'#9C9A97'">
                      <QuestionFilled />
                    </el-icon>
                  </el-tooltip>
                </div>
              </template>
            </el-radio-button>
          </el-radio-group>
        </el-col>
        <el-col :span="6" align="right">
          <el-badge :value="badges" :offset="[-8, 5]">
            <el-button class="m-1" @click="drawerShow = true">筛选</el-button>
          </el-badge>
          <el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
        </el-col>
      </el-row>
      <el-row>
        <div class="danwei" v-if="searchData.type==2">列表单位：%</div>
        <div class="danwei" v-else-if="searchData.type==1">列表单位：台</div>
        <div class="danwei" v-else-if="searchData.type==5">列表单位：个</div>
        <div class="danwei" v-else-if="searchData.type==4">列表单位：%</div>
        <div class="danwei" v-else-if="searchData.type==3">列表单位：个</div>
      </el-row>
      <el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
        <div class="drawer-body">
          <el-form class="form-box" label-position="top" label-width="auto">
            <el-form-item label="组织">
              <el-select v-model="searchData.level">
                 <el-option label="战区" :value="2"></el-option>
                 <el-option label="大区" :value="3"></el-option>
                 <el-option label="营业部" :value="4"></el-option>
                 <el-option label="营业所" :value="5"></el-option>
                 <el-option label="业代" :value="6"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="月份">
              <el-date-picker
                  v-model="searchData.month"
                  style="width: 100%"
                  type="month"
                  size="normal"
                  :disabled-date="disableCurrent"
                  value-format="YYYY-MM"
                  format="YYYY年MM月"
                  placeholder="日历月"
                  :clearable="false"
                  :editable="false"
              />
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
          max-height="calc(100vh - 250px)"
      >
        <el-table-column show-overflow-tooltip prop="regionName" label="战区" align="center" width="140" v-if="show1" fixed="left"></el-table-column>
        <el-table-column show-overflow-tooltip prop="partitionName" label="大区" width="140" align="center" v-if="show2" fixed="left"></el-table-column>
        <el-table-column show-overflow-tooltip prop="departmentName" label="营业部" width="140" align="center" v-if="show3" fixed="left"></el-table-column>
        <el-table-column show-overflow-tooltip prop="officeName" label="营业所" width="140" align="center" v-if="show4" fixed="left"></el-table-column>
        <el-table-column show-overflow-tooltip prop="businessAgentName" label="业代" width="100" align="center" v-if="show5" fixed="left"></el-table-column>
        <el-table-column show-overflow-tooltip prop="shouldGroundingNum" label="应上架(台)" width="130" align="center"></el-table-column>
        <el-table-column
            v-for="item in titles"
            show-overflow-tooltip
            :width="item.length>7?180:150"
            :key="item"
            :prop="item.prop"
            :label="item.label"
            align="center">
        <template #default="{row}">
          <div>{{row.data[item.prop]}}</div>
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

    <ExportModal
        v-if="showExport"
        :name="exportName"
        :query="query"
        :exportFuc="frozenExport"
        :modelValue="showExport"
        @deleteVisible="showExport = false"
    >
    </ExportModal>
  </div>
</template>

<script setup lang="ts" name="冰冻管理报表">
import { useRouter } from 'vue-router';
import { getInvoiceList, invoiceExport } from '/@/api/cgsq';
import {QuestionFilled, Search} from '@element-plus/icons-vue';
import { getManufacturer, getManufacturerId } from '/@/api/equipment_procurement';
import { CascaderProps } from 'element-plus';
import { getDeptList, getDeptTree, getEByRegionId } from '/@/api/relocation';
import dayjs from "dayjs";
import {frozenList, frozenTitles,frozenExport} from "/@/api/Frozen";

const drawerShow = ref(false);
const show1 = ref(false);
const show2 = ref(false);
const show3 = ref(false);
const show4 = ref(false);
const show5 = ref(false);
const orgId = ref<Array<number>>([]);
const badges = computed(() => {
  let count = 0;
  if (searchData.value.invoiceState) count++;
  if (searchData.value.start) count++;
  if (searchData.value.manufacturerId) count++;
  if (searchData.value.virtuallyId) count++;
  if (orgId.value && orgId.value.length > 0) count++;
  return count ? count : '';
});
const invoiceStateOptions = ref([
  {
    value: 1,
    label: '已发货',
  },
  {
    value: 2,
    label: '已到货',
  },
]);
const startOptions = ref([
  {
    value: 3,
    label: '近3天',
  },
  {
    value: 7,
    label: '近7天',
  },
  {
    value: 30,
    label: '近30天',
  },
]);
const tableData = ref([]);
//厂商
const query = ref({
  searchKey: '',
  searchType: 1,
  manufacturerId: null,
  virtuallyId: null,
  invoiceState: '',
  start: '',
  pageSize: 20,
  pageNum: 1,
  type: 1,
});
const searchData = ref<any>({
  month: new Date().getFullYear()+'-'+((new Date().getMonth()+1+'').padStart(2, '0')),
  type: 2,
  level:2,
  deptId: null,
  pageSize: 20,
  pageNum: 1,

});
const exportName = ref<any>('');
const loading = ref(false);
const total = ref<number>(0);
const showExport = ref<boolean>(false);
const route = useRoute();
const userInfo = ref<any>({});
const options = ref([]);
const titles=ref([])
const disableCurrent = (time: any) => {
  return time.getTime() > dayjs().subtract(1, 'day');
};
const props: CascaderProps = {
  // lazy: true,
  checkStrictly: true,
  label: 'label',
  value: 'value',
};
onBeforeMount(async () => {
  userInfo.value = JSON.parse(localStorage.getItem('system-management-page:userInfo'));
});
onMounted(() => {
  console.log('searchData.month', searchData.value.month)
  if(route.query?.title == '经营风险')  {
    searchData.value.month = route.query?.month
  }

  selectBtn();
  let param = null;
  if (userInfo.value.deptLevel == 1 || userInfo.value.deptLevel == 2) {
    param = null;
  } else {
    param = userInfo.value.deptId;
  }
  getDeptTree(param).then((res) => {
    if (res.data) {
      options.value = res.data;
    }
  });
});
const selectApi = async () => {
  loading.value = true;
  if (orgId.value.length > 0) {
    searchData.value.deptId = orgId.value[orgId.value.length - 1];
  } else {
    searchData.value.deptId = null;
  }
  frozenTitles({month:searchData.value.month,type:searchData.value.type}).then(res=>{
    if(res.success){
      titles.value=res.data
    }

  })
  const { data } = await frozenList(searchData.value);
  tableData.value = data.rows;
  total.value = data.total;
  loading.value = false;
  show1.value=false
  show2.value=false
  show3.value=false
  show4.value=false
  show5.value=false
  if(searchData.value.level==2){
    show1.value=true
  }else if(searchData.value.level==3){
    show1.value=true
    show2.value=true
  }else if(searchData.value.level==4){
    show1.value=true
    show2.value=true
    show3.value=true
  }else if(searchData.value.level==5){
    show1.value=true
    show2.value=true
    show3.value=true
    show4.value=true
  }else if(searchData.value.level==6){
    show1.value=true
    show2.value=true
    show3.value=true
    show4.value=true
    show5.value=true
  }
};

const selectBtn = () => {
  searchData.value.pageNum = 1;
  selectApi();
  drawerShow.value = false;
};
const reset = () => {
  searchData.value = Object.assign(searchData.value,{
    month: new Date().getFullYear()+'-'+((new Date().getMonth()+1+'').padStart(2, '0')),
    deptId: null,
    level:2,
    pageSize: 20,
    pageNum: 1,
  });
  orgId.value = [];
  selectApi();
};
const typeChange=()=>{
  selectBtn()
}
const handleSizeChange = (x: number) => {

  searchData.value.pageSize = x;
 firstPage()
};
const handleCurrentChange = (x: number) => {
  console.log(12)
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

  exportName.value = '今麦郎' + searchData.value.month + '冰冻管理报表.xls';
  showExport.value = true;
};
const router = useRouter();


</script>

<style scoped lang="scss">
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

.fc{
  display: flex;
  justify-content: center;
  align-content: center;
}
.ml5{
  margin-left: 5px;
}
.danwei{
  font-size: 18px;
  margin-left: 2px;
}
</style>
