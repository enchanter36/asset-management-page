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
						<!-- <el-select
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
						</el-select> -->
						<el-cascader :options="deptTreeOptions" :props="props" ref="deptCascaderRef" class="mr-10px dept-select" :show-all-levels="false" @change="changeDeptTree" v-model="globalParams.deptName" filterable clearable />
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
								<el-tooltip
									effect="dark"
									:content="item.regionName + '-' + item.partitionName + '-' + item.departmentName + '-' + item.officeName"
									placement="right"
								>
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
									isFanHuiButtonSHow = false;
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
				<el-button v-if="isFanHuiButtonSHow" color="#4977EF" style="border-radius: 4px;width: 80px;height: 30px;margin-left: 20px;" size="small" @click="clickFanHui()">
					<img src="@/assets/bigScreen/icon_fh@2x.png" class="w-16px h-16px mr-5px" alt="" />
					返回
				</el-button>
				<img v-if="canViewUserAccessDuration" src="@/assets/export.png" class="w-16px h-16px ml-20px mr-2px" alt="" />
				<el-button
					v-if="canViewUserAccessDuration"
					class=" !text-#0066FF underline decoration-#0066FF user-access-duration-entry"
					link
					@click="userAccessDurationVisible = true"
				>
					用户访问时长看板
				</el-button>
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
											<span class="ml-8px">网点(家)</span>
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
							<div class="text-16px font-bold">{{ getYearMonth() }} </div>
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
					<el-select v-show="mapType === 'amap'"  class="abnormal-creening !w-120px" size="default" default-first-option @change="changeExceptionType" v-model="exceptionType" placeholder="异常筛选">
						<el-option v-for="(item, index) in exceptionTypeOption" :key="index" :label="item.label" :value="item.value" />
					</el-select>
					<div v-show="mapType === 'amap'" class="fridge-box">
						<div class="col-box mt-1">
							<img :src="getImageUrl('redFridge.png')"  alt="" class="w-20px h-20px  mr-1" />
							<div class="text-12px mr-1">异常</div>
							<el-tooltip effect="dark" :content="'在店闲置/低纯度/镜头遮挡/定位偏移'" placement="top">
								<img class="w-16px h-16px cursor-pointer" src="@/assets/wenhao.png" alt="" />
							</el-tooltip>
						</div>
						<div class="col-box mt-1">
							<img :src="getImageUrl('yellowFridge.png')" alt="" class="w-20px h-20px  mr-1" />
							<div class="text-12px">低销量</div>
							<!-- <el-tooltip effect="dark" :content="'低销量'" placement="right">
								<img class="w-16px h-16px cursor-pointer" src="@/assets/wenhao.png" alt="" />
							</el-tooltip> -->
						</div>
						
						<div  class="col-box mt-1">
							<img  :src="getImageUrl('fridge.png')" alt="" class="w-20px h-20px  mr-1" /> 
							<div class="text-12px">正常</div>
							<!-- <el-tooltip effect="dark" :content="'正常'" placement="right">
								<img class="w-16px h-16px cursor-pointer" src="@/assets/wenhao.png" alt="" />
							</el-tooltip> -->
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
							<el-pagination
								size="small"
								:page-size="10"
								v-model:current-page="globalParams.pageNum"
								background
								prev-text="上一页"
								next-text="下一页"
								layout="slot, prev, pager, next"
								:total="globalParams.totalSize"
								@current-change="handleCurrentChange"
							>
							</el-pagination>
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
										<span class="inline-block overflow-hidden text-ellipsis whitespace-nowrap max-w-120px">{{ scope.column.label }}</span>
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
											:disabled="scope.row[scope.column.property].length <= 9"
										>
											<span
												:style="
													scope.row.flag === 3 || scope.row.flag === 2 ? 'color: #3064BD; text-decoration-line: underline;cursor: pointer;' : ''
												"
												@click="clickPropertyRow(scope.row)"
												class="inline-block norem-text-12px overflow-hidden text-ellipsis whitespace-nowrap norem-max-w-140px"
											>
												{{ scope.row[scope.column.property] || '--' }}
											</span>
										</el-tooltip>
										<span
											v-if="scope.row.flag === 2"
											class="text-10px rounded-2px px-4px ml-10px line-height-14px min-w-20px"
											style="color: #4977ef; border: 1px solid #4977ef"
										>
											商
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
					<div class="wrapper p-16px h-[calc(100%-30px)] flex flex-col justify-between" @click="clickProductFrozen()">
						<div class="flex-1 w-full overflow-hidden" ref="cold" id="cold">单位：%/次</div>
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
					<div :class="isMonthLiShi ? 'flex justify-between wrapper p-10px w-full h-[calc(100%-30px)] cursor-pointer' : 'flex justify-between wrapper p-10px w-full h-[calc(100%-30px)]'" @click="clickAssetsManagement()">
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
						<div v-for="item of riskArr" :key="item.key" :class="isMonthLiShi ? 'flex h-3/10 w-9/20 border border-solid border-gray-300 rounded-8px cursor-pointer' : 'flex h-3/10 w-9/20 border border-solid border-gray-300 rounded-8px'" @click="clickRiskArrRow(item)">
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
		<UserAccessDurationDialog v-if="canViewUserAccessDuration" v-model="userAccessDurationVisible" />
	</div>
