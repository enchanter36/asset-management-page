<template>
	<div class="bg w-full h-full bg-no-repeat">
		<div id="dept-pop" class="flex px-24px justify-between header text-center leading-50px h-65px w-full relative">
			<div>
				<el-popover
					:visible="popVis"
					:popper-style="{ background: '#F8FAFE', borderRadius: '8px', boxShadow: '0px 8px 20px 0px rgba(36, 53, 117, 0.15)' }"
					:show-arrow="false"
					placement="bottom"
					trigger="click"
					width="auto"
				>
					<template #reference>
						<div
							@click="
								() => {
									Local.get('userInfo').roleIds.includes(22) ? '' : (popVis = !popVis);
								}
							"
							:class="Local.get('userInfo').roleIds.includes(22) ? 'cursor-not-allowed' : 'cursor-pointer'"
							class="dept-select flex items-center w-180px justify-between target"
						>
							<el-tooltip
								v-if="renderSearchName.fullName"
								effect="dark"
								:content="renderSearchName.fullName"
								placement="bottom"
								:append-to="targetElement"
							>
								<span class="inline-block overflow-hidden text-ellipsis whitespace-nowrap max-w-120px">{{ renderSearchName.name }}</span>
							</el-tooltip>
							<span v-else class="inline-block overflow-hidden text-ellipsis whitespace-nowrap max-w-120px">{{ renderSearchName.name }}</span>
							<img
								src="@/assets/bigScreen/arrow-down.png"
								class="w-16px h-16px transition-transform duration-300"
								:class="{ 'rotate-180': popVis }"
								alt=""
							/>
						</div>
					</template>
					<div class="">
						<el-select
							clearable
							class="mr-10px dept-select"
							@visible-change="handleSelectVisibleChange"
							remote-show-suffix
							v-model="globalParams.deptName"
							filterable
							remote
							placeholder="请选择组织"
							:remote-method="deptRemoteMethod"
							:loading="deptLoading"
							style="width: 240px"
							@change="changeDept"
						>
							<el-option v-for="item in deptOptions" :key="item.deptId" :value="item.deptName">
								<el-tooltip effect="dark" :content="item.deptAllName" placement="right">
									{{ item.deptName }}
								</el-tooltip>
							</el-option>
						</el-select>
						<el-select-v2
							clearable
							@visible-change="handleSelectVisibleChange"
							remote-show-suffix
							v-model="globalParams.dealerName"
							filterable
							remote
							reserve-keyword
							placeholder="搜索/选择经销商"
							:remote-method="dealerRemoteMethod"
							:loading="dealerLoading"
							style="width: 240px"
							@change="changeDealer"
							:props="{
								label: 'sfaDealerName',
								value: 'userId',
							}"
							:options="dealerOptions"
							class="dealer-select"
						>
							<template #default="{ item }">
								<el-tooltip effect="dark" :content="item.regionName + item.partitionName + item.departmentName + item.officeName" placement="right">
									{{ item.sfaDealerName }}
								</el-tooltip>
							</template>
						</el-select-v2>
						<el-button
							class="ml-10px"
							color="#4977EF"
							@click="
								() => {
									popVis = !popVis;
									refreshAll(true);
								}
							"
						>
							查询
						</el-button>
					</div>
				</el-popover>
				<!-- <el-cascader
					:props="cascaderProps"
					:placeholder="userInfo.deptName"
					size="small"
					ref="cascaderRef"
					class="mb-15px !w-120px"
					@change="refreshAll(true)"
					v-model="globalParams.deptId"
					clearable
					:getCheckedNodes="true"
					:show-all-levels="false"
				/> -->
			</div>
			<div class="text-bold text-32px absolute left-1/2" style="transform: translateX(-50%)">冰箱管理驾驶舱</div>
			<div>
				<el-select size="default" @change="changeYear" v-model="globalParams.year" placeholder="年度" class="!w-120px">
					<el-option v-for="item in years" :key="item" :label="item" :value="item" />
				</el-select>
				<el-select size="default" clearable @change="refreshAll" v-model="globalParams.month" placeholder="月度" class="!w-120px ml-10px">
					<el-option v-for="item in months" :key="item.key" :label="item.name" :value="item.key" />
				</el-select>
			</div>
		</div>
		<el-row class="px-24px py-20px h-[calc(100vh-115px)] overflow-y-hidden">
			<el-col :span="6" class="h-full !flex flex-col justify-between">
				<el-row class="h-3/10 !block">
					<div class="flex items-center mb-8px">
						<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
						<span class="font-bold text-18px mx-5px">数量管理</span>
					</div>
					<div class="h-[calc(100%-30px)] flex flex-col flex-wrap justify-between text-white">
						<div class="w-full blue flex h-3/10 justify-between p-10px">
							<div class="flex flex-col justify-between items-baseline w-3/10">
								<div class="flex justify-center items-center">
									<img src="@/assets/bigScreen/icon_bx.png" class="w-13px h-16px" alt="" />
									<span class="ml-8px">冰箱(台)</span>
								</div>
								<div class="text-26px">{{ transformNumer(quantityManagementData.fridgeCount) }}</div>
							</div>
							<img src="@/assets/bigScreen/dash.png" class="w-2px h-full" alt="" />
							<div class="w-3/10">
								<div class="flex justify-between">
									<span>公司</span>
									<span>占比: {{ quantityManagementData.companyFridgeCountPercent || '--' }}%</span>
								</div>
								<div class="text-20px">
									<span>{{ transformNumer(quantityManagementData.companyFridgeCount) }}</span>
								</div>
							</div>
							<img src="@/assets/bigScreen/dash.png" class="w-2px h-full" alt="" />
							<div class="w-3/10">
								<div class="flex justify-between">
									<span>客户</span>
									<span>占比: {{ quantityManagementData.customerFridgeCountPercent || '--' }}%</span>
								</div>
								<div class="text-20px">
									<span>{{ transformNumer(quantityManagementData.customerFridgeCount) }}</span>
								</div>
							</div>
						</div>
						<div class="flex w-full h-3/10 justify-between">
							<div class="w-1/2 green p-10px mr-8px">
								<div class="flex flex-col justify-between w-full h-full">
									<div class="flex items-center justify-between">
										<div class="flex items-center">
											<img src="@/assets/bigScreen/icon_wd.png" class="w-16px h-16px" alt="" />
											<span class="ml-8px">网点(个)</span>
										</div>
										<span class="text-14px">渗透率:{{ quantityManagementData.fridgeCoverage || '--' }}%</span>
									</div>
									<div class="text-26px">{{ transformNumer(quantityManagementData.branchCount) }}</div>
								</div>
							</div>
							<div class="w-1/2 sky p-10px">
								<div class="flex flex-col justify-between w-full h-full">
									<div class="flex items-center justify-between">
										<div class="flex items-center">
											<img src="@/assets/bigScreen/icon_r.png" class="w-16px h-16px" alt="" />
											<span class="ml-8px">人数(人)</span>
										</div>
										<span class="text-12px">台/人</span>
									</div>
									<div class="text-26px justify-between flex">
										<span>{{ transformNumer(quantityManagementData.personCount) }}</span>
										<span>{{ quantityManagementData.personFridgeCount || '--' }}</span>
									</div>
								</div>
							</div>
						</div>
						<div class="w-full purple flex h-3/10 justify-between p-10px">
							<div class="flex flex-col justify-between items-baseline">
								<div class="flex justify-center items-center">
									<img src="@/assets/bigScreen/icon_mb@2x.png" class="w-18px h-18px" alt="" />
									<span class="ml-8px">投放目标(台)</span>
								</div>
								<div class="text-26px">
									{{ transformNumer(quantityManagementData.targetCount) }}
									<!-- <el-button disabled color="#7461EA" style="border: 1px solid #bbb0ff; border-radius: 4px" size="small">
									<img src="@/assets/bigScreen/icon_add@2x.png" class="w-16px h-16px" alt="" />
									导入
								</el-button> -->
								</div>
							</div>
							<img src="@/assets/bigScreen/dash.png" class="w-2px h-full" alt="" />
							<div class="w-3/10 flex flex-col justify-between items-center">
								<div>达成</div>
								<div class="text-20px">
									<span>{{ transformNumer(quantityManagementData.achieveCount) }}</span>
									<span class="mx-5px">|</span>
									<span>{{ quantityManagementData.achievePercent || '--' }}%</span>
								</div>
							</div>
						</div>
					</div>
				</el-row>
				<el-row class="!block h-3/10">
					<div class="flex items-center mb-8px">
						<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
						<span class="font-bold text-18px mx-5px">质量管理</span>
					</div>
					<!-- <div class="wrapper p-10px h-full w-full" ref="visit" id="visit"></div> -->
					<div class="h-[calc(100%-30px)] h-full w-full flex flex-wrap justify-between items-center">
						<div v-for="(item, index) of qualityArr" :key="item.key" class="wrapper w-[calc(50%-8px)] py-6px px-16px">
							<div class="flex justify-between">
								<span class="text-14px">{{ item.name }}</span>
								<span class="text-12px"
									>{{ item.sub }}: <span style="color: #f08312">{{ qualityManagementData[item.subKey] || '--' }}%</span></span
								>
							</div>
							<div class="flex justify-between items-center mt-10px">
								<span class="text-14px"
									><span class="text-18px">{{ qualityManagementData[item.key] || '--' }}</span> 台</span
								>
								<img :src="getImageUrl('small-icon/' + Number(index + 1) + '.png')" class="w-24px h-24px" alt="" />
							</div>
						</div>
					</div>
				</el-row>
				<el-row class="!block h-3/10">
					<div class="flex items-center mb-8px justify-between">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">渠道渗透率</span>
						</div>
						<!-- <el-date-picker
							value-format="YYYY-MM"
							@change="fetchFridgeBrand"
							:disabled-date="disabledDate"
							v-model="realMonth"
							type="month"
							disabled
							class="!w-120px !cursor-default"
							placeholder="月份"
							size="small"
						/> -->
					</div>
					<div class="wrapper h-[calc(100%-30px)] p-10px !pb-0 flex flex-col overflow-y-auto justify-between">
						<!-- <div class="wrapper h-[calc(100%-30px)] p-10px flex flex-col justify-between"> -->
						<div class="flex-1" ref="penetrationChart" id="penetrationChart"></div>
						<!-- <img src="@/assets/bigScreen/fake1.png" alt="" /> -->
					</div>
				</el-row>
			</el-col>
			<el-col :span="12" class="h-full px-15px !flex flex-col justify-between">
				<el-row class="h-13/20 !block">
					<div class="flex items-center mb-8px justify-between">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">区域分布</span>
						</div>
						<!-- <div class="flex gap-2">
							<el-button size="small" :type="mapType === 'echarts' ? 'primary' : 'default'" :disabled="dealerSelected" @click="toggleMap('echarts')"> ECharts地图 </el-button>
							<el-button size="small" :type="mapType === 'amap' ? 'primary' : 'default'" @click="toggleMap('amap')"> 高德地图 </el-button>
						</div> -->
					</div>
					<div class="flex justify-around w-full">
						<div class="text-center">
							<div class="text-16px font-bold">在店冰箱(台)</div>
							<div class="money my-10px" v-show="cumulativeSales.inStoreDevCount.length !== 0">
								<span v-for="(item, idx) of cumulativeSales?.inStoreDevCount" :class="item === ',' ? 'px-5px' : 'p-5px ml-5px'" :key="idx">
									{{ item === ',' ? '' : item }}
								</span>
							</div>
							<div class="text-14px" style="color: #235494">使用率:{{ cumulativeSales?.inStorePercent || '--' }}%</div>
						</div>
						<div class="text-center">
							<div class="text-16px font-bold">累计销额(元)</div>
							<div class="amount my-10px" v-show="cumulativeSales.totalSales.length !== 0">
								<span v-for="(item, idx) of cumulativeSales?.totalSales" :class="item === ',' ? 'px-5px' : 'p-5px ml-5px'" :key="idx">
									{{ item === ',' ? '' : item }}
								</span>
							</div>
							<div class="text-14px" style="color: #235494">
								{{ globalParams.year ? '台均销额' : '台均月销额' }}:{{ cumulativeSales?.avgSales || '--' }}元
							</div>
						</div>
					</div>
					<div v-show="mapType === 'echarts'" id="map" ref="map" class="h-[calc(100%-120px)] w-full"></div>
					<div v-show="mapType === 'amap'" id="amap" ref="amap" class="h-[calc(100%-120px)] w-full mt-10px"></div>
					<img v-show="mapType === 'echarts'" src="@/assets/bigScreen/island.png" alt="" class="w-80px z-10 absolute right-10px bottom-0px" />
				</el-row>
				<el-row class="!block h-3/10">
					<div class="flex items-center mb-8px justify-between">
						<div class="flex items-center justify-between w-full">
							<div class="flex items-center">
								<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
								<span class="font-bold text-18px mx-5px">冰冻成绩单</span>
							</div>
						</div>
						<!-- <el-date-picker
							value-format="YYYY-MM"
							@change="fetchFridgeList"
							:disabled-date="disabledDate"
							v-model="listMonth"
							type="month"
							class="!w-120px"
							placeholder="月份"
							size="small"
						/> -->
					</div>
					<div class="wrapper p-10px w-full h-[calc(100%-30px)]">
						<el-table
							id="tableRef"
							@scroll="handleScroll"
							:cell-style="{ padding: '0px', border: 'none', borderBottom: '1px solid rgba(0,0,0,0.06)', fontSize: '12px' }"
							:row-style="{ background: 'white' }"
							:header-cell-style="{
								background: 'rgba(0,0,0,0.02)',
								color: '#666666',
								padding: '0px !important',
								border: '1px solid rgba(0,0,0,0.06)',
								borderRight: '1px',
							}"
							height="100%"
							:data="fridgeScoreV2Data"
							style="width: 100%"
						>
							<el-table-column
								:sortable="item.sortable"
								align="center"
								:width="item.width"
								:prop="item.prop"
								:label="item.label"
								v-for="item of column"
								:key="item.label"
							>
								<template v-slot:header="scope">
									<div class="flex items-center justify-center">
										<el-tooltip effect="dark" :content="scope.column.label" placement="top">
											<span class="inline-block overflow-hidden text-ellipsis whitespace-nowrap max-w-120px">{{ scope.column.label }}</span>
										</el-tooltip>
										<img
											@click="handleSortChange('', scope.column.property)"
											v-if="scope.column.sortable && item.showSortIcon === 'descending'"
											class="w-16px h-16px ml-5px"
											src="@/assets/bigScreen/icon_px.png"
										/>
										<img
											@click="handleSortChange(2, scope.column.property)"
											v-if="scope.column.sortable && item.showSortIcon === 'none'"
											class="w-16px h-16px ml-5px"
											src="@/assets/bigScreen/icon_pxh.png"
										/>
									</div>
								</template>
								<template #default="scope">
									<slot v-if="item.prop === 'totalSales' || item.prop === 'salesVolume'" :name="scope.column.property" :row="scope.row">
										{{ addThousand(scope.row[scope.column.property]) || '--' }}
									</slot>
									<div class="flex pl-10px items-center" v-else-if="item.prop === 'name'">
										<div class="mr-10px h-16px rounded-full text-center line-height-16px min-w-16px" style="background: #d3def6; color: #646494">
											{{ scope.row.serialNum }}
										</div>
										<el-tooltip
											effect="dark"
											:content="scope.row[scope.column.property]"
											placement="top"
											:disabled="scope.row[scope.column.property].length <= 8"
										>
											<span
												:style="scope.row.flag === 3 ? 'color: #3064BD; text-decoration-line: underline;cursor: pointer;' : ''"
												@click="
													scope.row.flag === 3
														? $router.push(
																`/bigScreen/detail/${scope.row.id}/${globalParams.year}/${globalParams.month || ''}/${
																	scope.row.name
																}/${renderSearchName.fullName}`
														  )
														: null
												"
												class="inline-block overflow-hidden text-ellipsis whitespace-nowrap max-w-120px"
											>
												{{ scope.row[scope.column.property] || '--' }}
											</span>
										</el-tooltip>
										<span
											v-if="scope.row.flag === 2"
											class="text-10px rounded-2px px-4px ml-10px line-height-14px"
											style="color: #4977ef; border: 1px solid #4977ef"
										>
											经销商
										</span>
									</div>
									<span v-else>{{ scope.row[scope.column.property] || '--' }}</span>
								</template>
							</el-table-column>
						</el-table>
					</div>
				</el-row>
			</el-col>
			<el-col :span="6" class="h-full !flex flex-col justify-between">
				<el-row class="!block h-2/5">
					<div class="flex items-center mb-8px justify-between">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">产品冰冻</span>
						</div>
						<!-- <el-date-picker type="month" placeholder="请选择月份" size="default" class="!w-150px" /> -->
					</div>
					<div class="wrapper p-16px h-[calc(100%-30px)] flex flex-col justify-between">
						<div class="flex-1 w-full" ref="cold" id="cold">单位：%/次</div>
						<div
							class="h-20px leading-20px rounded-3px w-full text-white text-12px"
							style="box-shadow: 0px 2px 4px 0px rgba(154, 163, 183, 0.8); background: linear-gradient(137deg, #56adeb 0%, #270049 100%)"
						>
							其他 冰冻率: {{ others.subValue || '--' }}% 台数: {{ others.count || '--' }}
						</div>
					</div>
				</el-row>
				<el-row class="!block h-2/10">
					<div class="flex items-center mb-8px justify-between w-full">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">资产管理</span>
						</div>
						<!-- <el-date-picker
							value-format="YYYY-MM"
							@change="fetchFridgeSalesMap"
							:disabled-date="disabledDate"
							v-model="realMonth"
							type="month"
							class="!w-120px"
							placeholder="月份"
							disabled
							size="small"
						/> -->
					</div>
					<div class="flex justify-between wrapper p-10px w-full h-[calc(100%-30px)]">
						<div>
							<div class="text-20px text-center">{{ transformNumer(assetManagementData.assetCheck) }}</div>
							<div class="relative">
								<div class="text-14px absolute transform -translate-x-50% left-1/2 top-10px font-bold">
									{{ assetManagementData.checkRate || '--' }}%
								</div>
								<img src="@/assets/bigScreen/img_zcgl@2x.png" class="w-90px h-68px" alt="" />
								<div class="text-center -mt-10px">资产盘点</div>
							</div>
						</div>
						<div>
							<div class="text-20px text-center">{{ transformNumer(assetManagementData.waitTransfer) }}</div>
							<div class="relative">
								<div class="text-14px absolute transform -translate-x-50% left-1/2 top-10px font-bold">
									{{ assetManagementData.transferRate || '--' }}%
								</div>
								<img src="@/assets/bigScreen/img_zcgl@2x.png" class="w-90px h-68px" alt="" />
								<div class="text-center -mt-10px">待交接</div>
							</div>
						</div>
						<div>
							<div class="text-20px text-center">{{ transformNumer(assetManagementData.fault) }}</div>
							<div class="relative">
								<div class="text-14px absolute transform -translate-x-50% left-1/2 top-10px font-bold">
									{{ assetManagementData.faultRate || '--' }}%
								</div>
								<img src="@/assets/bigScreen/img_zcgl@2x.png" class="w-90px h-68px" alt="" />
								<div class="text-center -mt-10px">设备故障</div>
							</div>
						</div>
					</div>
				</el-row>
				<el-row class="!block h-3/10">
					<div class="flex items-center mb-8px justify-between w-full">
						<div class="flex items-center">
							<img src="@/assets/bigScreen/img_t.png" alt="" class="w-20px h-10px" />
							<span class="font-bold text-18px mx-5px">经营风险</span>
						</div>
						<!-- <span class="text-gray-500">
							异常总数:
							<span style="color: #f08312">{{ operationalRiskData.abnormalTotal || '--' }} </span>
							台(占比{{ operationalRiskData.abnormalTotalPercent || '--' }})
						</span> -->
					</div>
					<div class="wrapper flex flex-wrap justify-between flex-col items-center p-10px h-[calc(100%-30px)] w-full">
						<div v-for="item of riskArr" :key="item.key" class="flex h-3/10 w-9/20 border border-solid border-gray-300 rounded-8px">
							<div
								class="text-12px write-vertical-right text-white px-8px flex items-center justify-center rounded-l-8px"
								:style="{ background: item.color }"
							>
								{{ item.name }}
							</div>
							<div class="px-20px flex-1 justify-center flex flex-col">
								<div class="flex justify-between items-center mb-5px">
									<span>
										<span class="text-16px">{{ operationalRiskData[item.key] || '--' }}</span> 台
									</span>
									<el-tooltip effect="dark" :content="item.tooltip" placement="top">
										<img class="w-16px h-16px cursor-pointer" src="@/assets/wenhao.png" alt="" />
									</el-tooltip>
								</div>
								<div class="text-12px">占比{{ operationalRiskData[item.subKey] || '--' }}%</div>
								<!-- <img src="@/assets/bigScreen/fake2.png" alt="" class="w-40px" /> -->
							</div>
						</div>
					</div>
				</el-row>
			</el-col>
		</el-row>
	</div>
