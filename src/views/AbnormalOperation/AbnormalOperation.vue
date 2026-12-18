<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">经营异常管理</div>
		</div>
		<div class="ml10 mt20 fbc">
			<div class="fs">
				<DeptSelector
					v-model="searchData.deptId"
					@change="deptChange"
					:initial-org-id="searchDeptData.deptId"
					:level="searchDeptData.deptLevel"
          			:first-place-holder="searchDeptData.deptName"
					direction="row"
				></DeptSelector>
				<el-button type="primary" class="ml10" @click="selectBtn">查询</el-button>
				<el-button type="info" @click="reset">重置</el-button>
			</div>
			<el-button class="mr20" @click="expand = !expand" style="background-color: #f7f7ef">
				<el-icon size="18"><Expand /></el-icon>
				折叠图表
			</el-button>
		</div>
		<div class="fb" v-show="expand">
			<div class="card">
				<div class="fse">
					<div class="card-title">经营异常总量</div>
					<div class="card-desc" v-if="histogramData.abnormalTotal">
						{{ deptName }}：异常总数
						<span class="red">{{ histogramData.abnormalTotal }}</span>
						台 ({{ parseInt((histogramData.abnormalTotal / histogramData.totalAll).toFixed(2) * 100) }}%
						<el-tooltip effect="dark" content="异常台数/验收入库台数" placement="top">
							<img src="../../assets/wenhao.png" class="wh20" alt="" />
						</el-tooltip>
						)
					</div>
				</div>
				<div class="fbs">
					<div id="histogram"></div>
					<div class="fa" v-if="histogramData.total1">
						<div class="fa-item" v-if="!isSuo">
							<div class="inline norem-font">占比: {{ parseInt((histogramData.count1 / histogramData.total1).toFixed(2) * 100) }}%</div>
							<el-tooltip effect="dark" content="闲置台数/库存数" placement="top">
								<img src="../../assets/wenhao.png" class="wh15" alt="" />
							</el-tooltip>
						</div>
						<div class="fa-item">
							<div class="inline norem-font">占比: {{ parseInt((histogramData.count2 / histogramData.total2).toFixed(2) * 100) }}%</div>
							<el-tooltip effect="dark" content="闲置台数/在店台数" placement="top">
								<img src="../../assets/wenhao.png" class="wh15" alt="" />
							</el-tooltip>
						</div>
            <div class="fa-item">
              <div class="inline norem-font">占比: {{ parseInt((histogramData.count5 / histogramData.total2).toFixed(2) * 100) }}%</div>
              <el-tooltip effect="dark" content="低销量台数/在店台数" placement="top">
                <img src="../../assets/wenhao.png" class="wh15" alt="" />
              </el-tooltip>
            </div>
						<div class="fa-item">
							<div class="inline norem-font">占比: {{ parseInt((histogramData.count4 / histogramData.total2).toFixed(2) * 100) }}%</div>
							<el-tooltip effect="dark" content="低纯度台数/在店台数" placement="top">
								<img src="../../assets/wenhao.png" class="wh15" alt="" />
							</el-tooltip>
						</div>
						<!--            <div class="fa-item">占比: {{parseInt((histogramData.count6/histogramData.abnormalTotal).toFixed(2)*100)}}%</div>-->
						<div class="fa-item">
							<div class="inline norem-font">占比: {{ parseInt((histogramData.count7 / histogramData.total2).toFixed(2) * 100) }}%</div>
							<el-tooltip effect="dark" content="缺品台数/在店台数" placement="top">
								<img src="../../assets/wenhao.png" class="wh15" alt="" />
							</el-tooltip>
						</div>

					</div>
					<div v-else></div>
				</div>
			</div>
			<div class="card ml-20px">
				<div class="fbc">
					<div class="card-title">经营异常趋势</div>
					<el-radio-group v-model="lineType" @change="getLine">
						<el-radio-button label="近7日" :value="7"></el-radio-button>
						<el-radio-button label="近30天" :value="30"></el-radio-button>
					</el-radio-group>
				</div>
				<div id="line"></div>
			</div>
		</div>
		<PageMain style="margin: 0 20px">
      <div style="display: flex;justify-content: space-between;align-content: center">
        <el-tabs v-model="tabsValue" @tab-click="changeTable">
          <el-tab-pane label="组织列表" name="dept"></el-tab-pane>
          <el-tab-pane label="设备列表" name="device">
          </el-tab-pane>
        </el-tabs>
        <div>
          <el-button v-if="tabsValue=='dept'" type="primary" @click="clickExport('dept')">导出</el-button>
          <el-input
              v-if="tabsValue=='device'"
              placeholder="请输入设备条码"
              @blur="assetCodeBlur"
              style="width: 200px; margin-right: 20px"
              v-model="searchData.assetCode"
              :prefix-icon="Search"
          ></el-input>
          <el-button    v-if="tabsValue=='device'" type="primary" class="m-1" @click="clickExport">导出</el-button>
        </div>
      </div>

      <div v-if="tabsValue=='dept'">
        <el-table
            border
            :cell-style="{ backgroundColor: '#F3F3E6' }"
            :row-style="{ backgroundColor: '#F3F3E5' }"
            :header-cell-style="headerRowStyle"
            :data="abnormalData"
            style="width: 100%"
            v-loading="abnormalLoading"
            @sort-change="sortChange"
            max-height="calc(100vh - 320px)"
        >
          <el-table-column label="基础信息" align="center">
            <el-table-column prop="ranking" min-width="70" label="排名" align="center" />
            <el-table-column
                v-if="userInfo.deptLevel <= 2"
                show-overflow-tooltip
                prop="regionName"
                label="战区"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                v-if="(condition.level <= 2 && condition.org1) || condition.level == 3"
                show-overflow-tooltip
                prop="partitionName"
                label="大区"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                v-if="condition.org2 || condition.level == 4"
                prop="departmentName"
                label="营业部"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                v-if="condition.org3 || condition.level == 5"
                prop="officeName"
                label="营业所"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                v-if="condition.org4 || condition.level == 6"
                show-overflow-tooltip
                prop="businessAgentName"
                label="业代"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column show-overflow-tooltip prop="allNum" label="总台数" align="center" min-width="120"></el-table-column>
            <el-table-column show-overflow-tooltip prop="distinctTotal" label="异常总数（台）" align="center" min-width="140"></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="distinctTotalPropo"
                label="异常占比（%）"
                sortable="custom"
                align="center"
                min-width="160"
            ></el-table-column>
          </el-table-column>
          <el-table-column show-overflow-tooltip label="异常台数（台）" align="center" min-width="120">
            <el-table-column show-overflow-tooltip prop="count1" label="在库闲置" align="center" min-width="130">
              <template #header>
                <div class="fc">
                  在库闲置
                  <el-tooltip effect="dark" content="淡季库龄超过90，旺季（4—9月）库龄超20" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="count2" label="在店闲置" align="center" min-width="130">
              <template #header>
                <div class="fc">
                  在店闲置
                  <el-tooltip effect="dark" content="旺季超过7天未开机、淡季超过30天未开机" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="count5" label="低销量" align="center" min-width="110">
              <template #header>
                <div class="fc">
                  低销量
                  <el-tooltip effect="dark" content="近30天月销≤10箱&日均销量≤5瓶" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="count4" label="低纯度" align="center" min-width="110">
              <template #header>
                <div class="fc">
                  低纯度
                  <el-tooltip effect="dark" content="昨日纯度≤60%" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="count7" label="缺品" align="center" min-width="110">
              <template #header>
                <div class="fc">
                  缺品
                  <el-tooltip effect="dark" content="近30天日均sku≤10" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>

          </el-table-column>
          <el-table-column show-overflow-tooltip label="异常占比（%）" align="center" min-width="120">
            <el-table-column
                show-overflow-tooltip
                prop="count1Propo"
                sortable="custom"
                label="在库闲置"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="count2Propo"
                sortable="custom"
                label="在店闲置"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="count4Propo"
                sortable="custom"
                label="低纯度"
                align="center"
                min-width="100"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="count7Propo"
                sortable="custom"
                label="缺品"
                align="center"
                min-width="90"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="count5Propo"
                sortable="custom"
                label="低销量"
                align="center"
                min-width="100"
            ></el-table-column>
          </el-table-column>
        </el-table>
        <div class="fenye mb-10px">
          <div class="pagination-container">
            <el-pagination
                :current-page="abnormalSearchData.currentPage"
                background
                :page-sizes="[10, 20, 30, 40]"
                prev-text="上一页"
                next-text="下一页"
                :page-size="abnormalSearchData.pageSize"
                layout="slot, prev, pager, next,sizes"
                :total="deptTotal"
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
            >
              <span style="font-weight: 500; margin-right: 15px">共 {{ deptTotal }} 条 </span>
              <button type="button" class="btn-prev" @click="firstPage">
                <span>首页</span>
              </button>
            </el-pagination>
          </div>
        </div>
      </div>
      <div v-if="tabsValue=='device'">
        <el-row class="mb-10px">
          <el-col :span="18">
            <el-radio-group v-model="searchData.type" @change="typeChange" size="large">
              <el-radio-button :value="1" v-if="!isSuo">
                <template #default>
                  <div class="fc">
                    <span>在库闲置</span>
                    <el-tooltip effect="dark" content="淡季库龄超过90，旺季（4—9月）库龄超20" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" alt="" v-if="searchData.type == 1" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>
              <el-radio-button :value="2">
                <template #default>
                  <div class="fc">
                    <span>在店闲置</span>
                    <el-tooltip effect="dark" content="旺季超过7天未开机、淡季超过30天未开机" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" v-if="searchData.type == 2" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>
              <el-radio-button :value="5">
                <template #default>
                  <div class="fc">
                    <span>低销量</span>
                    <el-tooltip effect="dark" content="近30天月销≤10箱&日均销量≤5瓶" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" v-if="searchData.type == 5" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>
              <el-radio-button :value="4">
                <template #default>
                  <div class="fc">
                    <span>低纯度</span>
                    <el-tooltip effect="dark" content="昨日纯度≤60%" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" v-if="searchData.type == 4" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>
              <!--            <el-radio-button label="台均SKU纯度" :value="6">-->
              <!--              <template #default>-->
              <!--                <div class="fc">-->
              <!--                  <span>缺货</span>-->
              <!--                  <el-tooltip-->
              <!--                      effect="dark"-->
              <!--                      content="连续三次空位排面>20%标准排面或连续三次饮料排面<80%标准排面"-->
              <!--                      placement="top"-->
              <!--                  >-->
              <!--                    <el-icon class="ml5" :size="14" :color="searchData.type==6?'#ffffff':'#9C9A97'">-->
              <!--                      <QuestionFilled />-->
              <!--                    </el-icon>-->
              <!--                  </el-tooltip>-->
              <!--                </div>-->
              <!--              </template>-->
              <!--            </el-radio-button>-->
              <el-radio-button :value="7">
                <template #default>
                  <div class="fc">
                    <span>缺品</span>
                    <el-tooltip effect="dark" content="近30天日均sku≤10" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" v-if="searchData.type == 7" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>

            </el-radio-group>
          </el-col>
          <el-col :span="6" align="right">

          </el-col>
        </el-row>
        <el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false">
          <div class="drawer-body">
            <DeptSelector
                style="margin-top: 20px"
                v-model="deptId"
                :initial-org-id="userInfo.deptId"
                :level="userInfo.deptLevel"
                direction="column"
            ></DeptSelector>
            <el-form class="form-box" label-position="top" label-min-width="auto">
              <el-form-item label="组织">
                <el-cascader :options="options" :props="props" :show-all-levels="false" v-model="orgId" filterable clearable />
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
        <Tables :type="searchData.type" :loading="loading" :table-data="tableData"></Tables>
        <div class="fenye mb-10px">
          <div class="pagination-container">
            <el-pagination
                :current-page="searchData.currentPage"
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
      </div>
		</PageMain>

		<ExportModal
			v-if="showExport"
			:name="tabsValue !== 'dept' ? '今麦郎经营异常设备报表.xls' : '今麦郎经营异常组织报表.xls'"
			:query="query"
			:exportFuc="tabsValue !== 'dept' ? abnormalExport : exportAbnormalOrgApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
	</div>
