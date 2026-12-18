<template>
	<div>
		<div class="flex justify-between align-content page-header">
			<el-row type="flex" class="w-full" align="middle">
				<el-col :span="12" class="flex">
					<div class="title">投放管理报表</div>
					<el-button :icon="Filter" @click="showFilter = true">筛选</el-button>
				</el-col>
				<!-- <el-col :span="12" align="right">
					<el-radio-group v-model="tabPosition" @change="changeListData">
						<el-radio-button label="list" v-if="deptLevel === 2 || deptLevel === 3 || deptLevel === 4">汇总</el-radio-button>
						<el-radio-button label="detail">明细</el-radio-button>
					</el-radio-group>
				</el-col> -->
			</el-row>
		</div>
		<el-dialog @close="fileList = []" v-model="showInvest" title="投放目标" width="30%" align-center>
			<div class="flex justify-between">
				<el-date-picker class="!w-30" value-format="YYYY" v-model="upload.year" type="year" placeholder="年份" />
				<el-upload
					ref="uploadRef"
					:action="apiUrl"
					:auto-upload="false"
					:headers="header"
					:data="{ year: upload.year }"
					:limit="1"
					v-model:file-list="fileList"
					:multiple="false"
					accept=".xlsx, .xls"
					:on-exceed="handleExceed"
					:on-success="handleSuccess"
					:before-upload="beforeUpload"
				>
					<template #trigger>
						<el-button default="trigger" class="!w-60" type="primary" plain>浏览文件</el-button>
					</template>
				</el-upload>
				<el-button type="primary" @click="download">下载模版</el-button>
			</div>
			<template #footer>
				<span class="dialog-footer">
					<el-button type="primary" @click="confirmUpload"> 确 定 </el-button>
				</span>
			</template>
		</el-dialog>
		<div v-if="tabPosition === 'list'">
			<el-row class="my-20px px-20px !mx-0" :gutter="10">
				<el-col :span="6" class="!pl-0">
					<div class="border-2 border-solid border-white p-15px rounded-10px overflow-hidden" style="box-shadow: 0 8px 8px rgb(0 0 0 / 4%)">
						<div class="flex items-center justify-between">
							<div class="flex items-center">
								<img src="@/assets/progress/invest.png" alt="" class="w-16px h-16px" />
								<span class="ml-5px text-16px at-lg:text-12px whitespace-nowrap">月累计量产/到货/投放对比</span>
							</div>
							<el-radio-group class="radio-scale !h-20px !flex-nowrap" size="small" v-model="flag" @change="fetchInvest">
								<el-radio-button label="日" :value="1" />
								<el-radio-button label="月" :value="0" />
							</el-radio-group>
						</div>
						<div id="invest" ref="invest" class="h-220px"></div>
					</div>
				</el-col>
				<el-col :span="6">
					<div class="border-2 border-solid border-white p-15px rounded-10px overflow-hidden" style="box-shadow: 0 8px 8px rgb(0 0 0 / 4%)">
						<div class="flex items-center">
							<img src="@/assets/progress/pie.png" alt="" class="w-16px h-16px" />
							<span class="ml-5px text-16px">日选点/派单/投放对比</span>
						</div>
						<div id="release" ref="release" class="h-220px"></div>
					</div>
				</el-col>
				<el-col :span="6">
					<div class="border-2 border-solid border-white p-15px rounded-10px overflow-hidden" style="box-shadow: 0 8px 8px rgb(0 0 0 / 4%)">
						<div class="flex items-center">
							<img src="@/assets/progress/ck.png" alt="" class="w-16px h-16px" />
							<span class="ml-5px text-16px">在库/可投天数变化情况</span>
						</div>
						<div id="stock" ref="stock" class="h-220px"></div>
					</div>
				</el-col>
				<el-col :span="6" class="!pr-0">
					<div class="border-2 border-solid border-white p-15px rounded-10px overflow-hidden" style="box-shadow: 0 8px 8px rgb(0 0 0 / 4%)">
						<div class="flex items-center">
							<img src="@/assets/progress/zx.png" alt="" class="w-16px h-16px" />
							<span class="ml-5px text-16px">新机使用率/开机率</span>
						</div>
						<div id="usage" ref="usage" class="h-220px"></div>
					</div>
				</el-col>
			</el-row>
			<PageMain class="page-centent !text-left border-2 p-3 border-solid border-white">
				<el-select v-model="listQuery.hierarchy" class="m-1 !w-150px" @change="fetchSummaryList()">
					<el-option label="战区" :value="1"> </el-option>
					<el-option label="大区" :value="2"> </el-option>
					<el-option label="营业部" :value="3"> </el-option>
				</el-select>
				<!-- <el-select
					v-for="(item, index) of dept"
					:key="index"
					v-model="listQuery[index]"
					class="m-1 !w-50"
					clearable
					:placeholder="placeholder(index)"
					@change="fetchDeptList(false, listQuery[index], index)"
				>
					<el-option v-for="opt in item" :key="opt.id" :label="opt.deptName" :value="opt.id"> </el-option>
				</el-select> -->
			</PageMain>
			<PageMain class="page-centent border-2 p-3 border-solid border-white">
				<!-- :cell-style="{ height: '35px', padding: '0', color: '#909399', fontSize: '15px' }" -->
				<el-table
					border
					:cell-style="{ backgroundColor: '#F3F3E6' }"
					:row-style="{ backgroundColor: '#F3F3E5' }"
					:header-cell-style="headerRowStyle"
					:data="tableData"
					v-loading="loading"
					style="width: 100%"
					id="invest"
					max-height="40vh"
				>
					<el-table-column show-overflow-tooltip label="" fixed>
						<el-table-column
							show-overflow-tooltip
							v-for="item in dyHeader"
							:key="item.prop"
							:prop="item.prop"
							:label="item.name"
							min-width="120"
							align="center"
						>
						</el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="采购配发" align="center" v-if="filterCol.includes('采购配发')">
						<el-table-column show-overflow-tooltip label="投放目标(台)" min-width="130" prop="putInTargetNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="下单(台)" min-width="120" prop="purchaseOrderNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="收单(台)" min-width="120" prop="purchaseOrderAcceptNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="完成率(%)" min-width="120" prop="purchaseCompleteRatio" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="发货数(台)" min-width="120" prop="shipmentNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="完成率(%)" min-width="120" prop="shipmentCompleteRatio" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="在途数(台)" min-width="120" prop="transitNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="在途可投天数" min-width="120" prop="transitDays" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="到货数(台)" min-width="120" prop="arrivalNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="完成率(%)" min-width="120" prop="arrivalCompleteRatio" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="验收(台)" min-width="120" prop="acceptNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="拒收(台)" min-width="120" prop="rejectNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="结算(台)" min-width="120" prop="settleNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="库存数(台)" min-width="120" prop="stockNum" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="库存可投天数" min-width="150" prop="stockDays" align="center">
							<template #default="scope">
								<span :class="scope.row[scope.column.property] === -1 ? 'text-30px' : ''">
									{{ addComma(scope.row[scope.column.property], '库存可投天数') }}
								</span>
							</template>
						</el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="投放选点" align="center" v-if="filterCol.includes('投放选点')">
						<el-table-column show-overflow-tooltip prop="selectionTargetNum" label="目标（台）" min-width="120" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="selectionNum" label="选点(台)" min-width="150" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="selectionRatio" label="完成率(%)" min-width="120" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="近7日选点" align="center">
							<!-- 当前月从当天推7天 不是当前月就从月底推7天 -->
							<el-table-column
								show-overflow-tooltip
								prop="selectionFirstDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(7, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(0, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="selectionSecondDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(6, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(6, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="selectionThirdDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(5, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(5, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="selectionFourthDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(4, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(4, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="selectionFifthDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(3, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(3, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="selectionSixthDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(2, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(2, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="selectionSeventhDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(1, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(1, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="上账:A模式" align="center">
							<el-table-column show-overflow-tooltip prop="depositNum" label="全押(台)" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="depositFreeNum" label="免减押(台)" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="depositFreeRatio" label="免减押占比" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="amodeTotal" label="合计(台)" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="amodeRatio" label="合计占比" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="上账:B模式" align="center">
							<el-table-column show-overflow-tooltip prop="dealerNum" label="经销商(台)" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="shopNum" label="终端门店(台)" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="dealerRatio" label="经销商占比(%)" min-width="150" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="bmodeTotal" label="合计(台)" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="bmodeRatio" label="合计占比 (%)" min-width="150" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="押金总额" align="center">
							<el-table-column show-overflow-tooltip prop="amodeDepositTotal" label="A模式(元)" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip prop="bmodeDepositTotal" label="B模式(元)" min-width="120" align="center">
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="beSendOrderNum" label="待派单（台）" min-width="120" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="loadingNum" label="上单(台)" min-width="120" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="loadingRatio" label="完成率(%)" min-width="120" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="投放到店" align="center" v-if="filterCol.includes('投放到店')">
						<el-table-column show-overflow-tooltip prop="arrivalShopTargetNum" label="目标(台)" min-width="150" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="arrivalShopPutInNum" label="投放数(台)" min-width="150" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="arrivalShopRate" label="完成率(%)" min-width="150" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="putInTargetToday" label="日目标(台)" min-width="150" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="putInNumToday" label="昨日新增(台)" min-width="150" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="putInNumRealTime" label="今日新增(台)" min-width="150" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip label="近7日投放" align="center">
							<el-table-column
								show-overflow-tooltip
								prop="arrivalShopFirstDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(7, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(0, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="arrivalShopSecondDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(6, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(6, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="arrivalShopThirdDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(5, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(5, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="arrivalShopFourthDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(4, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(4, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="arrivalShopFifthDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(3, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(3, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="arrivalShopSixthDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(2, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(2, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
							<el-table-column
								show-overflow-tooltip
								prop="arrivalShopSeventhDayNum"
								:label="
									listQuery.month === dayjs().format('YYYY-MM')
										? dayjs().subtract(1, 'day').format('MM-DD')
										: dayjs(listQuery.month).endOf('month').subtract(1, 'day').format('MM-DD')
								"
								min-width="80"
								align="center"
							>
								<template #default="scope">
									{{ addComma(scope.row[scope.column.property]) }}
								</template>
							</el-table-column>
						</el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="投放速度" align="center" v-if="filterCol.includes('投放速度')">
						<el-table-column show-overflow-tooltip prop="inStoreDays" label="新机在库天数" min-width="150" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="投放品质" align="center" v-if="filterCol.includes('投放品质')">
						<el-table-column show-overflow-tooltip prop="averageDailyNum" label="日台均销量（瓶）" min-width="180" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="投放使用" align="center" v-if="filterCol.includes('投放使用')">
						<el-table-column show-overflow-tooltip prop="totalNum" label="总台数" min-width="100" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="inShopNum" label="在店台数" min-width="100" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="useRatio" label="使用率（%）" min-width="140" align="center">
							<template #default="scope">
								{{ addComma(scope.row[scope.column.property]) }}
							</template>
						</el-table-column>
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
		</div>
		<div v-else>
			<PageMain>
				<el-row>
					<el-col :span="18">
						<el-select v-model="detailQuery.deptLevel" class="m-1 !w-50" clearable placeholder="组织筛选" @change="fetchDetailList">
							<el-option label="营业所" value="6" v-if="deptLevel !== 6"> </el-option>
							<el-option label="业代" value="7"> </el-option>
						</el-select>
						<el-select v-model="detailQuery.type" @change="resetMonth" class="m-1 !w-50" placeholder="请选择年/月">
							<el-option label="日历年" value="year"> </el-option>
							<el-option label="日历月" value="month"> </el-option>
						</el-select>
						<el-date-picker
							:value-format="detailQuery.type === 'year' ? 'YYYY' : 'YYYY-MM'"
							:type="detailQuery.type"
							:clearable="false"
							@change="fetchDetailList"
							v-model="detailQuery.month"
							:disabled-date="disabledDate"
							class="m-1 !w-50"
							placeholder="选择月"
						>
						</el-date-picker>
						<el-button type="primary" class="m-1" @click="fetchDetailList">查询</el-button>
						<el-button type="info" class="m-1" @click="reset">重置</el-button>
					</el-col>
					<el-col :span="6" align="right">
						<el-button type="primary" class="m-1" @click="clickExport">导出</el-button>
					</el-col>
				</el-row>
			</PageMain>
			<PageMain class="page-centent">
				<el-table
					border
					:max-height="'calc(100vh - ' + offsetTop + ')'"
					:header-cell-style="headerRowStyle"
					:cell-style="{ height: '35px', padding: '0', fontWeight: 600, color: '#909399' }"
					:data="tableData"
					v-loading="loading"
					style="width: 100%"
				>
					<el-table-column show-overflow-tooltip fixed label="">
						<el-table-column
							show-overflow-tooltip
							v-for="item in dyHeader"
							:key="item.prop"
							:prop="item.prop"
							:label="item.name"
							min-width="120"
							align="center"
						>
						</el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="新机选点达成" align="center">
						<el-table-column show-overflow-tooltip label="选点数（台）" min-width="120" prop="pointTargetNum" align="center"> </el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="新机投放进度达成" align="center">
						<el-table-column show-overflow-tooltip prop="putInTargetNum" label="投放数（台）" min-width="120" align="center"> </el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="新机投放速度" align="center">
						<el-table-column show-overflow-tooltip prop="inStoreDays" label="台均新机在库天数" min-width="150" align="center"> </el-table-column>
					</el-table-column>
					<el-table-column show-overflow-tooltip label="新机投放品质" align="center">
						<el-table-column show-overflow-tooltip prop="averageDailyNum" label="新机日均销量（瓶）" min-width="150" align="center">
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="peakSeasonNum" label="6-8月台均销量（瓶）" min-width="150" align="center"> </el-table-column>
					</el-table-column>
				</el-table>
				<div v-if="tableData.length > 0" class="pagination-container">
					<el-pagination
						v-model:current-page="detailQuery.pageNum"
						background
						:page-sizes="[10, 20, 30, 40]"
						prev-text="上一页"
						next-text="下一页"
						:page-size="detailQuery.pageSize"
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
		</div>
		<ExportModal
			v-if="showExport"
			:name="exportName"
			:query="tabPosition === 'list' ? listQuery : detailQuery"
			:exportFuc="tabPosition === 'list' ? summaryListExportApi : investDetailExportApi"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
		<el-dialog v-model="showFilter" title="查询" width="70%" top="15vh" :modal="false" class="filer-modal" :close-on-click-modal="false">
			<el-row>
				<el-col :span="22">
					<!-- <el-select v-model="listQuery.type" @change="resetMonth" class="m-1 !w-50" placeholder="请选择年/月">
						<el-option label="日历年" value="year"> </el-option>
						<el-option label="日历月" value="month"> </el-option>
					</el-select> -->
					<el-date-picker
						:value-format="'YYYY-MM'"
						type="month"
						:disabled-date="disabledDate"
						@change="
							() => {
								fetchSummaryList();
							}
						"
						:clearable="false"
						v-model="listQuery.month"
						class="m-1 !w-50"
						placeholder="选择月"
					>
					</el-date-picker>

					<el-popover popper-class="popper-col" :visible="showPopover" placement="bottom" :hide-after="0" trigger="focus">
						<template #reference>
							<el-button id="popover" class="mx-1 view-data" @click="showPopover = true">
								<span class="view-data">
									{{ filterCol.length !== 6 ? (filterCol.length === 1 ? filterCol.join('') : filterCol.join(' ')) : '全部' }}
								</span>
							</el-button>
						</template>
						<el-checkbox-group v-model="filterCol" fill="#1C9399" :min="1">
							<li style="list-style-type: none">
								<el-checkbox label="采购配发" value="采购配发"> 采购配发 </el-checkbox>
							</li>
							<li style="list-style-type: none">
								<el-checkbox label="投放选点" value="投放选点"> 投放选点 </el-checkbox>
							</li>
							<li style="list-style-type: none">
								<el-checkbox label="投放到店" value="投放到店"> 投放到店 </el-checkbox>
							</li>
							<li style="list-style-type: none">
								<el-checkbox label="投放速度" value="投放速度"> 投放速度 </el-checkbox>
							</li>
							<li style="list-style-type: none">
								<el-checkbox label="投放品质" value="投放品质"> 投放品质 </el-checkbox>
							</li>
							<li style="list-style-type: none">
								<el-checkbox label="投放使用" value="投放使用"> 投放使用 </el-checkbox>
							</li>
						</el-checkbox-group>
						<!-- <el-button type="primary" style="width: 100%; color: white; margin-top: 10px" @click="handleCheckedChange"> 确定 </el-button> -->
					</el-popover>
					<el-button type="primary" class="m-1" @click="fetchSummaryList()">查询</el-button>
					<el-button type="info" class="m-1" @click="reset">重置</el-button>
				</el-col>
				<el-col :span="2" align="right">
					<el-button type="info" class="m-1" @click="showInvest = true" v-if="deptLevel === 2"> 投放目标 </el-button>
					<el-button
						type="primary"
						class="m-1"
						@click="clickExport"
						:disabled="Local.get('userInfo').deptLevel !== 2 && Local.get('userInfo').deptLevel !== 3 && Local.get('userInfo').deptLevel !== 4"
					>
						导出
					</el-button>
				</el-col>
			</el-row>
		</el-dialog>
	</div>
</template>
<script setup lang="ts" name="投放管理报表">
import { Local } from '/@/utils/storage';
import { configControllerGetSubdivision } from '/@/api/assetList';
import {
	fetchSummaryListApi,
	summaryListExportApi,
	downloadSummaryListSampleApi,
	fetchInvestDetailListApi,
	investDetailExportApi,
	investChartApi,
	threeChartApi,
} from '/@/api/Invest';
import { UploadProps, ElMessage, UploadRawFile, genFileId } from 'element-plus';
import utils from '/@/utils/index';
import dayjs from 'dayjs';
import { Filter } from '@element-plus/icons-vue';
import * as echarts from 'echarts';
import useResize from '/@/hooks/useChartResize';

class Initialization {
	deptId?: undefined | string | number = undefined;

	month?: undefined | string | number = dayjs().format('YYYY-MM');

	pageNum: number = 1;

	pageSize: number = 40;

	year?: undefined | string | number = undefined;

	dq?: undefined | string | number = undefined;

	fq?: undefined | string | number = undefined;

	type: string = 'month';

	hierarchy: undefined | number = undefined;
}

class detailInitialization {
	deptLevel?: undefined | string | number = undefined;

	month?: undefined | string | number = dayjs().format('YYYY-MM');

	pageNum: number = 1;

	pageSize: number = 40;

	type: string = 'year';
}

var investChart: echarts.ECharts | null;
var releaseChart: echarts.ECharts | null;
var stockChart: echarts.ECharts | null;
var usageChart: echarts.ECharts | null;
const invest = ref(null);
const usage = ref(null);
const stock = ref(null);
const release = ref(null);
const dept = ref<any>({});
const showExport = ref<boolean>(false);
const showPopover = ref<boolean>(false);
const showFilter = ref<boolean>(false);
const tableData = ref<any>([]);
const loading = ref(false);
const tabPosition = ref('list');
const total = ref();
const filterCol = ref<any>(['采购配发', '投放选点', '投放到店', '投放速度', '投放品质', '投放使用']);
const listQuery = ref(new Initialization());
const detailQuery = ref(new detailInitialization());
const deptLevel = Local.get('userInfo').deptLevel;
const showInvest = ref<boolean>(false);
const exportName = ref<string>('');
const uploadRef = ref();
const selectedDeptName = ref('');
const flag = ref<number>(1);
const upload = ref<any>({
	year: dayjs().format('YYYY'),
	fileName: '',
});
const disabledDate = (time: any) => {
	return time.getTime() > Date.now() - 8.64e7;
};
const dyHeader = ref([
	{
		name: '战区',
		prop: 'firstCol',
	},
	{
		name: '大区',
		prop: 'secondCol',
	},
	{
		name: '营业部',
		prop: 'thirdCol',
	},
]);
const fileList = ref([]);
const offsetTop = ref<string>('0px');
const header = { 'Access-Token': `${Local.get('token')}` };
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/put-in-management-report/import'
		: import.meta.env.VITE_API_URL + 'put-in-management-report/import';

selectedDeptName.value = Local.get('userInfo').deptName;

onMounted(() => {
	nextTick(() => {
		offsetTop.value = document.getElementById('invest')!.offsetTop + 120 + 'px';
	});
});

const addComma = computed(() => (data: any, type?: string) => {
	if (type && type === '库存可投天数' && data === -1) {
		return '∞';
	} else {
		return data?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') || '--';
	}
});

const fetchSummaryList = async (id?: string | number) => {
	loading.value = true;
	if (!id) {
		if (listQuery.value.fq) {
			listQuery.value.deptId = listQuery.value.fq;
		} else {
			listQuery.value.deptId = listQuery.value.dq;
		}
	} else {
		listQuery.value.deptId = id;
	}
	try {
		if (listQuery.value.type === 'year') listQuery.value.month = listQuery.value.month!.slice(0, 4);
		// 如果是当月第一天   查上个月
		const data = await fetchSummaryListApi(listQuery.value);
		tableData.value = data.data.rows;
		if (tableData.value.length !== 0 && tableData.value[1].firstCol && tableData.value[1].secondCol && tableData.value[1].thirdCol) {
			dyHeader.value = [
				{
					name: '战区',
					prop: 'firstCol',
				},
				{
					name: '大区',
					prop: 'secondCol',
				},
				{
					name: '营业部',
					prop: 'thirdCol',
				},
			];
		} else if (tableData.value.length !== 0 && tableData.value[1].firstCol && tableData.value[1].secondCol) {
			dyHeader.value = [
				{
					name: '战区',
					prop: 'firstCol',
				},
				{
					name: '大区',
					prop: 'secondCol',
				},
			];
		} else if (tableData.value.length !== 0 && tableData.value[1].thirdCol && tableData.value[1].secondCol) {
			dyHeader.value = [
				{
					name: '大区',
					prop: 'secondCol',
				},
				{
					name: '营业部',
					prop: 'thirdCol',
				},
			];
		} else if (tableData.value.length !== 0 && tableData.value[1].thirdCol) {
			dyHeader.value = [
				{
					name: '营业部',
					prop: 'thirdCol',
				},
			];
		} else if (tableData.value.length !== 0 && tableData.value[1].secondCol) {
			dyHeader.value = [
				{
					name: '大区',
					prop: 'secondCol',
				},
			];
		} else if (tableData.value.length !== 0 && tableData.value[1].firstCol) {
			dyHeader.value = [
				{
					name: '战区',
					prop: 'firstCol',
				},
			];
		}
		total.value = data.data.total;
		loading.value = false;
	} catch {
		loading.value = false;
	}
};

const fetchDetailList = async () => {
	loading.value = true;
	if (detailQuery.value.type === 'year') detailQuery.value.month = detailQuery.value.month!.slice(0, 4);
	const data = await fetchInvestDetailListApi(detailQuery.value);
	tableData.value = data.data.rows;
	if (tableData.value.length !== 0 && tableData.value[1].thirdCol && tableData.value[1].secondCol && tableData.value[1].firstCol) {
		dyHeader.value = [
			{
				name: '营业部',
				prop: 'firstCol',
			},
			{
				name: '营业所',
				prop: 'secondCol',
			},
			{
				name: '业代',
				prop: 'thirdCol',
			},
		];
	} else if (tableData.value.length !== 0 && tableData.value[1].secondCol && tableData.value[1].firstCol) {
		dyHeader.value = [
			{
				name: '营业部',
				prop: 'firstCol',
			},
			{
				name: '营业所',
				prop: 'secondCol',
			},
		];
	}
	total.value = data.data.total;
	loading.value = false;
};

const fetchDeptList = async (init = false, id?: number | string, type?: string | number) => {
	// 战区 大区 营业部
	if (!init) fetchSummaryList(id);
	if (!init && type === 'dq') {
		listQuery.value['fq'] = '';
	}
	if (!init && !id && dept.value[type].length !== 0) {
		if (type === 'dq') {
			listQuery.value['fq'] = '';
			delete dept.value['fq'];
			selectedDeptName.value = Local.get('userInfo').deptName;
		} else {
			selectedDeptName.value = dept.value['dq'].find((item: { id: string | number | undefined }) => item.id === listQuery.value.dq).deptName;
		}
		return;
	}
	const response = await configControllerGetSubdivision({ id: init ? Local.get('userInfo').deptId : id });
	if (init) {
		if (deptLevel === 2) {
			dept.value.dq = response.data;
		} else if (deptLevel === 3) {
			dept.value.fq = response.data;
		}
	} else {
		if (type === 'dq') {
			dept.value.fq = response.data;
		}
		selectedDeptName.value = dept.value[type].find((item: { id: string | number | undefined }) => item.id === id).deptName;
	}
};

const resetMonth = () => {
	// fetchDeptList(false, listQuery[index], index)
	if (tabPosition.value === 'list') {
		listQuery.value.type === 'year'
			? (listQuery.value.month = listQuery.value.month!.slice(0, 4))
			: (listQuery.value.month = dayjs().format('YYYY-MM'));
	} else {
		detailQuery.value.type === 'year'
			? (detailQuery.value.month = detailQuery.value.month!.slice(0, 4))
			: (detailQuery.value.month = dayjs().format('YYYY-MM'));
	}
};

const handleExceed: UploadProps['onExceed'] = (files) => {
	uploadRef.value!.clearFiles();
	const file = files[0] as UploadRawFile;
	file.uid = genFileId();
	uploadRef.value!.handleStart(file);
};

const handleSuccess = (response: any, file: any, fileList: any) => {
	if (!response.success) {
		// query.value.fileName = '';
		// fileList.value = fileList
		ElMessage.error(response.message);
	} else {
		ElMessage.success(response.message);
	}
};

const beforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
	if (!upload.value.year) ElMessage.error('请先选择年份!');
	if (rawFile.size / 1024 / 1024 > 5) {
		ElMessage.error('文件大小超过5MB!');
		return false;
	} else {
		upload.value.fileName = rawFile.name;
		return true;
	}
};

const placeholder = computed(() => (type: string | number) => {
	if (type === 'dq') {
		return '请选择战区';
	} else if (type === 'fq') {
		return '请选择大区';
	} else {
		return '请选择营业部';
	}
});

const headerRowStyle = ({ column }) => {
	if (column.label === '') {
		return { background: '#EAF6FF', color: '#909399' };
	} else if (column.label === '采购配发' || column.label === '新机选点达成') {
		return { background: '#F7DDDD', color: '#909399' };
	} else if (column.label === '投放选点' || column.label === '新机投放进度达成') {
		return { background: '#DDF7E8', color: '#909399' };
	} else if (column.label === '投放到店' || column.label === '新机投放速度') {
		return { background: '#FCECD6', color: '#909399' };
	} else if (column.label === '投放品质' || column.label === '新机投放品质') {
		return { background: '#E9F2F5', color: '#909399' };
	} else if (column.label === '投放使用') {
		return { background: '#E2EFDA', color: '#909399' };
	} else if (column.label === '投放速度') {
		return { background: '#c8dfff', color: '#909399' };
	} else {
		return { background: '#f4e7d9', color: '#909399' };
	}
	// else {
	// 	return { fontSize: '16px', fontWeight: 400 };
	// }
};

const handleBodyClick = (e) => {
	const popover = document.getElementById('popover');
	if (popover && !e.target.className.includes('el-checkbox') && !e.target.className.includes('view-data')) {
		showPopover.value = false;
	}
	return;
};

const handleSizeChange = (val: any) => {
	if (tabPosition.value === 'list') {
		listQuery.value.pageSize = val;
		fetchSummaryList();
	} else {
		detailQuery.value.pageSize = val;
		fetchDetailList();
	}
};

const handleCurrentChange = (val: any) => {
	if (tabPosition.value === 'list') {
		listQuery.value.pageNum = val;
		fetchSummaryList();
	} else {
		detailQuery.value.pageNum = val;
		fetchDetailList();
	}
};

const firstPage = () => {
	if (tabPosition.value === 'list') {
		listQuery.value.pageNum = 1;
		fetchSummaryList();
	} else {
		detailQuery.value.pageNum = 1;
		fetchDetailList();
	}
};

const reset = () => {
	if (tabPosition.value === 'list') {
		if (listQuery.value.dq) delete dept.value['fq'];
		Object.assign(listQuery.value, new Initialization());
		filterCol.value = ['采购配发'];
	} else {
		Object.assign(detailQuery.value, new detailInitialization());
	}
};

const clickExport = () => {
	exportName.value = `${tabPosition.value === 'list' ? selectedDeptName.value : ''}${
		tabPosition.value === 'list' ? listQuery.value.month : detailQuery.value.month
	}投放管理数据.xls`;
	showExport.value = true;
};

const download = async () => {
	const data = await downloadSummaryListSampleApi();
	utils.exportDocument(data, '投放目标导入模板.xlsx');
};

const changeListData = () => {
	tableData.value = [];
	if (tabPosition.value === 'list') {
		fetchSummaryList();
	} else {
		fetchDetailList();
	}
};

const confirmUpload = async () => {
	if (fileList.value.length === 0) {
		ElMessage.error('请选择上传文件');
		return;
	}
	uploadRef.value!.submit();
};

const resize = () => {
	if (!investChart) investChart = echarts.init(invest.value as unknown as HTMLElement);
	if (investChart) investChart.resize();
	if (!releaseChart) releaseChart = echarts.init(release.value as unknown as HTMLElement);
	if (releaseChart) releaseChart.resize();
	if (!stockChart) stockChart = echarts.init(stock.value as unknown as HTMLElement);
	if (stockChart) stockChart.resize();
	if (!usageChart) usageChart = echarts.init(usage.value as unknown as HTMLElement);
	if (usageChart) usageChart.resize();
};

const fetchInvest = async () => {
	// const { cloned } = useCloned(listQuery.value);
	// console.log(listQuery.value);
	// if (dayjs().format('YYYY-MM-DD') === dayjs().startOf('month').format('YYYY-MM-DD')) {
	// 	if (cloned.value.month) {
	// 		cloned.value.month = dayjs().subtract(1, 'month').endOf('month').format('YYYY-MM');
	// 	}
	// }
	const { data } = await investChartApi({ flag: flag.value, month: listQuery.value.month });
	if (!investChart) investChart = echarts.init(invest.value as unknown as HTMLElement);
	type EChartsOption = echarts.EChartsOption;
	var option: EChartsOption;
	option = {
		tooltip: {
			trigger: 'axis',
			axisPointer: {
				type: 'shadow',
			},
		},
		// legend: {
		// 	left: 'center',
		// 	bottom: '0%',
		// 	itemHeight: 15,
		// 	itemWidth: 15,
		// },
		grid: {
			top: '5%',
			left: '0%',
			right: '0%',
			bottom: '10%',
			containLabel: true,
		},
		dataZoom: [
			{
				id: 'dataZoomY',
				start: 0,
				show: true, //是否显示滑动条，不影响使用
				type: 'slider', // 这个 dataZoom 组件是 slider 型 dataZoom 组件
				startValue: 0, // 从头开始。
				endValue: 4, // 一次性展示5个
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
				maxValueSpan: 4,
				minValueSpan: 4,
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
		xAxis: [
			{
				type: 'category',
				axisTick: { show: false },
				data: data.dateList.map((item) => item.slice(5, item.length)).reverse(),
			},
		],
		yAxis: [
			{
				show: false,
				type: 'value',
			},
		],
		series: [
			{
				name: '量产(台)',
				type: 'bar',
				color: '#C8E7E6',
				emphasis: {
					focus: 'series',
				},
				barCategoryGap: '1%',
				barWidth: 10,
				data: data.quantityNumList.reverse(),
			},
			{
				name: '投放(台)',
				type: 'bar',
				color: '#F84D46',
				emphasis: {
					focus: 'series',
				},
				data: data.putInNumList.reverse(),
				// barGap: '5%',
				barWidth: 10,
				barCategoryGap: '1%',
			},
			{
				name: '到货(台)',
				type: 'bar',
				color: '#D6E0F4',
				emphasis: {
					focus: 'series',
				},
				barCategoryGap: '1%',
				barWidth: 10,
				data: data.arrivalNumList.reverse(),
			},
		],
	};
	option && investChart.setOption(option, true);
	investChart.getZr().on('mousemove', (param) => {
		investChart?.getZr().setCursorStyle('pointer');
	});
};

const fetchRelease = (data: any) => {
	if (!releaseChart) releaseChart = echarts.init(release.value as unknown as HTMLElement);
	type EChartsOption = echarts.EChartsOption;
	var option: EChartsOption;
	option = {
		tooltip: {
			trigger: 'axis',
			axisPointer: {
				type: 'shadow',
			},
		},
		dataZoom: [
			{
				id: 'dataZoomY',
				start: 0,
				show: true, //是否显示滑动条，不影响使用
				type: 'slider', // 这个 dataZoom 组件是 slider 型 dataZoom 组件
				startValue: 0, // 从头开始。
				endValue: 4, // 一次性展示5个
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
				maxValueSpan: 4,
				minValueSpan: 4,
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
		// legend: {
		// 	left: 'center',
		// 	bottom: '0%',
		// 	itemHeight: 15,
		// 	itemWidth: 15,
		// },
		grid: {
			top: '5%',
			left: '0%',
			right: '0%',
			bottom: '10%',
			containLabel: true,
		},
		xAxis: [
			{
				type: 'category',
				axisTick: { show: false },
				data: data.dateList.map((item) => item.slice(5, item.length)).reverse(),
			},
		],
		yAxis: [
			{
				show: false,
				type: 'value',
			},
		],
		series: [
			{
				name: '选点(台)',
				type: 'bar',
				color: '#C8E7E6',
				emphasis: {
					focus: 'series',
				},
				data: data.selectionNumList.reverse(),
				barCategoryGap: '1%',
				barWidth: 10,
			},
			{
				name: '投放(台)',
				type: 'bar',
				color: '#F84D46',
				emphasis: {
					focus: 'series',
				},
				data: data.putInNumList.reverse(),
				barCategoryGap: '1%',
				barWidth: 10,
			},
			{
				name: '派单(台)',
				type: 'bar',
				color: '#D6E0F4',
				emphasis: {
					focus: 'series',
				},
				data: data.loadingNumList.reverse(),
				barCategoryGap: '1%',
				barWidth: 10,
			},
		],
	};
	option && releaseChart.setOption(option, true);
	releaseChart.getZr().on('mousemove', () => {
		releaseChart?.getZr().setCursorStyle('pointer');
	});
};

const fetchStock = (data: any) => {
	if (!stockChart) stockChart = echarts.init(stock.value as unknown as HTMLElement);
	type EChartsOption = echarts.EChartsOption;
	var option: EChartsOption;
	option = {
		tooltip: {
			trigger: 'axis',
		},
		// legend: {
		// 	data: ['在库(台)', '可投天数(台)'],
		// 	left: 'center',
		// 	bottom: '0%',
		// },
		grid: {
			top: '0%',
			left: '0%',
			right: '0%',
			bottom: '10%',
			containLabel: true,
		},
		dataZoom: [
			{
				id: 'dataZoomY',
				start: 0,
				show: true, //是否显示滑动条，不影响使用
				type: 'slider', // 这个 dataZoom 组件是 slider 型 dataZoom 组件
				startValue: 0, // 从头开始。
				endValue: 4, // 一次性展示5个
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
				maxValueSpan: 4,
				minValueSpan: 4,
				bottom: 3,
				left: 10,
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
		xAxis: [
			{
				type: 'category',
				axisTick: { show: false },
				data: data.dateList.map((item: string | any[]) => item.slice(5, item.length)).reverse(),
				axisPointer: {
					type: 'shadow',
				},
			},
		],
		yAxis: [
			{
				show: false,
				type: 'value',
				axisLabel: {},
			},
			{
				show: false,
				type: 'value',
				max: Math.max(...data.putInDaysList) * 2,
				min: 0,
				axisLabel: {},
			},
		],
		series: [
			{
				name: '在库(台)',
				type: 'bar',
				barWidth: 20,
				color: '#F84D46',
				data: data.inStoreNumList.reverse(),
			},
			{
				name: '可投天数(台)',
				color: '#C9D4E0',
				type: 'line',
				yAxisIndex: 1,
				smooth: true,
				data: data.putInDaysList.reverse(),
			},
		],
	};
	option && stockChart.setOption(option, true);
	stockChart.getZr().on('mousemove', () => {
		stockChart?.getZr().setCursorStyle('pointer');
	});
};

const fetchUsage = (data: any) => {
	if (!usageChart) usageChart = echarts.init(usage.value as unknown as HTMLElement);
	type EChartsOption = echarts.EChartsOption;
	var option: EChartsOption;
	option = {
		tooltip: {
			trigger: 'axis',
		},
		// legend: {
		// 	left: 'center',
		// 	bottom: '0%',
		// 	icon: 'rect',
		// },
		grid: {
			top: '0%',
			left: '0%',
			right: '0%',
			bottom: '10%',
			containLabel: true,
		},
		dataZoom: [
			{
				id: 'dataZoomY',
				start: 0,
				show: true, //是否显示滑动条，不影响使用
				type: 'slider', // 这个 dataZoom 组件是 slider 型 dataZoom 组件
				startValue: 0, // 从头开始。
				endValue: 4, // 一次性展示5个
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
				maxValueSpan: 4,
				minValueSpan: 4,
				bottom: 3,
				left: 10,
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
		xAxis: {
			axisTick: { show: false },
			type: 'category',
			data: data.dateList.map((item) => item.slice(5, item.length)).reverse(),
		},
		yAxis: {
			show: false,
			type: 'value',
			max: Math.max(Math.max(...data.openRatioList), Math.max(...data.useRatioList)) * 2,
		},
		series: [
			{
				name: '开机率',
				type: 'line',
				smooth: true,
				showSymbol: false,
				color: '#00C9D5',
				data: data.openRatioList.reverse(),
			},
			{
				name: '使用率',
				type: 'line',
				showSymbol: false,
				smooth: true,
				color: '#1172D6',
				data: data.useRatioList.reverse(),
			},
		],
	};
	option && usageChart.setOption(option, true);
	usageChart.getZr().on('mousemove', () => {
		usageChart?.getZr().setCursorStyle('pointer');
	});
};

const fetchThreeChart = async () => {
	// const { cloned } = useCloned(listQuery.value);
	// if (dayjs().format('YYYY-MM-DD') === dayjs().startOf('month').format('YYYY-MM-DD')) {
	// 	if (cloned.value.month) {
	// 		cloned.value.month = dayjs().subtract(1, 'month').endOf('month').format('YYYY-MM');
	// 	}
	// }
	const { data } = await threeChartApi({ month: listQuery.value.month });
	fetchRelease(data);
	fetchStock(data);
	fetchUsage(data);
};

onMounted(() => {
	nextTick(() => {
		document.addEventListener('click', handleBodyClick);
		if (deptLevel === 5) listQuery.value.hierarchy = 3;
		if (deptLevel === 2 || deptLevel === 3 || deptLevel === 4) {
			if (deptLevel === 4) listQuery.value.hierarchy = 2;
			if (deptLevel === 3 || deptLevel === 2) listQuery.value.hierarchy = 1;
			tabPosition.value = 'list';
			if (dayjs().format('YYYY-MM-DD') === dayjs().startOf('month').format('YYYY-MM-DD')) {
				if (listQuery.value.month) {
					listQuery.value.month = dayjs().subtract(1, 'month').endOf('month').format('YYYY-MM');
				}
			}
			fetchDeptList(true);
			fetchSummaryList();
			fetchInvest();
			fetchThreeChart();
		} else {
			tabPosition.value = 'detail';
			fetchDetailList();
		}
	});
});

onUnmounted(() => {
	document.removeEventListener('click', handleBodyClick);
});

defineExpose({
	resize,
	detectedDom: [invest, release, stock, usage],
});

useResize();
</script>

<style lang="scss" scoped>
@media screen and (max-width: 1280px) {
	.radio-scale {
		transform: scale(0.8);
	}
}

:deep(.filer-modal) {
	// display:flex  !important;
	margin: 180px 0 0 340px !important;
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