</template>
<script lang="ts" setup name="新经营驾驶舱">
import echartMapJson from './map.json';
import useResize from '/@/hooks/useChartResize';
import * as echarts from 'echarts';
import AMapLoader from '@amap/amap-jsapi-loader';
window._AMapSecurityConfig = {
	securityJsCode: '6c5db86367eadc38f7726e136389311c',
};
import {
	fetchDepartListApi,
	fetchOperationalRiskApi,
	fetchQuantityManagementApi,
	fetchQualityManagementApi,
	fetchFridgeScoreV2Api,
	fetchAssetManagementApi,
	fetchFridgeCountApi,
	fetchFridgeSalesMapApi,
	fetchMapDeptApi,
	fetchFridgeBrandApi,
	fetchFridgeAbnormalApi,
	fetchFridgeCumulativeSalesV2Api,
	fetchMapJsonV2Api,
	fetchDealerApi,
	fetchPenetrationRateApi,
} from '/@/api/screen';
import { Local } from '/@/utils/storage';
import dayjs, { Dayjs } from 'dayjs';

var coldChart: echarts.ECharts | null;
var mapChart: echarts.ECharts | null;
var penetrationChartInstance: echarts.ECharts | null;

const getImageUrl = (name: string) => new URL(`../../assets/bigScreen/${name}`, import.meta.url).href;