</template>

<script setup lang="ts" name="经营异常管理">
import { fetchAbnormalOrgApi, exportAbnormalOrgApi } from '/@/api/cgsq';
import { Search, Expand } from '@element-plus/icons-vue';
import { CascaderProps } from 'element-plus';
import dayjs from 'dayjs';
import DeptSelector from '/@/components/DeptSelector/DeptSelector.vue';
import { Local } from '/@/utils/storage';
import * as echarts from 'echarts';
import { abnormalExport, abnormalLine, abnormalList, abnormalTotal } from '/@/api/albormal';
import Tables from '/@/views/AbnormalOperation/component/Tables.vue';

const drawerShow = ref(false);
const abnormalLoading = ref(false);
const expand = ref(true);
const orgId = ref<Array<number>>([]);
const deptId = ref<any>('');
const defalutValue = ref<string>('');
const lineType = ref<any>(7);
const userInfo = Local.get('userInfo');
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
	type: 1,
	assetCode: null,
	deptId: null,
	pageSize: 20,
	pageNum: 1,
});
const abnormalSearchData = ref<any>({
	orderBy: '',
	deptId: null,
	pageSize: 20,
	pageNum: 1,
});
const searchDeptData = ref<any>({
	deptName: '',
	deptLevel: '',
	deptId: ''
})
const loading = ref(false);
const total = ref<number>(0);
const deptTotal = ref<number>(0);
const abnormalData = ref<any>([]);
const showExport = ref<boolean>(false);
const tabsValue = ref<string>('dept');
const options = ref([]);
const condition = ref<any>({});
const barData = ref<any>([]);
const disableCurrent = (time: any) => {
	return time.getTime() > dayjs().subtract(1, 'day');
};
const props: CascaderProps = {
	// lazy: true,
	checkStrictly: true,
	label: 'label',
	value: 'value',
};
const route = useRoute();
const router = useRouter();
onMounted(async() => {
	console.log('wwwwwwwwwwwwwww', route.query)
	// searchData.value.deptId = 1715
// 	searchData.deptId
// userInfo.deptId
// userInfo.deptLevel
// userInfo.deptName
	if(route.query?.title == '经营风险') {
		tabsValue.value = 'device'
		searchDeptData.value.deptName = route.query?.deptName
		searchDeptData.value.deptLevel = route.query?.deptLevel
		searchDeptData.value.deptId = route.query?.deptId
		searchData.value.deptId = route.query?.deptId
		if(route.query?.name == '在库闲置') {
			searchData.value.type = 1
		} else if(route.query?.name == '在店闲置') {
			searchData.value.type = 2
		} else if(route.query?.name == '低销量') {
			searchData.value.type = 5
		} else if(route.query?.name == '低纯度') {
			searchData.value.type = 4
		}
		
	} else {
		searchDeptData.value.deptName = userInfo.deptName
		searchDeptData.value.deptLevel = userInfo.deptLevel
		searchDeptData.value.deptId = userInfo.deptId
		searchData.value.deptId = ''
	}
	if (userInfo.deptId != 1 && userInfo.deptId != 2) {
		defalutValue.value = userInfo.deptName;
	} else {
		defalutValue.value = '全国';
	}
	deptName.value = defalutValue.value;
	console.log('searchData.value.deptId')
	fetchAbnormalOrg();
	selectBtn();
});

