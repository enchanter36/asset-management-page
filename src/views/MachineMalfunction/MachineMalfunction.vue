<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">机台异常管理</div>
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
					<div class="card-title">机台异常总量</div>
					<div class="card-desc" v-if="histogramData.abnormalTotal">
						{{ deptName }}：异常总数
						<span class="red">{{ histogramData.abnormalTotal }}</span>
						台 （{{ Math.ceil((histogramData.abnormalTotal / histogramData.totalAll) * 100) }}%
						<el-tooltip effect="dark" content="异常台数/在店台数" placement="top">
							<el-icon class="ic" :size="18" color="#9C9A97">
								<QuestionFilled />
							</el-icon> </el-tooltip
						>）
					</div>
				</div>
				<div class="fbs">
					<div id="histogram"></div>
            <div class="fa" v-if="histogramData.total1">
              <div class="fa-item">
                <div class="inline norem-font">占比: {{ Math.ceil((histogramData.count1 / histogramData.total2) * 100) }}%</div>
<!--                <div class="inline norem-font">占比: 89%</div>-->
                <el-tooltip effect="dark" content="定位漂移台数/在店台数" placement="top">
                  <img src="../../assets/wenhao.png" class="wh15" alt="" />
                </el-tooltip>
              </div>
              <div class="fa-item">
                <div class="inline norem-font">占比: {{ Math.ceil((histogramData.count2 / histogramData.total2) * 100) }}%</div>
                <el-tooltip effect="dark" content="定位偏移台数/在店台数" placement="top">
                  <img src="../../assets/wenhao.png" class="wh15" alt="" />
                </el-tooltip>
              </div>
              <div class="fa-item">
                <div class="inline norem-font">占比: {{ Math.ceil((histogramData.count3 / histogramData.total2) * 100) }}%</div>
                <el-tooltip effect="dark" content="开门阻挡台数/在店台数" placement="top">
                  <img src="../../assets/wenhao.png" class="wh15" alt="" />
                </el-tooltip>
              </div>
              <!--            <div class="fa-item">占比: {{parseInt((histogramData.count6/histogramData.abnormalTotal).toFixed(2)*100)}}%</div>-->
              <div class="fa-item">
                <div class="inline norem-font">占比: {{ Math.ceil((histogramData.count4 / histogramData.total2) * 100) }}%</div>
                <el-tooltip effect="dark" content="镜头遮挡台数/在店台数" placement="top">
                  <img src="../../assets/wenhao.png" class="wh15" alt="" />
                </el-tooltip>
              </div>
              <div class="fa-item">
                <div class="inline norem-font">占比: {{ Math.ceil((histogramData.count5 / histogramData.total2) * 100) }}%</div>
                <el-tooltip effect="dark" content="0销量台数/在店台数" placement="top">
                  <img src="../../assets/wenhao.png" class="wh15" alt="" />
                </el-tooltip>
              </div>
              <div class="fa-item">
                <div class="inline norem-font">占比: {{ Math.ceil((histogramData.count6 / histogramData.total2) * 100) }}%</div>
                <el-tooltip effect="dark" content="通讯异常台数/在店台数" placement="top">
                  <img src="../../assets/wenhao.png" class="wh15" alt="" />
                </el-tooltip>
              </div>
            </div>
            <div v-else></div>


				</div>
			</div>
			<div class="card ml-20px">
				<div class="fbc">
					<div class="card-title">机台异常趋势</div>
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
          <el-button type="primary" @click="clickExport('dept')" v-if="tabsValue=='dept'">导出</el-button>
          <el-input
              v-if="tabsValue=='device'"
              placeholder="请输入设备条码"
              @blur="assetCodeBlur"
              style="width: 200px; margin-right: 20px"
              v-model="searchData.assetCode"
              :prefix-icon="Search"
          ></el-input>
          <el-button v-if="tabsValue=='device'" type="primary" class="mx-1" @click="clickExport">导出</el-button>
        </div>

      </div>

      <div v-if="tabsValue=='dept'">
        <el-table
            border
            :cell-style="{ backgroundColor: '#F3F3E6' }"
            :row-style="{ backgroundColor: '#F3F3E5' }"
            :header-cell-style="headerRowStyle"
            :data="exceptionData"
            style="width: 100%"
            v-loading="exceptionLoading"
            @sort-change="sortChange"
            max-height="calc(100vh - 320px)"
        >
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
              v-if="condition.org2 || condition.level == 4"
              show-overflow-tooltip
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
          <el-table-column show-overflow-tooltip prop="allNum" label="在店台数" align="center" min-width="120"></el-table-column>
          <el-table-column show-overflow-tooltip prop="distinctTotal" label="异常总数（台）" align="center" min-width="140"></el-table-column>
          <el-table-column
              show-overflow-tooltip
              prop="distinctTotalPropo"
              label="异常占比（%）"
              sortable="custom"
              align="center"
              min-width="160"
          ></el-table-column>
          <el-table-column show-overflow-tooltip label="异常台数（台）" align="center" min-width="120">
            <el-table-column show-overflow-tooltip prop="count1" label="定位漂移" align="center" min-width="120">
              <template #header>
                <div class="fc">
                  定位漂移
                  <el-tooltip effect="dark" content="定位不稳定&门店与冰箱距离超过1000米" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="count2" label="定位偏移" align="center" min-width="140">
              <template #header>
                <div class="fc">
                  定位偏移
                  <el-tooltip effect="dark" content="定位稳定&门店与冰箱距离超过1000米" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="count3" label="开门阻挡" align="center" min-width="120">
              <template #header>
                <div class="fc">
                  开门阻挡
                  <el-tooltip effect="dark" content="近7天日均销量>=20瓶&无照片上传" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="count4" label="镜头遮挡" align="center" min-width="120">
              <template #header>
                <div class="fc">
                  镜头遮挡
                  <el-tooltip effect="dark" content="近3次一直上传主观遮挡照片" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="count5" label="0销量" align="center" min-width="120">
              <template #header>
                <div class="fc">
                  0销量
                  <el-tooltip effect="dark" content="连续开机时长超过72小时&销量为0" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="count6" label="通讯异常" align="center" min-width="120">
              <template #header>
                <div class="fc">
                  通讯异常
                  <el-tooltip effect="dark" content="近7日信号强度均值小于-90" placement="top">
                    <img src="../../assets/wenhao.png" class="wh15 mt5" alt="" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
          </el-table-column>
          <el-table-column show-overflow-tooltip label="异常占比（%）" align="center">
            <el-table-column
                show-overflow-tooltip
                prop="count1Propo"
                sortable="custom"
                label="定位漂移"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="count2Propo"
                sortable="custom"
                label="定位偏移"
                align="center"
                min-width="150"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="count3Propo"
                sortable="custom"
                label="开门阻挡"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="count4Propo"
                sortable="custom"
                label="镜头遮挡"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="count5Propo"
                sortable="custom"
                label="0销量"
                align="center"
                min-width="120"
            ></el-table-column>
            <el-table-column
                show-overflow-tooltip
                prop="count6Propo"
                sortable="custom"
                label="通讯异常"
                align="center"
                min-width="120"
            ></el-table-column>
          </el-table-column>
        </el-table>
        <div class="fenye mb-10px">
          <div class="pagination-container">
            <el-pagination
                :current-page="exceptionSearchData.currentPage"
                background
                :page-sizes="[10, 20, 30, 40]"
                prev-text="上一页"
                next-text="下一页"
                :page-size="exceptionSearchData.pageSize"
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
        <el-row class="my-10px">
          <el-col :span="18">
            <el-radio-group v-model="searchData.type" @change="typeChange" size="large">
              <el-radio-button :value="1">
                <template #default>
                  <div class="fc">
                    <span>定位漂移</span>
                    <el-tooltip effect="dark" content="定位不稳定&门店与冰箱距离超过1000米" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" alt="" v-if="searchData.type == 1" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>
              <el-radio-button :value="2">
                <template #default>
                  <div class="fc">
                    <span>定位偏移</span>
                    <el-tooltip effect="dark" content="定位稳定&门店与冰箱距离超过1000米" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" v-if="searchData.type == 2" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>
              <el-radio-button :value="3">
                <template #default>
                  <div class="fc">
                    <span>开门阻挡</span>
                    <el-tooltip effect="dark" content="近7天日均销量>=20瓶&无照片上传" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" v-if="searchData.type == 3" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>
              <el-radio-button :value="4">
                <template #default>
                  <div class="fc">
                    <span>镜头遮挡</span>
                    <el-tooltip effect="dark" content="近3次一直上传主观遮挡照片" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" v-if="searchData.type == 4" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>
              <el-radio-button :value="5">
                <template #default>
                  <div class="fc">
                    <span>0销量</span>
                    <el-tooltip effect="dark" content="连续开机时长超过72小时&销量为0" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" v-if="searchData.type == 5" />
                      <img src="../../assets/wenhao.png" class="wh15" v-else />
                    </el-tooltip>
                  </div>
                </template>
              </el-radio-button>
              <el-radio-button :value="6">
                <template #default>
                  <div class="fc">
                    <span>通讯异常</span>
                    <el-tooltip effect="dark" content="近7日信号强度均值小于-90" placement="top">
                      <img src="../../assets/wenhaobai.png" class="wh15" v-if="searchData.type == 6" />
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
        <el-table
            border
            :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
            :row-style="{ backgroundColor: '#F3F3E5' }"
            :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
            :data="tableData"
            style="width: 100%"
            v-loading="loading"
            max-height="calc(100vh - 320px)"
        >
          <el-table-column show-overflow-tooltip prop="regionName" label="战区" align="center" min-width="130" fixed="left"></el-table-column>
          <el-table-column show-overflow-tooltip prop="partitionName" label="大区" min-width="130" align="center" fixed="left"></el-table-column>
          <el-table-column show-overflow-tooltip prop="departmentName" label="营业部" min-width="150" align="center" fixed="left"></el-table-column>
          <el-table-column show-overflow-tooltip prop="officeName" label="营业所" min-width="150" align="center" fixed="left"></el-table-column>
          <el-table-column show-overflow-tooltip prop="businessAgentName" label="业代" align="center" min-width="120"></el-table-column>
          <el-table-column show-overflow-tooltip prop="shopName" label="门店名称" min-width="150" align="center" fixed="left"></el-table-column>
          <el-table-column show-overflow-tooltip prop="shopCode" label="门店编码" min-width="140" align="center" fixed="left"></el-table-column>
          <el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" min-width="170" align="center" fixed="left">
            <template #default="{ row }">
              <div @click="toDetail(row.assetCode)" class="link">{{ row.assetCode }}</div>
            </template>
          </el-table-column>
          <el-table-column show-overflow-tooltip prop="brand" label="品牌" min-width="100" align="center"></el-table-column>
          <el-table-column show-overflow-tooltip prop="devSpecification" label="型号" min-width="160" align="center"></el-table-column>
          <el-table-column
              show-overflow-tooltip
              prop="value"
              :min-width="searchData.type == 3 || searchData.type == 5 || searchData.type == 6 ? '220' : '160'"
              align="center"
          >
            <template #header>
              <div>
                <span v-if="searchData.type == 1">定位偏差（米）</span>
                <span v-else-if="searchData.type == 2">定位偏差（米）</span>
                <span v-else-if="searchData.type == 3">近7日日均（瓶）</span>
                <span v-else-if="searchData.type == 4">最近3次照片</span>
                <span v-else-if="searchData.type == 5">连续开机时长（小时）</span>
                <span v-else-if="searchData.type == 6"> 信号强度均值（dbm）</span>
              </div>
            </template>
            <template #default="{ row }">
              <div>
                <span v-if="searchData.type == 4" class="link" @click="openImg(row)">查看照片</span>
                <span v-else>{{ row.value }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column show-overflow-tooltip prop="generationDate" label="发生时间" min-width="150" align="center">
            <template #header>
              <Toolitip label="发生时间" content="汇总发生异常时间"></Toolitip>
            </template>
          </el-table-column>
          <el-table-column show-overflow-tooltip prop="occurredTime" label="持续时间(天)" min-width="170" align="center">
            <template #header>
              <Toolitip label="持续时间(天)" content="从异常开始截至到当前天数"></Toolitip>
            </template>
          </el-table-column>
          <el-table-column show-overflow-tooltip prop="officeManage" label="所长" min-width="130" align="center"></el-table-column>
          <el-table-column show-overflow-tooltip prop="officeManagePhone" label="所长电话" min-width="160" align="center"></el-table-column>
          <el-table-column show-overflow-tooltip prop="businessAgentName" label="业代" min-width="130" align="center"></el-table-column>
          <el-table-column show-overflow-tooltip prop="businessAgentPhone" label="业代电话" min-width="160" align="center"></el-table-column>
          <el-table-column show-overflow-tooltip prop="shopNameManage" label="店主" min-width="130" align="center"></el-table-column>
          <el-table-column show-overflow-tooltip prop="shopNameManagePhone" label="店主联系电话" min-width="160" align="center"></el-table-column>
          <el-table-column show-overflow-tooltip prop="shopAddress" label="门店地址" min-width="150" align="center"></el-table-column>
          <el-table-column
              v-if="searchData.type == 1 || searchData.type == 2"
              show-overflow-tooltip
              prop="devAddress"
              label="冰箱地址"
              min-width="150"
              align="center"
          ></el-table-column>
        </el-table>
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
			:name="tabsValue !== 'dept' ? '今麦郎机台异常设备报表.xls' : '今麦郎机台异常组织报表.xls'"
			:query="query"
			:exportFuc="tabsValue !== 'dept' ? exceptionExport : exportExceptionOrgApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
		<el-image-viewer
			v-if="showImagePreview"
			:url-list="showsrcListref"
			hide-on-click-modal
			teleported
			@close="showImagePreview = false"
			style="z-index: 3000"
			@switch="imgSwitch"
		>
		</el-image-viewer>
		<div class="reason" v-if="showImagePreview && currentReason.length > 0">
			<el-icon size="18" color="#C71414" class="mr5"><WarnTriangleFilled /></el-icon>
			{{ currentReason[currentIndex] }}
		</div>
		<div class="reason-time" v-if="showImagePreview && currentReasonTime.length > 0">
			{{ currentReasonTime[currentIndex] }}
		</div>
	</div>
</template>

<script setup lang="ts" name="机台异常管理">
import { useRouter } from 'vue-router';
import { QuestionFilled, Search, Expand, WarnTriangleFilled } from '@element-plus/icons-vue';
import DeptSelector from '/@/components/DeptSelector/DeptSelector.vue';
import { Local } from '/@/utils/storage';
import * as echarts from 'echarts';
import Toolitip from '/@/views/AbnormalOperation/component/Toolitip.vue';
import {
	exceptionExport,
	exceptionLine,
	exceptionList,
	exceptionPhoto,
	exceptionTotal,
	fetchExceptionOrgApi,
	exportExceptionOrgApi,
} from '/@/api/machine';

const condition = ref<any>({});
const expand = ref(true);
const orgId = ref<Array<number>>([]);
const defalutValue = ref<string>('');
const lineType = ref<any>(7);
const userInfo = Local.get('userInfo');
const tabsValue = ref<string>('dept');
const tableData = ref([]);
const deptTotal = ref<number>(0);
const exceptionData = ref<any>([]);
const exceptionLoading = ref(false);
const exceptionSearchData = ref<any>({
	orderBy: null,
	deptId: null,
	pageSize: 20,
	pageNum: 1,
});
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
const searchDeptData = ref<any>({
	deptName: '',
	deptLevel: '',
	deptId: ''
})
const loading = ref(false);
const total = ref<number>(0);
const showExport = ref<boolean>(false);

const showImagePreview = ref(false);
//展示图片
const showsrcListref = ref<Array<any>>([]);
const route = useRoute();
onMounted( async() => {
	console.log('route.query?', route.query)
	if(route.query?.title == '经营风险') {
		tabsValue.value = 'device'
		searchDeptData.value.deptName = route.query?.deptName
		searchDeptData.value.deptLevel = route.query?.deptLevel
		searchDeptData.value.deptId = route.query?.deptId
		searchData.value.deptId = route.query?.deptId
		console.log('wwwwwwwwwwwwww', searchDeptData.value)
		if(route.query?.name == '镜头遮挡') {
			searchData.value.type = 4
		} else if(route.query?.name == '定位偏移') {
			searchData.value.type = 2
		}
		await nextTick()
	} else {
		searchDeptData.value.deptName = userInfo.deptName
		searchDeptData.value.deptLevel = userInfo.deptLevel
		searchDeptData.value.deptId = userInfo.deptId
		searchData.value.deptId = ''
	}
	if (userInfo.deptId != 1 && userInfo.deptId != 2) {
		defalutValue.value = userInfo.deptName;
		temporaryValue.value = userInfo.deptName;
	} else {
		defalutValue.value = '全国';
		temporaryValue.value = '全国';
	}
	deptName.value = defalutValue.value;
	selectBtn();
});

const headerRowStyle = ({ column }: any) => {
	if (column.label === '') {
		return { background: '#EAF6FF', color: '#909399' };
	} else if (column.label === '异常台数（台）' || column.label === '新机选点达成') {
		return { background: '#F7DDDD', color: '#909399' };
	} else if ((column.label === '异常占比（%）' && !column.sortable) || column.label === '新机投放进度达成') {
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

const selectApi = async () => {
	histogram();
	getLine();
	loading.value = true;
	const { data } = await exceptionList(searchData.value);
	deptName.value = temporaryValue.value;
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
};

const assetCodeBlur = async () => {
	loading.value = true;
	const { data } = await exceptionList(searchData.value);
	tableData.value = data.rows;
	total.value = data.total;
	loading.value = false;
};

const fetchExceptionOrg = async () => {
	nextTick(() => {
		histogram();
		getLine();
	});
	exceptionLoading.value = true;
	try {
		const { data } = await fetchExceptionOrgApi(exceptionSearchData.value);
		exceptionData.value = data.rows;
		deptTotal.value = data.total;
		exceptionLoading.value = false;
	} catch {
		exceptionLoading.value = false;
	}
};
// fetchExceptionOrg();

const changeTable = (e: { paneName: string }) => {
	if (e.paneName === 'dept') {
		fetchExceptionOrg();
	} else {
		selectApi();
	}
};

const sortChange = (data: { column: any; prop: string; order: any }) => {
	let sort = '';
	if (data.order === 'descending') {
		sort = 'desc';
	} else if (data.order === 'ascending') {
		sort = 'asc';
	} else {
		exceptionSearchData.value.orderBy = '';
	}
	if (data.order) exceptionSearchData.value.orderBy = data.prop + ' ' + sort;
	fetchExceptionOrg();
};

const selectBtn = () => {
	searchData.value.pageNum = 1;
	if (tabsValue.value === 'dept') {
		fetchExceptionOrg();
	} else {
		selectApi();
	}
};
const reset = () => {
	deptName.value = defalutValue.value;
	searchData.value = Object.assign(searchData.value, {
		assetCode: null,
		deptId: null,
		pageSize: 20,
		pageNum: 1,
	});
	orgId.value = [];
	condition.value = {};
	exceptionSearchData.value.deptId = '';
	if (tabsValue.value === 'dept') {
		fetchExceptionOrg();
	} else {
		selectApi();
	}
};
const typeChange = () => {
	selectBtn();
};
const handleSizeChange = (x: number) => {
	if (tabsValue.value === 'dept') {
		exceptionSearchData.value.pageSize = x;
	} else {
		searchData.value.pageSize = x;
	}
	firstPage();
};
const handleCurrentChange = (x: number) => {
	if (tabsValue.value === 'dept') {
		exceptionSearchData.value.pageSize = x;
		fetchExceptionOrg();
	} else {
		searchData.value.pageNum = x;
		selectApi();
	}
};
const firstPage = () => {
	if (tabsValue.value === 'dept') {
		exceptionSearchData.value.pageNum = 1;
		fetchExceptionOrg();
	} else {
		searchData.value.pageNum = 1;
		selectApi();
	}
};
const clickExport = (type: string) => {
	if (type === 'dept') {
		query.value = JSON.parse(JSON.stringify(exceptionSearchData.value));
	} else {
		query.value = JSON.parse(JSON.stringify(searchData.value));
	}
	//@ts-ignore
	delete query.value.pageSize;
	//@ts-ignore
	delete query.value.pageNum;

	showExport.value = true;
};
const router = useRouter();
const deptName = ref('全国');
const temporaryValue = ref('');

const deptChange = (e: any) => {
	if (e && e.label) {
		if (e.condition) condition.value = e.condition;
		temporaryValue.value = e.label;
		exceptionSearchData.value.deptId = e.value;

	} else {
    condition.value={}
		exceptionSearchData.value.deptId = '';
		temporaryValue.value = defalutValue.value;
	}
  if (tabsValue.value === 'dept') {
    fetchExceptionOrg();
  } else {
    selectBtn();
  }
};

const histogramData = ref<any>({});
const histogram = () => {
	exceptionTotal(searchData.value.deptId).then((res) => {
		if (res.success) {
			histogramData.value = res.data;
			// '缺货', 在缺品后边
			const y = ['通讯异常', '0销量', '镜头遮挡', '开门阻挡', '定位偏移', '定位漂移'];
			// res.data.count6,在7后边
			const data = [res.data.count6, res.data.count5, res.data.count4, res.data.count3, res.data.count2, res.data.count1];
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
const getLine = () => {
	let x: any = [];
	let line1: any = [];
	let line2: any = [];
	let line3: any = [];
	let line4: any = [];
	let line5: any = [];
	let line6: any = [];
	exceptionLine(searchData.value.deptId, lineType.value).then((res) => {
		if (res.success) {
			const apiData = res.data;
			x = res.data.map((i: any) => formatDate(i.reportAt));
			line1 = res.data.map((i: any) => i.count1);
			line2 = res.data.map((i: any) => i.count2);
			line3 = res.data.map((i: any) => i.count3);
			line4 = res.data.map((i: any) => i.count4);
			line5 = res.data.map((i: any) => i.count5);
			line6 = res.data.map((i: any) => i.count6);
			const data = [
				{
					name: '定位漂移',
					data: line1,
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},

				{
					name: '定位偏移',
					data: line2,
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},
				{
					name: '开门阻挡',
					data: line3,
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},
				{
					name: '镜头遮挡',
					data: line4,
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},
				{
					name: '0销量',
					data: line5,
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},
				{
					name: '通讯异常',
					data: line6,
					type: 'bar',
					stack: 'total',
					barWidth: lineType.value == 7 ? '30%' : '40%',
				},
			];
			//@ts-ignore
			const dom = echarts.init(document.getElementById('line'));
			dom.setOption({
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
						console.log(params);
						let result = '';
						if (params.length > 0) {
							result = `${params[0].axisValue}<br/>`;
							let count = 0;

							result += `总计：${apiData[params[0].dataIndex].distinctTotal}<br/>`;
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
						top: '33%',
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
				series: data,
			});
			window.addEventListener('resize', function () {
				console.log('resize');
				// 重新调整图表大小
				dom.resize();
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
const toDetail = (x: string) => {
	router.push({
		path: '/inventory/EquipmentManagementCenter/Details',
		query: {
			assetCode: x,
		},
	});
};
const currentReason = ref<Array<any>>([]);
const currentReasonTime = ref<Array<any>>([]);
const currentIndex = ref(0);
const openImg = (row: any) => {
	exceptionPhoto(row.assetCode).then((res) => {
		if (res.success) {
			showsrcListref.value = res.data.map((i: any) => i.pic);
			currentReason.value = res.data.map((i: any) => i.reasonName);
			currentReasonTime.value = res.data.map((i: any) => i.createAt);
			currentIndex.value = 0;
			showImagePreview.value = true;
		} else {
			currentReason.value = [];
			currentReasonTime.value = [];
			showsrcListref.value = [];
		}
	});
};

const imgSwitch = (e: any) => {
	console.log(e);
	currentIndex.value = e;
};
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
	width: 76px;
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
.link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
.reason {
	position: fixed;
	z-index: 10000;
	top: 5%;
	left: 50%;
	background-color: #5d423c;
	color: white;
	padding: 10px;
	border-radius: 10px;
	transform: translateX(-50%);
	display: flex;
	justify-content: center;
	align-items: center;
}
.reason-time {
	position: fixed;
	z-index: 10000;
	bottom: 10%;
	left: 50%;
	transform: translateX(50%);
	color: white;
}
.mr5 {
	margin-right: 5px;
}
.norem-font{
  font-size: 16px;
}
:deep(.el-tab-pane){
  display: none;
}
:deep(.el-tabs__item){
  font-size: 17px !important;
}
:deep(.el-tabs__nav-wrap:after){
  display: none;
}
.mt5{
  //margin-top: 1px;
}
</style>