class globalParamsClass {
	flag: number | null = null;
	id: number | null = Local.get('userInfo').roleIds.includes(22) ? Local.get('userInfo').id : Local.get('userInfo').deptId;
	dealerUserId: number | null = Local.get('userInfo').roleIds.includes(22) ? Local.get('userInfo').id : null;
	deptId: number | null = Local.get('userInfo').deptId;
	month: string | null = dayjs().date() === 1 ? dayjs().subtract(1, 'month').format('MM') : dayjs().format('MM');
	year: string | number | null = dayjs().format('YYYY');
	adCode: string | null = '';
	deptName: string | null = '';
	dealerName: string | null = Local.get('userInfo').roleIds.includes(22) ? Local.get('userInfo').name : '';
	fullName: string | null = Local.get('userInfo').roleIds.includes(22) ? Local.get('userInfo').name : '';
	pageNum: number = 1;
	orderField: number | null = 1;
	orderType: number | string = 2;
	totalSize: number = 0;
}

const riskArr = [
	{ name: '在库闲置', key: 'count1', subKey: 'dullPercent', color: '#5C9DFF', tooltip: '淡季库龄超过90天,旺季库龄超过20天(旺季:4——9月)' },
	{ name: '低纯度', key: 'count4', subKey: 'lowPurityPercent', color: '#5C9DFF', tooltip: '昨日纯度≤60%' },
	{ name: '镜头遮挡', key: 'cameraBlock', subKey: 'cameraBlockPercent', color: '#6CCAAD', tooltip: '近3日一直上传主观遮挡照片' },
	{ name: '在店闲置', key: 'count2', subKey: 'idlePercent', color: '#57C7ED', tooltip: '淡季超过30天未开机,旺季超过7天未开机' },
	{ name: '低销量', key: 'count5', subKey: 'lowSalesPercent', color: '#57C7ED', tooltip: '近30天月销≤10箱' },
	{ name: '定位偏移', key: 'positionOffset', subKey: 'positionOffsetPercent', color: '#A691EA', tooltip: '定位稳定&门店与冰箱距离超过1000米' },
];
const qualityArr = [
	{ name: '在店冰箱', key: 'inStoreDevCount', subKey: 'inStorePercent', sub: '使用率', color: '#5C9DFF' },
	{ name: '在线冰箱', key: 'onlineCount', subKey: 'onlinePercent', sub: '开机率' },
	{ name: '旬访', key: 'visitCount', subKey: 'visitPercent', color: '#6CCAAD', sub: '占比' },
	{ name: '纯度>70%', key: 'pureCount', subKey: 'purePercent', sub: '占比', color: '#57C7ED' },
	{ name: '月销>300元', key: 'saleCount', subKey: 'salePercent', sub: '占比', color: '#5C9DFF' },
	{ name: '付费陈列', key: 'displayCount', subKey: 'displayPercent', color: '#A691EA', sub: '占比' },
];
const disabledDate = (current: Dayjs) => current && current > dayjs().endOf('day');
const years = Array.from({ length: new Date().getFullYear() - 2023 }, (_, i) => String(2024 + i));
const generateMonthsUntilCurrent = (currentMonth: number) => {
	const months = [];
	const today = new Date();
	const isFirstDayOfMonth = today.getDate() === 1;
	console.log(today);
	// 如果是每月1号，则生成到上个月
	const endMonth = isFirstDayOfMonth ? currentMonth - 1 : currentMonth;
	for (let i = 0; i <= endMonth; i++) {
		const monthNumber = (i + 1).toString().padStart(2, '0');
		const monthName = `${i + 1}月`;
		months.push({ name: monthName, key: monthNumber });
	}
	return months;
};
const months = ref<any>([]);
months.value = generateMonthsUntilCurrent(new Date().getMonth());
const realMonth = ref<string>('');
const globalParams = ref<globalParamsClass>(new globalParamsClass());
const userInfo = Local.get('userInfo');
const visit = ref(null);
const cold = ref(null);
const map = ref(null);
const amap = ref(null);
const penetrationChart = ref(null);
const coldLoading = ref<boolean>(false);
const mapLoading = ref<boolean>(false);
const penetrationLoading = ref<boolean>(false);
const riskLoading = ref<boolean>(false);
const loadSalesMap = ref<boolean>(false);
const fridgeCount = ref<any>({});
const cascaderRef = ref<any>(null);
const salesMap = ref<any>([]);
const others = ref<any>({});
const cumulativeSales = ref<any>({
	totalSales: [],
	inStoreDevCount: [],
});
const riskData = ref<any>([]);
const mapType = ref<'echarts' | 'amap' | ''>('');
let amapInstance: any = null;
let amapMarkers: any[] = [];
const operationalRiskData = ref<any>({});
const quantityManagementData = ref<any>({});
const qualityManagementData = ref<any>({});
const fridgeScoreV2Data = ref<any>([]);
// const salesMapMonth = ref(dayjs().subtract(1, 'month').format('YYYY-MM'));
const column = [
	{ prop: 'name', label: '排名', width: 120 },
	{ prop: 'inStoreDevCount', label: '在店冰箱', sortable: 'custom', showSortIcon: 'descending' },
	{ prop: 'onlineCount', label: '在线冰箱', sortable: 'custom', showSortIcon: 'none' },
	{ prop: 'saleCount', label: '月销>300', sortable: 'custom', showSortIcon: 'none' },
	{ prop: 'pureCount', label: '纯度>70%', sortable: 'custom', showSortIcon: 'none' },
	// { prop: 'checkPercent', label: '盘点率', width: 80, sortable: 'custom', showSortIcon: 'none' },
];
const targetElement = ref('');
const assetManagementData = ref<any>({});
const showSortIcon = ref<string>('none');