const selectApi = async () => {
	histogram();
	getLine();
	if (isSuo.value && searchData.value.type == 1) {
		searchData.value.type = 2;
	}
	loading.value = true;
	const { data } = await abnormalList(searchData.value);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
};

const assetCodeBlur = async () => {
	loading.value = true;
	const { data } = await abnormalList(searchData.value);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
};

const selectBtn = () => {
	searchData.value.pageNum = 1;
	if (tabsValue.value === 'dept') {
		fetchAbnormalOrg();
	} else {
		selectApi();
	}
	drawerShow.value = false;
};

const reset = () => {
	deptName.value = defalutValue.value;
	searchData.value = Object.assign(searchData.value, {
		assetCode: null,
		deptId: null,
		pageSize: 20,
		pageNum: 1,
	});
	condition.value = {};
	abnormalSearchData.value.deptId = '';
	orgId.value = [];
	if (tabsValue.value === 'dept') {
		fetchAbnormalOrg();
	} else {
		selectApi();
	}
};

const typeChange = () => {
	selectBtn();
};

const handleSizeChange = (x: number) => {
	if (tabsValue.value === 'dept') {
		abnormalSearchData.value.pageSize = x;
	} else {
		searchData.value.pageSize = x;
	}
	firstPage();
};

const handleCurrentChange = (x: number) => {
	if (tabsValue.value === 'dept') {
		abnormalSearchData.value.pageNum = x;
		fetchAbnormalOrg();
	} else {
		searchData.value.pageNum = x;
		selectApi();
	}
};