</template>
<script lang="ts" setup name="经营驾驶舱">
import echartMapJson from './map.json';
import useResize from '/@/hooks/useChartResize';
import { useDashboardAccessRecord } from '/@/hooks/useDashboardAccessRecord';
import * as echarts from 'echarts';
import AMapLoader from '@amap/amap-jsapi-loader';
window._AMapSecurityConfig = {
	securityJsCode: '6c5db86367eadc38f7726e136389311c',
};
import {
	fetchOperationalRiskApi,
	fetchQuantityManagementApi,
	fetchQualityManagementApi,
	fetchFridgeScoreV2Api,
	fetchAssetManagementApi,
	fetchFridgeBrandApi,
	fetchFridgeCumulativeSalesV2Api,
	fetchMapJsonV2Api,
	fetchPenetrationRateApi,
} from '/@/api/screen';
import { Local } from '/@/utils/storage';
import dayjs from 'dayjs';
import {
	addThousand,
	buildBrandTreemapData,
	buildYearOptions,
	createBrandTreemapOption,
	generateMonthsUntilCurrent,
	overviewQualityArr as qualityArr,
	riskArr,
	transformNumer,
	useBigScreenSearch,
} from './shared';
import { CascaderProps } from 'element-plus';
import UserAccessDurationDialog from './components/UserAccessDurationDialog.vue';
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
	deptName: any[] | null = [];
	dealerName: string | null = Local.get('userInfo').roleIds.includes(22) ? Local.get('userInfo').name : '';
	fullName: string | null = Local.get('userInfo').roleIds.includes(22) ? Local.get('userInfo').name : '';
	pageNum: number = 1;
	orderField: number | null = 1;
	orderType: number | string = 2;
	totalSize: number = 0;
	deptLevel: string | number | null = '' ;
	exceptionType: string | number | null = '';
}
const options = ref([]);
const props: CascaderProps = {
	// lazy: true,
	emitPath: true,
	checkStrictly: true,
	label: 'deptName',
	value: 'id',
	children: 'childrenVos',
};
const years = buildYearOptions();
const months = ref<any>([]);
months.value = generateMonthsUntilCurrent(new Date().getMonth());
const globalParams = ref<globalParamsClass>(new globalParamsClass());
const userInfo = Local.get('userInfo');
useDashboardAccessRecord({ pageCode: 'fridge-management-dashboard' });
const userAccessDurationRoleIds = [1, 9, 13, 14, 17, 20, 34, 35, 37, 40];
const canViewUserAccessDuration = computed(() => userAccessDurationRoleIds.some((roleId) => userInfo?.roleIds?.includes(roleId)));
const userAccessDurationVisible = ref(false);
const isMonthLiShi = ref(false)
const cold = ref(null);
const map = ref(null);
const amap = ref(null);
const penetrationChart = ref(null);
const coldLoading = ref<boolean>(false);
const mapLoading = ref<boolean>(false);
const penetrationLoading = ref<boolean>(false);
const others = ref<any>({});
const cumulativeSales = ref<any>({
	totalSales: [],
	inStoreDevCount: [],
});
const mapType = ref<'echarts' | 'amap' | ''>('');
let amapInstance: any = null;
let amapMarkers: any[] = [];
let AMapApi: any = null;
let infoWindow: any = null;
let amapApiPromise: Promise<any> | null = null;
const operationalRiskData = ref<any>({});
const quantityManagementData = ref<any>({});
const qualityManagementData = ref<any>({});
const fridgeScoreV2Data = ref<any>([]);
// const salesMapMonth = ref(dayjs().subtract(1, 'month').format('YYYY-MM'));
const column = [
	{ prop: 'name', label: '排名', width: 190 },
	{ prop: 'inStoreDevCount', label: '在店冰箱', sortable: 'custom', showSortIcon: 'descending' },
	{ prop: 'onlineCount', label: '在线冰箱', sortable: 'custom', showSortIcon: 'none' },
	{ prop: 'saleCount', label: '月销>300', sortable: 'custom', showSortIcon: 'none' },
	{ prop: 'pureCount', label: '纯度>70%', sortable: 'custom', showSortIcon: 'none' },
	// { prop: 'checkPercent', label: '盘点率', width: 80, sortable: 'custom', showSortIcon: 'none' },
];
const targetElement = ref('');
const assetManagementData = ref<any>({});
const exceptionType = ref(0)
const exceptionTypeOption = ref([
	{
		value: 0,
		label: '全部',
	},
	{
		value: 1,
		label: '在店闲置',
	},
	{
		value: 2,
		label: '低纯度',
	},
	{
		value: 3,
		label: '低销量',
	},
	{
		value: 4,
		label: '镜头遮挡',
	},
	{
		value: 5,
		label: '定位偏移',
	},
	{
		value: 6,
		label: '正常',
	},
	
])
const route = useRoute();
const router = useRouter();
const {
	popVis,
	deptOptions,
	deptTreeOptions,
	deptLoading,
	dealerOptions,
	dealerLoading,
	initFlag,
	handleSelectVisibleChange,
	deptRemoteMethod,
	dealerRemoteMethod,
	renderSearchName,
	changeDept,
	changeDeptTree,
	changeDealer,
	deptTreeRemoteMethod,
	deptCascaderRef,
	changeDealerRow
	
} = useBigScreenSearch(globalParams, userInfo, () => route.path, {
	logDealerSelection: true,
	logSelectedDealer: true,
	logVisibleChange: true,
});
initFlag();
deptTreeRemoteMethod('')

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
// 级联组织