// 挂到popover上
const popVis = ref(false);

const handleSelectVisibleChange = (visible: boolean) => {
	console.log(visible);
	if (visible) {
		if (!popVis.value) {
			popVis.value = true;
		}
	}
};

// 远程搜索
interface ListItem {
	deptId: number;
	deptName: string;
	deptAllName: string;
}

interface ListDealerItem {
	userId: number;
	sfaDealerName: string;
	officeName: string;
	departmentName: string;
	partitionName: string;
	regionName: string;
	sfaDealerCode: string;
}
const deptOptions = ref<ListItem[]>([]);
const deptLoading = ref<boolean>(false);
const dealerOptions = ref<ListDealerItem[]>([]);
const dealerLoading = ref<boolean>(false);

const route = useRoute();

const initFlag = () => {
	if (route.path.includes('/bigScreen/detail')) {
		globalParams.value.flag = 3;
	} else if (userInfo.roleIds?.includes(22)) {
		globalParams.value.flag = 2;
	} else {
		globalParams.value.flag = 1;
	}
};
initFlag();

const deptRemoteMethod = async (query: string) => {
	if (query) {
		deptLoading.value = true;
		try {
			const { data } = await fetchDepartListApi({ deptName: query });
			deptOptions.value = data;
		} finally {
			deptLoading.value = false;
		}
	} else {
		deptOptions.value = [];
	}
};

const dealerRemoteMethod = async (dealerName: string) => {
	if (dealerName) {
		dealerLoading.value = true;
		try {
			const { data } = await fetchDealerApi({ dealerName });
			dealerOptions.value = data;
		} finally {
			dealerLoading.value = false;
		}
	} else {
		dealerOptions.value = [];
	}
};

// 无限滚动
const handleScroll = ({ _, scrollTop }: { _: number; scrollTop: number }) => {
	const scrollDom = document.getElementById('tableRef');
	const contentDom = document.getElementById('tableRef')?.querySelector('.el-table__body-wrapper table') as HTMLElement;
	if (!scrollDom || !contentDom) return;
	if (scrollDom.scrollHeight + scrollTop >= contentDom.clientHeight) {
		// 当接近底部时加载更多数据
		if (fridgeScoreV2Data.value.length < globalParams.value.totalSize) {
			globalParams.value.pageNum++;
			fetchFridgeScoreV2();
		}
	}
};

const renderSearchName = computed(() => {
	if (globalParams.value.deptName) {
		return { name: globalParams.value.deptName, fullName: globalParams.value.fullName };
	} else if (globalParams.value.dealerName) {
		return { name: globalParams.value.dealerName, fullName: globalParams.value.fullName };
	} else {
		return { name: userInfo.deptName, fullName: userInfo.deptAllName };
	}
});

// const dealerSelected = computed(() => !!globalParams.value.dealerUserId);

// watch(
// 	() => globalParams.value.dealerUserId,
// 	(dealerUserId) => {
// 		if (dealerUserId) {
// 			mapType.value = 'amap';
// 			nextTick(() => initAmap());
// 		} else {
// 			mapType.value = 'echarts';
// 		}
// 	}
// );

const changeDept = (val: any) => {
	if (val) {
		globalParams.value.dealerName = '';
		const selectedDept = deptOptions.value.find((item) => item.deptName === val);
		if (selectedDept) {
			globalParams.value.fullName = selectedDept.deptAllName;
			globalParams.value.deptId = selectedDept.deptId;
			globalParams.value.id = selectedDept.deptId;
			//清空经销商
			globalParams.value.dealerName = '';
			globalParams.value.flag = 1;
			globalParams.value.dealerUserId = null;
		}
	} else {
		resetParmas();
		initFlag();
	}
};

const changeDealer = (val: any) => {
	console.log(val);
	if (val) {
		globalParams.value.dealerName = '';
		const selectedDealer = dealerOptions.value.find((item) => item.userId === val || item.sfaDealerName === val);
		console.log(selectedDealer);
		if (selectedDealer) {
			globalParams.value.dealerName = selectedDealer.sfaDealerName;
			globalParams.value.dealerUserId = selectedDealer.userId;
			globalParams.value.fullName =
				selectedDealer.regionName +
				selectedDealer.partitionName +
				selectedDealer.departmentName +
				selectedDealer.officeName +
				selectedDealer.sfaDealerName;
			//清空组织
			globalParams.value.deptId = null;
			globalParams.value.deptName = null;
			globalParams.value.id = selectedDealer.userId;
			globalParams.value.flag = 2;
		}
	} else {
		resetParmas();
		initFlag();
	}
};

const resetParmas = () => {
	globalParams.value.dealerUserId = null;
	globalParams.value.dealerName = '';
	// mapType.value = 'echarts';
	globalParams.value.id = Local.get('userInfo').deptId;
	globalParams.value.deptId = Local.get('userInfo').deptId;
	globalParams.value.fullName = userInfo.deptAllName;
};