const firstPage = () => {
	if (tabsValue.value === 'dept') {
		abnormalSearchData.value.pageNum = 1;
		fetchAbnormalOrg();
	} else {
		searchData.value.pageNum = 1;
		selectApi();
	}
};
const clickExport = (type: string) => {
	if (type === 'dept') {
		query.value = JSON.parse(JSON.stringify(abnormalSearchData.value));
	} else {
		query.value = JSON.parse(JSON.stringify(searchData.value));
	}
	//@ts-ignore
	delete query.value.pageSize;
	//@ts-ignore
	delete query.value.pageNum;

	showExport.value = true;
};
const deptName = ref('全国');
const isSuo = ref(false);

const headerRowStyle = ({ column }: any) => {
	if (column.label === '') {
		return { background: '#EAF6FF', color: '#909399' };
	} else if (column.label === '异常台数（台）' || column.label === '新机选点达成') {
		return { background: '#F7DDDD', color: '#909399' };
	} else if ((column.label === '异常占比（%）' && column.level === 1) || column.label === '新机投放进度达成') {
		return { background: '#DDF7E8', color: '#909399' };
	} else if (column.label === '投放到店' || column.label === '新机投放速度') {
		return { background: '#FCECD6', color: '#909399' };
	} else if (column.label === '投放品质' || column.label === '新机投放品质') {
		return { background: '#E9F2F5', color: '#909399' };
	} else if (column.label === '投放使用') {
		return { background: '#E2EFDA', color: '#909399' };
	} else if (column.label === '基础信息') {
		return { background: '#c8dfff', color: '#909399' };
	} else {
		return { background: '#f4e7d9', color: '#909399' };
	}
};