// const deptTreeRemoteMethod = async () => {
// 	const { data } = await configControllerGetDeptTree({ deptName: '' });
		
// 	deptTreeOptions.value = data;
// 	console.log('deptTreeOptions.value', deptTreeOptions.value)
// };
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
	fridgeScoreV2Data.value = data.records.map((item: any, index: number) => ({
		...item,
		serialNum: (globalParams.value.pageNum - 1) * 10 + index + 1,
	}));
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
	fetchFridgeScoreV2();
};

const fetchAssetManagement = async () => {
	const { data } = await fetchAssetManagementApi(globalParams.value);
	assetManagementData.value = data;
};

const fetchFridgeBrand = async () => {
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
	const { filter, others: otherBrand } = buildBrandTreemapData(data);
	others.value = otherBrand;
	coldLoading.value = false;
	nextTick(() => {
		if (!coldChart) coldChart = echarts.init(cold.value as unknown as HTMLElement);
		coldChart.setOption(createBrandTreemapOption(filter, { hideUnnamedTooltip: true }));
	});
};

const handleCurrentChange = (val: any) => {
	globalParams.value.pageNum = val;
	fetchFridgeScoreV2();
};

const fetchMap = async () => {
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
									<div style="font-weight: bold; margin-bottom: 8px;">${params.data.reportAt || '--'}  ${params.data.areaName}</div>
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
						data: data.items.map((item: any) => ({
							name: item.areaName,
							value: Number(item.totalNum),
							...item,
						})),
					},
				],
			};
			console.log(
				data.items.map((item: any) => ({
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
				label: 0,
				value: 0,
				color: '#EEF7FF',
			},
		];
	}
	const max = Math.max(...totalNums);

	// 最大值小于等于8时，固定显示2档：0和1-8
	if (max <= 8) {
		return [
			{
				gt: 0,
				lte: 8,
				label: '1-8',
				color: '#59A3FE',
			},
			{
				label: 0,
				value: 0,
				color: '#EEF7FF',
			},
		];
	}

	// 其他情况：计算range并分档
	const range = Number((max / 4).toFixed(2));

	return [
		{
			gte: Math.round(range * 3) + 1,
			lte: max,
			label: `${Math.round(range * 3) + 1} - ${max}`,
			color: '#59A3FE',
		},
		{
			gte: Math.round(range * 2) + 1,
			lte: Math.round(range * 3),
			label: `${Math.round(range * 2) + 1} - ${Math.round(range * 3)}`,
			color: '#99C6FD',
		},
		{
			gte: Math.round(range) + 1,
			lte: Math.round(range * 2),
			label: `${Math.round(range) + 1} - ${Math.round(range * 2)}`,
			color: '#C0E1FF',
		},
		{
			gte: 1,
			lte: Math.round(range),
			label: `1 - ${Math.round(range)}`,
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

const loadAmapApi = async () => {
	if (AMapApi) return AMapApi;
	if (!amapApiPromise) {
		amapApiPromise = AMapLoader.load({
			key: '86468d08da5e9e1ac3499ca77074cb50',
			version: '2.0',
			plugins: ['AMap.Scale', 'AMap.ToolBar'],
		});
	}
	AMapApi = await amapApiPromise;
	return AMapApi;
};

const initAmapInstance = async (data?: { coordinates?: any[] }) => {
	if (amapInstance) return amapInstance;
	const AMap = await loadAmapApi();
	const firstCoordinate = data?.coordinates?.[0];
	amapInstance = new AMap.Map('amap', {
		viewMode: '2D',
		zoom: 10,
		center: firstCoordinate ? [Number(firstCoordinate.lon), Number(firstCoordinate.lat)] : [116.397428, 39.90923],
		resizeEnable: true,
	});
	amapInstance.addControl(new AMap.Scale());
	amapInstance.addControl(new AMap.ToolBar());
	return amapInstance;
};

const refreshAmapMarkers = async () => {
	try {
		const { data } = await fetchMapJsonV2Api(globalParams.value);
		await initAmapInstance(data);
		addCustomMarkers(data);
	} catch (error) {
		console.error('高德地图数据刷新失败:', error);
	}
};

const addCustomMarkers = (data: { coordinates: any[] }) => {
	if (!amapInstance || !AMapApi) return;

	amapMarkers.forEach((marker) => amapInstance.remove(marker));
	amapMarkers = [];

	data.coordinates.forEach((item) => {
		let imgName = '' // 默认蓝色
		if (item.color === 0) imgName = 'fridge.png'
		if (item.color === 1) imgName = 'yellowFridge.png'
		if (item.color === 2) imgName = 'redFridge.png'
		const content = `
			<div style="position: relative;">
				<img src="${getImageUrl(imgName)}" style="width: 24px; height: 24px;" />
			</div>
		`;

		const marker = new AMapApi.Marker({
			position: [Number(item.lon), Number(item.lat)],
			content,
			offset: new AMapApi.Pixel(-20, -50),
			zIndex: 100,
		});

		marker.on('click', () => {
			console.log('点击了:', item.shopName);
			const winContent = `
				<div style="padding:8px;min-width:120px;">
					<div  style="font-weight:bold;margin-bottom:4px;cursor: pointer; display: flex;align-items: center;">${item.shopName}</div>
					<div class="code-click" style="color:#666;font-size:12px;color: #646494;cursor: pointer; " >${item.assetCode}</div>
				</div>
			`
			// 复用同一个弹窗实例
			if (!infoWindow) {
				infoWindow = new AMapApi.InfoWindow({
					offset: new AMapApi.Pixel(-4, -50),
					isCustom: false
				})
			}

			infoWindow.on('open', () => {
			// 获取弹窗DOM容器
			const targetCode = item.assetCode;
			const dom = infoWindow.getContentDom();
				dom.onclick = (e) => {
					// 判断点击的是编码区域
					if (e.target.classList.contains('code-click')) {
					// 执行你的点击逻辑，targetCode就是当前点位编码
						// 示例：跳转、弹窗、接口请求
						clickAssetCode(targetCode)
					}
				}
			})

			infoWindow.setContent(winContent)
			infoWindow.open(amapInstance, marker.getPosition())

			
			
		});
	
		amapMarkers.push(marker);
		amapInstance.add(marker);
	});

	if (amapMarkers.length) {
		amapInstance.setFitView();
	}
};

const toggleMap = (type: 'echarts' | 'amap') => {
	mapType.value = type;
	if (type === 'amap') {
		nextTick(() => {
			refreshAmapMarkers();
		});
	}
};

const refreshAll = (needClear = true) => {
	fridgeScoreV2Data.value = [];
	globalParams.value.pageNum = 1;
	if (needClear) globalParams.value.adCode = '';
	if (globalParams.value.dealerName) {
		//经销商
		mapType.value = 'amap';
		nextTick(() => {
			refreshAmapMarkers();
		});
	} else {
		mapType.value = 'echarts';
		fetchMap();
	}
	getYearMonth()
	fetchFridgeBrand();
	fetchOperationalRisk();
	fetchQuantityManagement();
	fetchQualityManagement();
	fetchFridgeScoreV2();
	fetchFridgeCumulativeSales();
	fetchAssetManagement();
	fetchPenetrationChart();
	getIsMonthLiShi()
};

const changeYear = () => {
	globalParams.value.month = '01';
	if (globalParams.value.year !== dayjs().format('YYYY')) {
		months.value = generateMonthsUntilCurrent(11);
	} else {
		months.value = generateMonthsUntilCurrent(new Date().getMonth());
	}
	getYearMonth()
	refreshAll();
	getIsMonthLiShi()
};
const changeExceptionType = (val:any) => {
	nextTick(() => {
		console.log('val', val)
		globalParams.value.exceptionType = val == 0 ? null : val
		refreshAmapMarkers();
	});
}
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

// fetchFridgeCumulativeSales();
// 产品冰冻
const clickProductFrozen = () => {
	if(mapType.value == 'echarts'  ) {
		let month = null
		month = globalParams.value.year == dayjs().format('YYYY') ?  dayjs().format('MM') : 12 
	 	router.push({
	 		path: '/OutputManagementTable/Frozen',
	 		query: {
				month:globalParams.value.year + '-' + (globalParams.value.month ? globalParams.value.month : month),
				title: '经营风险'
	 		},
		});
	}
}
// 资产管理
const clickAssetsManagement = () => {
	let month = dayjs().format('DD') == '01' ? dayjs().subtract(1, 'month').format('MM') : dayjs().format('MM')
	if(mapType.value == 'echarts' &&  globalParams.value.year == dayjs().format('YYYY') && globalParams.value.month == month ) {
		router.push({
			path: '/logistics/repair-request',
			query: {
				
			},
		});
	}
	
}
// 经营返风险
const clickRiskArrRow = (row:any) => {
	let month = dayjs().format('DD') == '01' ? dayjs().subtract(1, 'month').format('MM') : dayjs().format('MM')
	console.log('month', month)
	if(mapType.value == 'echarts' &&  globalParams.value.year == dayjs().format('YYYY') && globalParams.value.month == month ) {
		if(row.name == '在库闲置' || row.name == '在店闲置' || row.name == '低销量' || row.name == '低纯度' ) {
			router.push({
				path: '/OutputManagementTable/Abnormal',
				query: {
					name: row.name,
					deptId: globalParams.value?.deptName ? globalParams.value?.deptName.at(-1) : userInfo.deptId,
					deptLevel: globalParams.value?.deptLevel ?  globalParams.value?.deptLevel : userInfo.deptLevel,
					deptName: renderSearchName.value.fullName ? renderSearchName.value.fullName : userInfo.deptName,
					title: '经营风险'
				},
			});
		} else if(row.name == '镜头遮挡' || row.name == '定位偏移') {
			router.push({
				path: '/OutputManagementTable/Machine',
				query: {
					name: row.name,
					deptId: globalParams.value?.deptName ? globalParams.value?.deptName.at(-1) : userInfo.deptId,
					deptLevel: globalParams.value?.deptLevel ?  globalParams.value?.deptLevel : userInfo.deptLevel,
					deptName: renderSearchName.value.fullName ? renderSearchName.value.fullName : userInfo.deptName,
					title: '经营风险'
				},
			});
		}
	}
	
	
}
const isFanHuiButtonSHow = ref<Boolean>(false)
const globalParamsOld = ref<any>()
// 冰冻成绩单
const clickPropertyRow =  (row:any) => {
	if(row.flag === 3) {
		router.push(`/bigScreen/detail/${row.id}/${globalParams.value.year}/${globalParams.value.month || ''}/${row.name}/${renderSearchName.value.fullName}`)
		isFanHuiButtonSHow.value = false
	} else if(row.flag === 2) {
		// globalParamsOld.value = structuredClone(globalParams.value)
		globalParamsOld.value = JSON.parse(JSON.stringify(globalParams.value))
		
		mapType.value = 'amap';
		isFanHuiButtonSHow.value = true
		globalParams.value.dealerName = row.name ?? ''
		globalParams.value.id = row.id ?? ''
		globalParams.value.dealerUserId = row.id ?? ''
		globalParams.value.deptId = null;
		changeDealerRow()
		globalParams.value.flag = row.flag  ?? ''
	
		console.log('globalParams', globalParams.value)
		nextTick(() => refreshAll(false))
		// nextTick( async() => {
		// 	try {
		// 		console.log('globalParams.value', globalParams.value) 
		// 		const params = {
		// 			flag: row.flag,
		// 			id: row.id,
		// 			month: globalParams.value.month,
		// 			year: globalParams.value.year
		// 		}
		// 		const { data } = await fetchMapJsonV2Api(params);
		// 		await initAmapInstance(data);
		// 		addCustomMarkers(data);
		// 	} catch (error) {
		// 		console.error('高德地图数据刷新失败:', error);
		// 	}
		// });
	}
}
const clickFanHui = () => {
	isFanHuiButtonSHow.value = false
	mapType.value = 'echarts';
	Object.assign(globalParams.value, globalParamsOld.value)
	refreshAll(true)
}
// 跳转设备详情
const clickAssetCode = (assetCode:any) => {
	router.push({
		path: '/inventory/EquipmentManagementCenter/Details',
		query: {
			assetCode: assetCode
		},
	});
}
const getIsMonthLiShi = () => {
	let month = dayjs().format('DD') == '01' ? dayjs().subtract(1, 'month').format('MM') : dayjs().format('MM')
	if(globalParams.value.month == month ) {
		isMonthLiShi.value = true
	} else {
		isMonthLiShi.value = false
	}
}
const getYearMonth = () => {
	if((globalParams.value.year + '-' + globalParams.value.month) < '2026-07') {
		return '累计销额(元)'
	} else {
		return '累计本品销额(元)'
	}
}
onMounted(() => {
	getIsMonthLiShi()
	targetElement.value = '.target';
	fetchFridgeBrand();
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
	// deptTreeRemoteMethod()
});

defineExpose({
	resize,
	detectedDom: [cold, map, amap, penetrationChart],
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
.cursor-pointer {
	cursor: pointer; 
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

:deep(.el-pagination.is-background .el-pager li.is-active) {
	background-color: #4977ef !important;
}
.abnormal-creening {
	position: absolute;
	left: 40px;
	top: 170px;
	z-index: 2037;
}
.fridge-box {
	position: absolute;
	right: 20px;
	top: 170px;
	z-index: 2037;
	background: rgba($color: #ffffff, $alpha: 1.0);
	padding: 4px 6px;
	border-right: 8px;
	.col-box {
		display: flex;
		align-items: center;
	}
}
.norem-max-w-140px {
	max-width: 120px;
}
.norem-text-12px {
	font-size: 12px;
}
</style>