const transformNumer = (number: number | string) => {
	if (number) {
		var str = number.toString();
		var reg = str.indexOf('.') > -1 ? /(\d)(?=(\d{3})+\.)/g : /(\d)(?=(?:\d{3})+$)/g;
		return str.replace(reg, '$1,');
	} else {
		return '--';
	}
};

const fetchFridgeCount = async () => {
	nextTick(() => {
		if (cascaderRef.value && cascaderRef.value.popperVisible) {
			cascaderRef.value.togglePopperVisible();
		}
	});
	const { data } = await fetchFridgeCountApi({
		deptId:
			globalParams.value.deptId && globalParams.value.deptId?.length !== 0 ? globalParams.value.deptId![globalParams.value.deptId!.length - 1] : null,
	});
	fridgeCount.value = data;
};

const fetchFridgeCumulativeSales = async () => {
	const { data } = await fetchFridgeCumulativeSalesV2Api(globalParams.value);
	data.totalSales = addThousand(data.totalSales, 4).split('');
	data.inStoreDevCount = addThousand(data.inStoreDevCount, 4).split('');
	cumulativeSales.value = data;
};

const fetchOperationalRisk = async () => {
	const { data } = await fetchOperationalRiskApi(globalParams.value);
	operationalRiskData.value = data;
};

const fetchQuantityManagement = async () => {
	const { data } = await fetchQuantityManagementApi(globalParams.value);
	quantityManagementData.value = data;
};

const fetchQualityManagement = async () => {
	const { data } = await fetchQualityManagementApi(globalParams.value);
	qualityManagementData.value = data;
};

const fetchFridgeScoreV2 = async () => {
	const { data } = await fetchFridgeScoreV2Api(globalParams.value);
	const startIndex = fridgeScoreV2Data.value.length;
	fridgeScoreV2Data.value.push(...data.records.map((item: any, index: number) => ({ ...item, serialNum: startIndex + index + 1 })));
	globalParams.value.totalSize = data.total;
};

const handleSortChange = (orderType: number | string, orderField: string) => {
	column.forEach((item) => {
		if (item.prop === orderField) {
			if (item.showSortIcon === 'none') {
				item.showSortIcon = 'descending';
			} else {
				item.showSortIcon = 'none';
			}
		} else {
			item.showSortIcon = 'none';
		}
	});
	const fieldMap: Record<string, number> = {
		inStoreDevCount: 1,
		onlineCount: 2,
		saleCount: 3,
		pureCount: 4,
		checkPercent: 5,
	};
	globalParams.value.orderField = fieldMap[orderField];
	globalParams.value.orderType = orderType;
	fridgeScoreV2Data.value = [];
	globalParams.value.pageNum = 1;
	if (orderType === 2) {
		showSortIcon.value = 'descending';
	} else {
		showSortIcon.value = 'none';
	}
	fetchFridgeScoreV2();
};

const fetchAssetManagement = async () => {
	const { data } = await fetchAssetManagementApi(globalParams.value);
	assetManagementData.value = data;
};

const addThousand = (value: number, sep: number = 3) => {
	if (sep === 4) {
		const parts = String(value).split('.');
		parts[0] = parts[0].replace(/\B(?=(\d{4})+(?!\d))/g, ',');
		return parts.join('.');
	} else {
		const parts = String(value).split('.');
		parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
		return parts.join('.');
	}
};

const fetchBrandColor = (name: string) => {
	if (name === '苏打水') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#42C6BF' },
			{ offset: 1, color: '#6CD4D8' },
		]);
	} else if (name === '冷萃') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#967D7B' },
			{ offset: 1, color: '#570F0F' },
		]);
	} else if (name === '其他') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#56ADEB' },
			{ offset: 1, color: '#270049' },
		]);
	} else if (name === 'C1天') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#C6C442' },
			{ offset: 1, color: '#D8D16C' },
		]);
	} else if (name === '凉白开') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#C64242' },
			{ offset: 1, color: '#D86C6C' },
		]);
	} else if (name === '茶系列') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#6CD875' },
			{ offset: 1, color: '#42C68E' },
		]);
	} else if (name === '天豹') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#FF7100' },
			{ offset: 1, color: '#D7AD6A' },
		]);
	} else if (name === '芒顿') {
		return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
			{ offset: 0, color: '#5342C6' },
			{ offset: 1, color: '#6A96D7' },
		]);
	}
};