const deptChange = (e: any) => {
	if (e && e.label) {
		if (e.condition) condition.value = e.condition;
		deptName.value = e.label;
		if (~e.label.indexOf('所')) {
			isSuo.value = true;
		} else {
			isSuo.value = false;
		}
		abnormalSearchData.value.deptId = e.value;
		if (tabsValue.value === 'dept') {
			fetchAbnormalOrg();
		} else {
			selectBtn();
		}
	} else {
		isSuo.value = false;
		condition.value = {};
		abnormalSearchData.value.deptId = '';
		deptName.value = defalutValue.value;
	}
	if (isSuo.value && searchData.value.type == 1) {
		searchData.value.type = 2;
	}
};
const histogramData = ref<any>({});

const fetchAbnormalOrg = async () => {
	nextTick(() => {
		histogram();
		getLine();
	});
	abnormalLoading.value = true;
	try {
		const { data } = await fetchAbnormalOrgApi(abnormalSearchData.value);
		abnormalData.value = data.rows;
		deptTotal.value = data.total;
		abnormalLoading.value = false;
	} catch {
		abnormalLoading.value = false;
	}
};


const sortChange = (data: { column: any; prop: string; order: any }) => {
	let sort = '';
	if (data.order === 'descending') {
		sort = 'desc';
	} else if (data.order === 'ascending') {
		sort = 'asc';
	} else {
		abnormalSearchData.value.orderBy = '';
	}
	if (data.order) abnormalSearchData.value.orderBy = data.prop + ' ' + sort;
	fetchAbnormalOrg();
};