const fetchFridgeBrand = async (lastMonth?: string) => {
	const { data } = await fetchFridgeBrandApi(
		Object.assign(
			{
				month: globalParams.value.year + '-' + (globalParams.value.month ? globalParams.value.month : dayjs().format('MM')),
			},
			{
				deptId: globalParams.value.id,
				dealerUserId: globalParams.value.dealerUserId,
			}
		)
	);
	const filter = data.filter((item: { name: string }) => item.name !== '其他');
	others.value = data.filter((item: { name: string }) => item.name === '其他')[0];
	const empty = filter.every((item: { count: number; subValue: number }) => (!item.count || item.count == 0) && item.subValue == 0);
	// count 台数int subValue 冰冻率 int value 排面
	if (empty) {
		// 如果都是空的 都等于1才能显示出来
		filter.map((item: { count: number; subValue: number; empty: boolean }) => {
			item.count = 1;
			item.subValue = 1;
			item.empty = true;
		});
	}
	filter.map((item: any) => {
		// item.count = item.value;
		item.value = item.subValue;
		item.itemStyle = {
			color: fetchBrandColor(item.name),
		};
		if (item.name === '其他') {
			item.real = {
				count: item.count,
				subValue: item.subValue,
			};
			item.count = 5;
			item.special = true;
			item.value = 5;
			item.subValue = 5;
		}
	});
	filter.sort((a: { subValue: number }, b: { subValue: number }) => b.subValue - a.subValue);
	filter[0].value = filter[0].value + 1;
	filter[0].special = true;
	coldLoading.value = false;
	nextTick(() => {
		if (!coldChart) coldChart = echarts.init(cold.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		option = {
			tooltip: {
				formatter: (info: any) => {
					const subValue = info.data?.empty ? 0 : info.data?.name === '其他' ? info.data?.real.subValue : info.data?.subValue;
					const count = info.data?.empty ? 0 : info.data?.name === '其他' ? info.data?.real.count : info.data?.count;
					return ['<div>' + info.name + '</div>', '<div>' + '冰冻率:' + subValue + '%' + '</div> <div>' + '台数:' + count + '</div>'].join('');
				},
			},
			series: [
				{
					breadcrumb: {
						show: false,
					},
					roam: false,
					left: '0%',
					right: '0%',
					nodeClick: false,
					top: '2%',
					bottom: '2%',
					type: 'treemap',
					label: {
						// backgroundColor: '#fff',
						// color: '#000',
						// position: ['5%', '5%'],
						formatter: (params: any) => {
							const maxName = filter[0].name;
							const subValue = params.data?.empty ? 0 : params.data?.subValue;
							const count = params.data?.empty ? 0 : params.data?.count;
							let arr = [
								'{name|' + params.name + '}',
								// '{budget|' + subValue + '%' + '}',
								// '{rightBudget|' + params.data?.count + '}',
								params.name === maxName ? '{budget|' + '冰冻率: ' + subValue + '%' + '}' : '{budget|' + subValue + '%' + '}',
								params.name === maxName ? '{rightBudget|' + '台数: ' + count + '}' : '{rightBudget|' + count + '}',
							];
							return arr.join('\n');
						},
						rich: {
							budget: {
								fontSize: 12,
								padding: [5, 0],
							},
							rightBudget: {
								fontSize: 12,
								// padding: [0, 10, 0, 0],
							},
							right: {
								padding: [0, 0, 0, 20],
							},
							name: {
								padding: [5, 0, 0],
								fontSize: 12,
								color: '#fff',
							},
						},
					},
					itemStyle: {
						gapWidth: 4,
						borderRadius: 3,
						shadowBlur: 4,
						shadowColor: 'rgba(154, 163, 183, 0.8)',
						shadowOffsetX: 0,
						shadowOffsetY: 2,
					},
					data: filter,
				},
			],
		};
		option && coldChart.setOption(option);
	});
};

const fetchMap = async (needClear = true) => {
	try {
		const { data } = await fetchMapJsonV2Api(globalParams.value);
		console.log(data);
		// 如果是全国的使用本地json
		let mapJson: any = null;
		if (!data.areaCode) {
			mapJson = echartMapJson.data;
		} else {
			mapJson = data.mapJson;
		}
		nextTick(() => {
			if (!mapChart) mapChart = echarts.init(map.value as unknown as HTMLElement);
			echarts.registerMap('map', mapJson);
			const option = {
				tooltip: {
					show: true,
					trigger: 'item',
					position: function (point, params, dom, rect, size) {
						var x = 0; // x坐标位置
						var y = 0; // y坐标位置
						// 当前鼠标位置
						var pointX = point[0];
						var pointY = point[1];
						// 提示框大小
						var boxWidth = size.contentSize[0];
						var boxHeight = size.contentSize[1];

						// boxWidth > pointX 说明鼠标左边放不下提示框
						if (boxWidth > pointX) {
							x = pointX + 10;
						} else {
							// 左边放的下
							x = pointX - boxWidth - 10;
						}

						// boxHeight > pointY 说明鼠标上边放不下提示框
						if (boxHeight > pointY) {
							y = 5;
						} else {
							// 上边放得下
							y = pointY - boxHeight;
						}
						return [x, y];
					},
					enterable: true,
					// confine: true,
					triggerOn: 'mousemove',
					extraCssText: 'border: none; padding: 0; box-shadow: none; background: transparent;',
					formatter: function (params: { value: unknown; data: { outerNum: null; reportAt: any; innerNum: any; totalNum: any; areaName: any } }) {
						if (Number.isNaN(params.value)) {
							return '';
						} else {
							if (params.data.outerNum !== null) {
								return `
								<div class="bg-white rounded-8px text-14px px-12px py-7px text-black" style="line-height: 1.8;">
									<div style="font-weight: bold; margin-bottom: 8px;">${params.data.reportAt || '--'}</div>
									<div>市区 ${params.data.innerNum || 0} 台</div>
									<div>外部 ${params.data.outerNum || 0} 台</div>
									<div>合计 ${params.data.totalNum || 0} 台</div>
								</div>
							`;
							} else {
								return `
								<div class="bg-white rounded-8px text-14px px-12px py-7px text-black" style="line-height: 1.8;">
									<div style="font-weight: bold; margin-bottom: 8px;">${params.data.reportAt || '--'}</div>
									<div>${params.data.areaName} ${params.data.totalNum || 0} 台</div>
								</div>
							`;
							}
						}
					},
				},
				visualMap: {
					left: 20,
					bottom: 20,
					showLabel: !0,
					pieces: fetchRange(data),
					show: !0,
					textStyle: {
						fontSize: 12,
					},
					itemWidth: 12,
					itemHeight: 12,
				},
				geo: [
					{
						map: 'map',
						aspectScale: 0.85,
						zoom: 0.55, // 缩放
						layoutCenter: ['50%', '50%'],
						layoutSize: '180%',
						show: true,
						roam: false,
						label: {
							show: false,
						},
						itemStyle: {
							normal: {
								borderColor: '#c0f3fb',
								borderWidth: 1,
								// shadowColor: '#8cd3ef',
								// shadowOffsetY: 10,
								// shadowBlur: 120,
								areaColor: '#EEF7FF',
							},
						},
						emphasis: {
							label: {
								show: false,
							},
						},
					},
					// 重影
					{
						type: 'map',
						map: 'map',
						zlevel: -1,
						aspectScale: 0.85,
						zoom: 0.55, // 缩放
						layoutCenter: ['50.5%', '51%'],
						layoutSize: '180%',
						roam: false,
						silent: true,
						label: {
							show: false,
						},
						itemStyle: {
							normal: {
								borderWidth: 0,
								// borderColor:"rgba(17, 149, 216,0.6)",
								borderColor: 'rgba(58,149,253,0.8)',
								// shadowColor: 'rgba(172, 122, 255,0.5)',
								// shadowOffsetY: 5,
								// shadowBlur: 15,
								areaColor: '#7287D5',
							},
						},
						emphasis: {
							label: {
								show: false,
							},
						},
					},
					{
						type: 'map',
						map: 'map',
						zlevel: -2,
						aspectScale: 0.85,
						zoom: 0.55, // 缩放
						layoutCenter: ['51%', '52%'],
						layoutSize: '180%',
						roam: false,
						silent: true,
						label: {
							show: false,
						},
						itemStyle: {
							normal: {
								borderWidth: 0,
								// borderColor: "rgba(57, 132, 188,0.4)",
								borderColor: 'rgba(58,149,253,0.6)',
								// shadowColor: 'rgba(65, 214, 255,1)',
								// shadowOffsetY: 5,
								// shadowBlur: 15,
								areaColor: '#677BC5',
							},
						},
						emphasis: {
							label: {
								show: false,
							},
						},
					},
				],
				// visualMap: {
				// 	show: false,
				// 	min: 1,
				// 	max: 34,
				// 	inRange: {
				// 		color: ['#ffffff'], // 禁用默认颜色映射
				// 	},
				// },
				series: [
					{
						name: '',
						type: 'map',
						selectedMode: false,
						map: 'map', // 自定义扩展图表类型
						aspectScale: 0.85,
						zoom: 0.55, // 缩放
						showLegendSymbol: true,
						label: {
							show: false,
						},
						layoutCenter: ['50%', '50%'],
						layoutSize: '180%',
						markPoint: {
							symbol: 'none',
						},
						itemStyle: {
							areaColor: '#EEF7FF',
							// areaColor: {
							// 	type: 'linear',
							// 	x: 0,
							// 	y: 0,
							// 	x2: 0,
							// 	y2: 1,
							// 	colorStops: [
							// 		{
							// 			offset: 0,
							// 			color: '#E0EDFE',
							// 		},
							// 		{
							// 			offset: 1,
							// 			color: '#E9F2FE',
							// 		},
							// 	],
							// },
							borderColor: '#a0c2ef',
							borderWidth: 1,
							emphasis: {
								show: false,
							},
						},
						emphasis: {
							disabled: true,
							label: {
								show: false,
							},
						},
						// { name: '河南省', value: 52, itemStyle: { normal: { areaColor: 'red' } } },
						data: data.items.map((item: any, index: number) => ({
							name: item.areaName,
							value: Number(item.totalNum),
							...item,
						})),
					},
				],
			};
			console.log(
				data.items.map((item: any, index: number) => ({
					name: item.areaName,
					value: Number(item.totalNum),
					...item,
				}))
			);
			mapChart.setOption(option);
		});
	} catch {
		console.error('地图数据加载失败');
		return false;
	}
};

const fetchRange = (data: { items: any[] }) => {
	const totalNums = data.items.map((item: any) => item.totalNum || 0).filter((n: number) => n > 0);
	if (totalNums.length === 0) {
		return [
			{
				gt: 0,
				lt: 1,
				label: '0-1',
				color: '#DBEAFD',
			},
			{
				label: 0,
				value: 0,
				color: '#EEF7FF',
			},
		];
	}
	const max = Math.max(...totalNums);
	const min = Math.min(...totalNums);
	const range = max - min;
	const step = range / 4;
	console.log(max, min, step);
	return [
		{
			gt: Math.floor(min + step * 3),
			label: `>= ${Math.floor(min + step * 3) + 1}`,
			color: '#59A3FE',
		},
		{
			gte: min + step * 2,
			lte: min + step * 3,
			label: `${Math.floor(min + step * 2) + 1} - ${Math.floor(min + step * 3)}`,
			color: '#99C6FD',
		},
		{
			gt: min + step * 1,
			lt: min + step * 2,
			label: `${Math.floor(min + step) + 1} - ${Math.floor(min + step * 2)}`,
			color: '#C0E1FF',
		},
		{
			gt: 1,
			lt: min + step * 1,
			label: `1 - ${Math.floor(min + step * 1)}`,
			color: '#DBEAFD',
		},
		{
			label: 0,
			value: 0,
			color: '#EEF7FF',
		},
	];
};

window.onButtonClick = (data: any) => {
	globalParams.value.deptId = [Number(data.split(';')[0])];
	globalParams.value.adCode = data.split(';')[1];
	refreshAll(false);
};

const initAmap = async () => {
	// if (amapInstance) return;
	try {
		const { data } = await fetchMapJsonV2Api(globalParams.value);

		const AMap = await AMapLoader.load({
			key: '86468d08da5e9e1ac3499ca77074cb50',
			version: '2.0',
			plugins: ['AMap.Scale', 'AMap.ToolBar'],
		});
		if (data.coordinates.length !== 0) {
			amapInstance = new AMap.Map('amap', {
				viewMode: '2D',
				zoom: 10,
				center: [Number(data.coordinates[0].lon), Number(data.coordinates[0].lat)],
				resizeEnable: true,
			});
		}
		amapInstance.addControl(new AMap.Scale());
		amapInstance.addControl(new AMap.ToolBar());

		addCustomMarkers(data);
	} catch (error) {
		console.error('高德地图加载失败:', error);
	}
};

const addCustomMarkers = (data: { coordinates: any[] }) => {
	if (!amapInstance) return;

	amapMarkers.forEach((marker) => amapInstance.remove(marker));
	amapMarkers = [];

	data.coordinates.forEach((item, index) => {
		const content = `
			<div style="position: relative;">
				<img src="${getImageUrl('fridge.png')}" style="width: 32px; height: 32px;" />
			</div>
		`;

		const marker = new AMap.Marker({
			position: [Number(item.lon), Number(item.lat)],
			content,
			offset: new AMap.Pixel(-20, -50),
			zIndex: 100,
		});

		marker.on('click', () => {
			console.log('点击了:', item.name);
		});

		amapMarkers.push(marker);
		amapInstance.add(marker);
	});

	amapInstance.setFitView();
};

const toggleMap = (type: 'echarts' | 'amap') => {
	mapType.value = type;
	if (type === 'amap') {
		nextTick(() => {
			initAmap();
		});
	}
};

const setOption = () => {
	type EChartsOption = echarts.EChartsOption;
	var option: EChartsOption;
	option = {
		tooltip: {
			trigger: 'axis',
			axisPointer: {
				type: 'shadow',
			},
			formatter: (params: any) => {
				let res = '';
				const sum = riskData.value.filter((item: { reportAt: string | any[] }) => item.reportAt.includes(params[0].axisValue))[0];
				for (let i = 0; i < params.length; i++) {
					if (params[i].value != 0) {
						res += `<span style="background: ${
							params[i].color
						}; height:10px; width: 10px; border-radius: 50%;display: inline-block;margin-right:10px;"></span> ${params[i].seriesName} :${addThousand(
							params[i].data
						)}<br/>`;
					}
				}
				return `<div>${params[0].axisValue}</div>` + `总数 :${addThousand(sum.distinctTotal)}<br/>` + res;
			},
		},
		dataZoom: [
			{
				id: 'dataZoomY',
				// start: 0,
				show: true, //是否显示滑动条，不影响使用
				type: 'slider', // 这个 dataZoom 组件是 slider 型 dataZoom 组件
				startValue: riskData.value.length - 7,
				endValue: riskData.value.length - 1,
				borderColor: 'transparent',
				fillerColor: '#ccc',
				zoomLock: true,
				showDataShadow: false, //是否显示数据阴影 默认auto
				backgroundColor: '#fff',
				showDetail: false, //即拖拽时候是否显示详细数值信息 默认true
				realtime: true, //是否实时更新
				handleStyle: {
					color: '#ccc',
					borderColor: 'rgba(205,205,205,0)',
				},
				handleSize: '5px',
				height: 5,
				width: '100%',
				moveHandleSize: 0,
				bottom: 3,
				brushSelect: false,
			},
			{
				type: 'inside',
				start: 0,
				zoomOnMouseWheel: false, //滚轮是否触发缩放
				moveOnMouseMove: true, //鼠标滚轮触发滚动
				moveOnMouseWheel: true,
			},
		],
		grid: { top: '25%', left: '5%', right: '1%', bottom: '10%', containLabel: true },
		xAxis: [
			{
				type: 'category',
				axisTick: {
					alignWithLabel: true,
				},
				axisLabel: {
					interval: 0,
				},
				data: riskData.value.map((item: { reportAt: any }) => item.reportAt.slice(5, 10)),
			},
		],
		yAxis: [
			{
				type: 'value',
				// interval: 150,
				splitLine: {
					show: true,
					lineStyle: {
						type: 'dashed',
						color: 'rgba(83, 83, 83,.2)',
					},
				},
				name: '单位：台',
				position: 'left',
				axisLine: {
					show: false,
				},
			},
		],
		series: [
			{
				name: '低销量',
				barWidth: 20,
				type: 'bar',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				color: '#0090FF',
				data: renderData.value.map((item: { count5: any }) => item.count5),
			},
			{
				name: '低纯度',
				color: '#7C7DE2',
				type: 'bar',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				data: renderData.value.map((item: { count4: any }) => item.count4),
			},
			{
				name: '呆滞',
				type: 'bar',
				color: '#00D792',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				data: renderData.value.map((item: { count1: any }) => item.count1),
			},
			{
				name: '闲置',
				color: '#FBC93A',
				type: 'bar',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				data: renderData.value.map((item: { count2: any }) => item.count2),
			},
			{
				name: '缺品',
				type: 'bar',
				color: '#FF6F6F',
				stack: 'Ad',
				emphasis: {
					focus: 'series',
				},
				data: renderData.value.map((item: { count7: any }) => item.count7),
			},
		],
	};
	// option && riskChart!.setOption(option);
};

const fetchRisks = async () => {
	riskLoading.value = true;
	let obj = {
		limit: 100,
		deptId:
			globalParams.value.deptId && globalParams.value.deptId?.length !== 0
				? globalParams.value.deptId![globalParams.value.deptId!.length - 1]
				: userInfo.deptId,
		dateType: 0,
		dateValue: '',
	};
	if (globalParams.value.month) {
		obj.dateType = 2;
		obj.dateValue = globalParams.value.year + (globalParams.value.month ? '-' + globalParams.value.month : '');
	} else {
		obj.dateType = 1;
		obj.dateValue = (globalParams.value.year as string) || dayjs().format('YYYY');
	}
	const { data } = await fetchFridgeAbnormalApi(obj);
	riskData.value = data.reverse();
	riskLoading.value = false;
	nextTick(() => {
		// if (!riskChart) riskChart = echarts.init(risk.value as unknown as HTMLElement);
		setOption();
	});
};

const fetchFridgeSalesMap = async (lastMonth?: string) => {
	realMonth.value = !lastMonth
		? !globalParams.value.month
			? globalParams.value.year + '-' + dayjs().format('MM')
			: globalParams.value.year + '-' + globalParams.value.month
		: dayjs().subtract(1, 'month').format('YYYY-MM');
	loadSalesMap.value = true;
	try {
		const { data } = await fetchFridgeSalesMapApi(
			Object.assign(
				{
					month: !lastMonth
						? globalParams.value.year + '-' + (globalParams.value.month ? globalParams.value.month : dayjs().format('MM'))
						: dayjs().subtract(1, 'month').format('YYYY-MM'),
				},
				{
					deptId:
						globalParams.value.deptId && globalParams.value.deptId?.length !== 0
							? globalParams.value.deptId![globalParams.value.deptId!.length - 1]
							: null,
				}
			)
		);
		salesMap.value = data;
		loadSalesMap.value = false;
	} catch {
		loadSalesMap.value = false;
	}
};

const refreshAll = (needClear = true) => {
	fridgeScoreV2Data.value = [];
	globalParams.value.pageNum = 1;
	if (needClear) globalParams.value.adCode = '';
	if (globalParams.value.dealerName) {
		//经销商
		mapType.value = 'amap';
		toggleMap('amap');
	} else {
		mapType.value = 'echarts';
		fetchMap(needClear);
	}
	fetchFridgeBrand();
	fetchOperationalRisk();
	fetchQuantityManagement();
	fetchQualityManagement();
	fetchFridgeScoreV2();
	fetchFridgeCumulativeSales();
	fetchAssetManagement();
	fetchPenetrationChart();
	// fetchFridgeSalesMap();
	// fetchRisks();
	// fetchFridgeCount();
};

const changeYear = () => {
	globalParams.value.month = '01';
	if (globalParams.value.year !== dayjs().format('YYYY')) {
		months.value = generateMonthsUntilCurrent(11);
	} else {
		months.value = generateMonthsUntilCurrent(new Date().getMonth());
	}
	refreshAll();
};

const fetchPenetrationChart = async () => {
	const { data } = await fetchPenetrationRateApi(globalParams.value);
	nextTick(() => {
		if (!penetrationChartInstance) penetrationChartInstance = echarts.init(penetrationChart.value as unknown as HTMLElement);
		type EChartsOption = echarts.EChartsOption;
		var option: EChartsOption;
		option = {
			tooltip: {
				trigger: 'axis',
				axisPointer: {
					type: 'shadow',
				},
			},
			grid: {
				top: '2%',
				left: '2%',
				// left: 120,
				right: '20%',
				bottom: '0',
				containLabel: true,
			},
			dataZoom: [
				{
					type: 'slider',
					yAxisIndex: 0,
					width: 5,
					right: 10,
					top: 10,
					bottom: 10,
					start: 100,
					end: 65,
					show: true,
					borderColor: 'transparent',
					fillerColor: '#ccc',
					backgroundColor: '#fff',
					handleStyle: {
						color: '#ccc',
						borderColor: 'rgba(205,205,205,0)',
					},
					handleSize: '5px',
					moveHandleSize: 0,
					brushSelect: false,
					showDetail: false,
				},
				{
					type: 'inside',
					yAxisIndex: 0,
					zoomOnMouseWheel: false,
					moveOnMouseMove: true,
					moveOnMouseWheel: true,
				},
			],
			xAxis: {
				type: 'value',
				show: false,
			},
			yAxis: {
				type: 'category',
				data: data.map((item: { channelName: any }) => item.channelName).reverse(),
				axisTick: {
					show: false,
				},
				axisLine: {
					show: false,
				},
				axisLabel: {
					// align: 'left',
					// margin: 120,
					fontSize: 12,
					color: '#333',
				},
				triggerEvent: true,
			},
			series: [
				{
					name: '',
					type: 'bar',
					data: data.map((item: { branchCount: any }) => item.branchCount).reverse(),
					// barWidth: '10px',
					itemStyle: {
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{ offset: 0, color: '#50D1F4' },
							{ offset: 1, color: '#3198EC' },
						]),
						borderRadius: [10],
					},
					label: {
						show: true,
						position: 'right',
						color: '#333',
						fontSize: 12,
						formatter: (params: any) => {
							const percent = data.find((d: { channelName: any; percent: any }) => d.channelName === params.name)?.percent || 0;
							return params.value + '(' + percent + '%)';
						},
					},
				},
			],
		};
		option && penetrationChartInstance.setOption(option);
	});
};

const resize = () => {
	if (!coldChart && !coldLoading.value) coldChart = echarts.init(cold.value as unknown as HTMLElement);
	if (coldChart && !coldLoading.value) coldChart.resize();
	if (!mapChart && !mapLoading.value) mapChart = echarts.init(map.value as unknown as HTMLElement);
	if (mapChart && !mapLoading.value) mapChart.resize();
	if (!penetrationChartInstance && !penetrationLoading.value)
		penetrationChartInstance = echarts.init(penetrationChart.value as unknown as HTMLElement);
	if (penetrationChartInstance && !penetrationLoading.value) penetrationChartInstance.resize();
	if (amapInstance && mapType.value === 'amap') {
		amapInstance.setFitView();
	}
};

// fetchFridgeCount();
// fetchFridgeCumulativeSales();
// fetchFridgeSalesMap('init');

onMounted(() => {
	targetElement.value = '.target';
	fetchFridgeBrand('init');
	// 全国进来看全国地图特殊处理，经销商显示高德地图
	if (userInfo.roleIds?.includes(22)) {
		//经销商
		mapType.value = 'amap';
		toggleMap('amap');
	} else {
		mapType.value = 'echarts';
		fetchMap();
	}
	fetchFridgeCumulativeSales();
	fetchOperationalRisk();
	fetchQuantityManagement();
	fetchQualityManagement();
	fetchFridgeScoreV2();
	fetchAssetManagement();
	fetchPenetrationChart();
});