const changeTable = (e: { paneName: string }) => {
	if (e.paneName === 'dept') {
		fetchAbnormalOrg();
	} else {
		selectApi();
	}
};

const getLine = () => {
	let x: any = [];
	abnormalLine(searchData.value.deptId, lineType.value).then((res) => {
		if (res.success) {
			x = res.data.map((i: any) => formatDate(i.reportAt));
			barData.value = [
				{
					name: '在店闲置',
					data: res.data.map((i: any) => i.count2),
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},
				{
					name: '低销量',
					data: res.data.map((i: any) => i.count5),
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},
				{
					name: '低纯度',
					data: res.data.map((i: any) => i.count4),
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},
				// {
				//   name:'缺货',
				//   data:res.data.map((i: any) => i.count6),
				//   type: 'line',
				//   symbol: 'emptyCircle',
				//   smooth: true,
				// },
				{
					name: '缺品',
					data: res.data.map((i: any) => i.count7),
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},

			];
			// const data = ;
			if (!isSuo.value) {
				barData.value.unshift({
					name: '在库闲置',
					data: res.data.map((i: any) => i.count1),
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				});
			} else {
				const idx = barData.value.findIndex((item: { name: string }) => item.name === '在库闲置');
				if (idx !== -1) barData.value.splice(idx, 1);
			}
			//@ts-ignore
			const dom = echarts.init(document.getElementById('line'));
			dom.setOption(
				{
					legend: {
						top: '0%',
						width: 'auto',
						left: 'center', // 水平居中
						right: '0%',
						itemGap: 20,
            itemWidth: 17,  // 设置图例方块的宽度
            itemHeight: 12,
					},
					tooltip: {
						trigger: 'axis', // 将 trigger 设置为 'axis'
						axisPointer: {
							type: 'shadow', // 使用阴影指示器
						},
						formatter: function (params: any) {
							let result = '';
							if (params.length > 0) {
								result = `${params[0].axisValue}<br/>`;
								let count = 0;
								params.forEach((item: any) => {
									count += item.data;
								});
								result += `总计：${count}<br/>`;
							}
							params.forEach((item: any) => {
								result += `${item.marker} ${item.seriesName}: ${item.value}<br/>`;
							});
							return result;
						},
					},
					dataZoom: [
						{
							type: 'slider',
							show: false,
							startValue: 0,
							endValue: x.length - 1,
							handleSize: 8,
						},
						{
							type: 'inside',
							startValue: 0,
							endValue: x.length - 1,
						},
					],
					grid: [
						{
							left: '10%',
							bottom: '12%',
							top: '27%',
							right: '10%',
						},
					],

					xAxis: {
						type: 'category',
						data: x,
						name: '日期',
						nameLocation: 'end',
						nameTextStyle: {
							fontSize: 15, // 设置name的字体大小
						},
						splitLine: {
							show: false,
						},
						axisTick: {
							show: true, // 显示刻度
							alignWithLabel: true,
						},
						axisLabel: {
							color: '#ccc', // 设置字体颜色为灰色
							fontSize: 17,
						},
						axisPointer: {
							type: 'shadow',
						},
					},
					yAxis: {
						type: 'value',
						name: '台数',
						minInterval: 1,
						nameLocation: 'end', // 将名称放置在y轴的末端
						nameGap: 20,
						nameTextStyle: {
							align: 'left', // 将名称左对齐
							padding: [0, 0, 0, -47], // 调整左侧偏移，数值可根据需要调整
							fontSize: 15, // 设置名称字体大小
						},
						// axisLabel: {
						//   formatter: '{value} 瓶'
						// },
						splitLine: {
							show: true,
							lineStyle: {
								color: '#ccc', // 设置颜色为灰色
								type: 'dashed', // 设置线条类型为虚线
							},
						},
						axisLabel: {
							color: '#ccc', // 设置字体颜色为灰色
							fontSize: 17,
						},
					},
					series: barData.value,
				},
				true
			);
			window.addEventListener('resize', function () {
				console.log('resize');
				// 重新调整图表大小
				dom.resize();
			});
		}
	});
};