defineExpose({
	resize,
	detectedDom: [visit, cold, map, amap, penetrationChart],
});

useResize();
</script>

<style lang="scss" scoped>
:deep(.caret-wrapper) {
	display: none !important;
}
:deep(.el-input.is-disabled i),
:deep(.el-input.is-disabled input) {
	cursor: default;
}
.items {
	background: #8f8d8d;
	color: #ffffff;
	border: 1px solid #ffffff;
}
:deep(.tip-btn) {
	padding: 2px 10px;
	margin-left: 5px;
	background: #6b76e3;
	border-radius: 3px;
	cursor: pointer;
}
.el-select-dropdown__item {
	max-width: 240px;
}
.bg {
	background-image: url('@/assets/bigScreen/bg.png');
	background-size: 100%;
	:deep(.el-input__wrapper),
	:deep(.el-select__wrapper),
	:deep(.block .el-select__wrapper) {
		border: 1px solid rgba(23, 22, 66, 0.15);
		background: rgba(255, 255, 255, 0.4);
		border-radius: 8px;
	}
	.dept-select {
		background: rgba(255, 255, 255, 0.4);
		border-radius: 6px;
		border: 1px solid rgba(23, 22, 66, 0.15);
		height: 32px;
		padding: 6px 12px;
	}
	:deep(.el-table--fit) {
		background: transparent;
	}
	:deep(.el-table__header tr) {
		background: transparent;
		th:last-child {
			border-right-style: solid !important;
			border-right-color: rgba(0, 161, 234, 0.22) !important;
		}
	}
	:deep(.el-table--large .cell) {
		padding: 0;
	}
	:deep(.el-cascader .el-input.is-focus .el-input__wrapper),
	:deep(.el-select__wrapper.is-focused),
	:deep(.block .el-select__wrapper.is-focuse),
	:deep(.el-input__wrapper.is-focus) {
		box-shadow: none;
	}

	.header {
		background-image: url('@/assets/bigScreen/header.png');
		background-repeat: no-repeat;
		background-size: 100% 100%;
		> div:first-child,
		> div:last-child {
			display: flex;
			align-items: center;
			padding-bottom: 20px;
		}
	}
	.absolute {
		color: #283baf;
	}
	.blue {
		// box-shadow: 0 4px 8px 0 #B0C6BB;
		background-repeat: no-repeat;
		background-size: 100% 100%;
		background-image: url('@/assets/bigScreen/blue.png');
	}
	.purple {
		background-repeat: no-repeat;
		background-size: 100% 100%;
		background-image: url('@/assets/bigScreen/purple.png');
	}
	.sky {
		background-size: 100% 100%;
		// box-shadow: 0 4px 8px 0 #B0C6BB;
		background-repeat: no-repeat;
		background-image: url('@/assets/bigScreen/skyBlue.png');
	}
	.green {
		background-size: 100% 100%;
		// box-shadow: 0 4px 8px 0 #B0C6BB;
		background-repeat: no-repeat;
		background-image: url('@/assets/bigScreen/green.png');
	}
}
.wrapper {
	background: rgba(255, 255, 255, 0.7);
	box-shadow: 0px 2px 8px 0px rgba(142, 135, 196, 0.31);
	border-radius: 12px;
	border: 1px solid #ffffff;
	backdrop-filter: blur(2px);
}
.money {
	> span {
		text-align: center;
		display: inline-block;
		background: #ffaa6f;
		box-shadow: 0px 2px 4px 0px rgba(154, 163, 183, 0.5);
		border-radius: 2px;
		font-weight: bold;
		font-size: 38px;
		color: #ffffff;
	}
}
.ellipsis-text {
	display: inline-block;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	max-width: 120px;
	min-width: 0;
}
.amount {
	> span {
		text-align: center;
		display: inline-block;
		background: linear-gradient(144deg, #9e6cfa 0%, #41a3f9 100%);
		box-shadow: 0px 2px 4px 0px rgba(154, 163, 183, 0.5);
		border-radius: 2px;
		font-weight: bold;
		font-size: 38px;
		color: #ffffff;
	}
}
:deep(#amap .amap-logo),
:deep(#amap .amap-copyright) {
	display: none !important;
}
</style>