const histogram = () => {
	abnormalTotal(searchData.value.deptId).then((res) => {
		if (res.success) {
			histogramData.value = res.data;
			// '缺货', 在缺品后边
			const y = [ '缺品', '低纯度','低销量', '在店闲置'];
			// res.data.count6,在7后边
			const data = [ res.data.count7, res.data.count4,res.data.count5, res.data.count2];
			if (!isSuo.value) {
				y.push('在库闲置');
				data.push(res.data.count1);
			}
			//@ts-ignore
			let charts = echarts.init(document.getElementById('histogram'));
			const option = {
				grid: {
					top: '0%',
					left: '0%',
					bottom: '0%',
					right: '0%',
					containLabel: true,
				},
				tooltip: {
					trigger: 'axis', // 将 trigger 设置为 'axis'
					axisPointer: {
						type: 'shadow', // 使用阴影指示器
					},
				},
				xAxis: {
					type: 'value',
					axisTick: {
						show: false,
					},
					axisLabel: {
						show: false,
					},
					max: function (value: any) {
						return value.max + 5000; // 动态计算最大值，比最大数据值多10
					},
				},
				yAxis: {
					type: 'category',
					data: y,
					axisTick: {
						show: false,
					},
					axisLine: {
						show: false,
					},
					axisLabel: {
						show: true, // 确保轴标签显示
						fontSize: 16, // 设置字体大小为14，可以根据需要调整
					},
				},
				series: [
					{
						data: data,
						type: 'bar',
						barWidth: '60%',
						label: {
							show: true,
							position: 'right',
						},
						showBackground: true,
						backgroundStyle: {
							color: '#E9E9E1',
						},
					},
				],
			};
			charts.setOption(option);
			window.addEventListener('resize', function () {
				console.log('resize');
				// 重新调整图表大小
				charts.resize();
			});
		}
	});
};

function formatDate(dateString: string) {
	if (dateString) {
		const date = new Date(dateString);
		const month = date.getMonth() + 1; // getMonth() returns month from 0-11, so we need to add 1
		const day = date.getDate();
		return `${month}.${day}`;
	} else {
		return '-';
	}
}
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

.fc {
	display: flex;
	justify-content: center;
	align-content: center;
}
.ml5 {
	margin-left: 5px;
}
.ml10 {
	margin-left: 10px;
}
.mt20 {
	margin-top: 20px;
}
.fb {
	display: flex;
	justify-content: space-between;
	align-items: stretch;
	padding: 20px;
}
.card {
	border: 2px solid white;
	background-color: #f2f3e5;
	border-radius: 10px;
	padding: 15px;
	width: 49.3%;
	box-sizing: border-box;
	&-title {
		font-size: 18px;
		font-weight: bold;
	}
	&-desc {
		font-size: 16px;
		margin-left: 15px;
		display: flex;
		justify-content: flex-start;
		align-items: center;
	}
}
.fbc {
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.red {
	color: #c71414;
}
.fs {
	display: flex;
	justify-content: flex-start;
	align-items: center;
}
#line {
	width: 90%;
	height: 220px;
	margin-top: 20px;
	margin-left: 5%;
}
#histogram {
	width: 80%;
	height: 220px;
	margin-top: 30px;
}
.fa {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: stretch;
  flex-grow: 1;
  height: 220px;
  margin-top: 27px;
  font-size: 15px;
  margin-left: 20px;
  color: #999999;
  &-item {
    //height: 40px;
    width: 100%;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    font-size: 15px;
    margin-top: 8px;
    .norem-font{
      min-width: 80px;
    }
  }
}
.fbs {
	display: flex;
	justify-content: center;
	align-items: stretch;
}
.fse {
	display: flex;
	justify-content: flex-start;
	align-items: flex-end;
}
.ic {
	transform: translateY(2.5px);
}
.inline {
	display: inline-block;
	width: 73px;
}
.wh15 {
	width: 20px;
	height: 20px;
}
.wh15 {
	width: 15px;
	height: 15px;
	margin-left: 3px;
}
.wh20 {
	width: 20px;
	height: 20px;
	margin-left: 3px;
}
</style>
