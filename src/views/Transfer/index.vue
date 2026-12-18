<template>
	<div>
		<div class="flex align-content page-header justify-content-space-between">
			<div class="flex align-items-center">
				<div class="title">划拨</div>
				<!-- <el-button type="primary" size="small" @click="application()">申请</el-button> -->
			</div>	
			<div>
				<el-badge :value="badges" :offset="[-8, 5]">
					<el-button class="m-1" @click="drawerShow = true">筛选</el-button>
				</el-badge>
				<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
			</div>
			<el-drawer v-model="drawerShow" title="查询条件" :with-header="true" size="15%" class="drawer-box" :modal="false" @close="drawerShow = false">
				<div class="drawer-body">
					<el-form class="form-box" label-position="top" label-width="auto">
						<el-form-item label="划出战区">
							<el-select v-model="hczhanqu" clearable placeholder="划出战区" filterable @change="changeSubdivision('划出战区')">
								<el-option v-for="item in hchczhanquOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item  v-if="hczhanqu"  label="划出大区">
							<el-select v-model="hcdaqu" clearable placeholder="划出大区" filterable @change="changeSubdivision('划出大区')" >
								<el-option v-for="item in hcdaquOptions" :key="item.value" :label="item.label" :value="item.value"/>
							</el-select>
						</el-form-item>
						<el-form-item v-if="hcdaqu && hczhanqu" label="划出营业部">
							<el-select v-model="hcyingyebu" clearable placeholder="划出营业部" filterable  @change="changeSubdivision('划出营业部')">
								<el-option v-for="item in hcyingyebuOptions" :key="item.value" :label="item.label" :value="item.value"/>
							</el-select>
						</el-form-item>
						<el-form-item label="划入战区">
							<el-select v-model="hrzhanqu" clearable placeholder="划入战区" filterable @change="changeSubdivision('划入战区')">
								<el-option v-for="item in hrhczhanquOptions" :key="item.value" :label="item.label" :value="item.value" />
							</el-select>
						</el-form-item>
						<el-form-item  v-if="hrzhanqu"  label="划入大区">
							<el-select v-model="hrdaqu" clearable placeholder="划入大区" filterable @change="changeSubdivision('划入大区')" >
								<el-option v-for="item in hrdaquOptions" :key="item.value" :label="item.label" :value="item.value"/>
							</el-select>
						</el-form-item>
						<el-form-item v-if="hrdaqu && hrzhanqu" label="划入营业部">
							<el-select v-model="hryingyebu" clearable placeholder="划入营业部" filterable  @change="changeSubdivision('划入营业部')">
								<el-option v-for="item in hryingyebuOptions" :key="item.value" :label="item.label" :value="item.value"/>
							</el-select>
						</el-form-item>
						<el-form-item label="门店编号或名称">
							<el-input v-model="shopCodeOrName" :suffix-icon="Search" class="w100" placeholder="门店编号或名称" />
						</el-form-item>
						
						<el-form-item label="申请单号">
							<el-input v-model="serialNumber" :suffix-icon="Search" class="w100" placeholder="申请单号" />
						</el-form-item>
						<el-form-item label="NC资产号">
							<el-input v-model="assetCodeNc" :suffix-icon="Search" class="w100" placeholder="NC资产号" />
						</el-form-item>
						<el-form-item label="设备条码">
							<el-input v-model="assetCode" :suffix-icon="Search" class="w100" placeholder="设备条码" />
						</el-form-item>
						<el-form-item label="申请时间">
							<el-date-picker
								v-model="cannibalizeTime"
								value-format="YYYY-MM-DD"
								type="daterange"
								:disabled-date="disableCurrent"
								range-separator="至"
								start-placeholder="开始时间"
								end-placeholder="结束时间"
							/>
						</el-form-item>
					</el-form>
					<div class="drawer-footer">
						<el-button type="primary" @click="chaxun()">查询</el-button>
						<el-button type="info" @click="clickResetButton()">重置</el-button>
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
				max-height="75vh"
			>
				<el-table-column show-overflow-tooltip prop="serialNumber" label="申请单号" width="240" align="center">
					<template #default="scope">
						<span class="blue-link" @click="clicKorderNumber(scope.row.id)">{{ scope.row.serialNumber }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="status" label="单据状态" min-width="120" align="center">
					<template #default="scope">
						<span>{{ getStatusText(scope.row.status) }}</span>
					</template>
				</el-table-column>
				<el-table-column show-overflow-tooltip prop="fromRegionName" label="划出战区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="fromPartitionName" label="划出大区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="fromDeptName" label="划出营业部" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="toRegionName" label="划入战区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="toPartitionName" label="划入大区" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="toDeptName" label="划入营业部" min-width="140" align="center" />
				<el-table-column show-overflow-tooltip prop="createAt" label="申请日期" min-width="220" align="center" />
				<el-table-column show-overflow-tooltip prop="count" label="申请数量" min-width="120" align="center" />
				<el-table-column show-overflow-tooltip prop="applyName" label="申请人" min-width="100" align="center" />
				<el-table-column show-overflow-tooltip prop="reason" label="申请原因" min-width="170" align="center" />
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
		<!-- 导出 -->
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="query"
			:exportFuc="huaboExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
		<!-- 申请对话框 -->
		<div class="shenqing">
			<el-dialog v-model="centerDialogVisible" title="划拨申请" width="40%" align-center>
				<div class="dhk">
					<div>
						<span>划出部门</span>
						<el-select v-model="value1" class="m-2" placeholder="请选择战区" clearable size="small" @change="handleSelectChange">
							<el-option v-for="item in options1" :key="item.id" :label="item.name" :value="item.id" />
						</el-select>
						<el-select v-model="value2" class="m-2" placeholder="选择营业部" clearable size="small" @change="handleSelectChange2">
							<el-option v-for="item in options2" :key="item.id" :label="item.name" :value="item.id" />
						</el-select>
					</div>
					<div>
						<span>划入部门</span>
						<el-select v-model="value3" class="m-2" placeholder="请选择战区" clearable size="small" @change="handleSelectChange1">
							<el-option v-for="item in options1" :key="item.value" :label="item.name" :value="item.id" />
						</el-select>
						<el-select v-model="value4" class="m-2" placeholder="选择营业部" clearable size="small" @change="handleSelectChange3">
							<el-option v-for="item in options4" :key="item.value" :label="item.name" :value="item.id" />
						</el-select>
					</div>
					<div class="xuanzeshebei">
						<span>选择设备</span>
						<el-radio-group v-model="radio" @change="shebeixuanze">
							<el-radio style="margin-right: 40px" :label="0">全部</el-radio>
							<el-radio :label="1">组织</el-radio>
							<el-radio :label="2">设备</el-radio>
							<el-radio :label="3">业代</el-radio>
						</el-radio-group>
					</div>
					<div class="all quanbu" v-if="radio == 0">
						<p v-if="Numberdevices">共{{ Numberdevices }}台设备</p>
						<p v-if="Numberdevices === 0">暂无设备</p>
					</div>
					<div class="all zuzhi" v-if="radio == 1">
						<button @click="Selectorganization">选择组织</button>
						<div v-if="zuzhinames.length > 0" class="zuzhi-main">
							<div v-for="(name, index) in zuzhinames" :key="index">{{ name }}</div>
						</div>
						<p v-if="zuzhinames.length > 0">共{{ zuzhinames.length }}个组织，{{ zuzhitotal }}台设备</p>
					</div>
					<div class="all shebei" v-if="radio == 2">
						<button @click="Selectorshebei">选择设备</button>
						<button @click="daorushebei">导入设备</button>
						<div class="zuzhi-main">
							<div v-for="(item, index) in yixuanze1" :key="index">{{ item.assetCode }}</div>
						</div>
						<p>共{{ yixuanze1.length }}台设备</p>
					</div>
					<div class="all yedai" v-if="radio == 3">
						<button @click="Selectoryedai">选择业代</button>

						<p v-if="yixuanze.length > 0">
							<span>已选择：</span>
							<span v-for="(item, index) in yixuanze" :key="index">{{ item.agentName }}</span>
							<span> 共{{ yedaiNum }}台设备</span>
						</p>
					</div>
					<div class="cause">
						<span style="width: 80px">申请原因</span>
						<el-input
							v-model="tijiaoshenqcanshu.allotmentApplyVo.reason"
							maxlength="50"
							placeholder="请填写申请原因"
							show-word-limit
							type="textarea"
							:rows="5"
						/>
					</div>
				</div>
				<template #footer>
					<span class="dialog-footer">
						<el-button @click="centerDialogVisible = false">取消</el-button>
						<el-button type="primary" @click="tijiaoshenqing"> 确定 </el-button>
					</span>
				</template>
			</el-dialog>
		</div>
		<!-- 选择组织 -->
		<div class="xuanzezuzhi">
			<el-dialog v-model="centerDialogVisible1" title="选择部门" width="30%" align-center draggable>
				<div class="dhk">
					<el-tree :data="data" show-checkbox node-key="id" ref="treeRef" :props="defaultProps" @check-change="handleNodeClick" />
				</div>
				<template #footer>
					<span class="dialog-footer">
						<el-button @click="centerDialogVisible1 = false">取消</el-button>
						<el-button type="primary" @click="zuzhiqueding"> 确定 </el-button>
					</span>
				</template>
			</el-dialog>
		</div>
		<!-- 选择业代 -->
		<div class="xuanzeyedai">
			<el-dialog v-model="centerDialogVisible2" title="选择业代" width="50%" align-center draggable>
				<div class="dhk weigth">
					<div style="width: ; border-right: 1px solid #d5d5d5; padding: 20px">
						<div>
							<p>今麦郎</p>
						</div>
						<div>
							<el-tree :data="data" node-key="id" ref="treeRef" :props="defaultProps" @node-click="handleNodeClick1" />
						</div>
					</div>
					<div style="width: 50%; border-right: 1px solid #d5d5d5; padding: 20px">
						<div>
							<el-input v-model="yedainame" class="w-50 m-2" placeholder="姓名搜索" size="small" />
							<button
								style="
									vertical-align: middle;
									background-color: #c81415;
									border: none;
									padding: 2px 8px;
									color: white;
									border-radius: 5px;
									cursor: pointer;
								"
							>
								搜索
							</button>
						</div>
						<div>
							<el-table border ref="multipleTableRef" :data="tableData1" style="width: 100%" @selection-change="handleSelectionChange" align-center>
								<el-table-column show-overflow-tooltip type="selection" width="55" />
								<el-table-column show-overflow-tooltip label="业代姓名" width="">
									<template #default="scope">{{ scope.row.agentName }}</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip property="agentPhone" label="业代电话" width="" />
							</el-table>
							<!-- <div style="display: flex; justify-content: center">
								<el-pagination
									small
									background
									layout="prev, pager, next"
									:total="50"
									class="mt-4"
									prev-text="上一项"
									next-text="下一项"
									@current-change="yedaiyema"
								/>
							</div> -->
						</div>
					</div>
					<div style="width: 30%; padding: 20px 10px" class="weigth">
						<div style="display: flex; justify-content: space-between">
							<p>已选：{{ yixuanze.length }}人</p>
							<p style="cursor: pointer" @click="qingkong">清空</p>
						</div>
						<div style="margin-top: 10px; padding: 0 10px">
							<div style="display: flex; justify-content: space-between" v-for="(item, index) in yixuanze" :key="index">
								<p>{{ item.agentName }}</p>
								<p style="cursor: pointer" @click="removeItem(index)">×</p>
							</div>
						</div>
					</div>
				</div>
				<template #footer>
					<span class="dialog-footer">
						<el-button @click="centerDialogVisible2 = false">取消</el-button>
						<el-button type="primary" @click="yedaiqueren"> 确定 </el-button>
					</span>
				</template>
			</el-dialog>
		</div>
		<!-- 选择设备 -->
		<div class="xuanzeshebei xuanzeyedai">
			<el-dialog v-model="centerDialogVisible3" title="选择设备" width="50%" align-center draggable>
				<div class="dhk weigth">
					<div style="width: ; border-right: 1px solid #d5d5d5; padding: 20px">
						<div>
							<p>今麦郎</p>
						</div>
						<div>
							<el-tree :data="data" node-key="id" ref="treeRef" :props="defaultProps" @node-click="handleNodeClick2" />
						</div>
					</div>
					<div style="width: 50%; border-right: 1px solid #d5d5d5; padding: 20px">
						<div>
							<el-input v-model="tiaoma" class="w-50 m-2" clearable placeholder="请输入设备条码" size="small" />
							<button
								style="
									vertical-align: middle;
									background-color: #c81415;
									border: none;
									padding: 2px 8px;
									color: white;
									border-radius: 5px;
									cursor: pointer;
								"
								@click="sousuoshebei"
							>
								搜索
							</button>
						</div>
						<div>
							<el-table border ref="multipleTableRef" :data="tableData2" style="width: 100%" @selection-change="handleSelectionChange1" align-center>
								<el-table-column show-overflow-tooltip type="selection" width="55" />
								<el-table-column show-overflow-tooltip label="设备条码" width="150">
									<template #default="scope">{{ scope.row.assetCode }}</template>
								</el-table-column>
								<el-table-column show-overflow-tooltip property="shopName" label="门店名称" width="150" />
								<el-table-column show-overflow-tooltip property="contractName" label="签约人" width="150" />
							</el-table>
							<!-- <div style="display: flex; justify-content: center">
								<el-pagination
									small
									background
									layout="prev, pager, next"
									:total="50"
									class="mt-4"
									prev-text="上一项"
									next-text="下一项"
									@current-change="shebeiyema"
								/>
							</div> -->
						</div>
					</div>
					<div style="width: 30%; padding: 20px 10px" class="weigth">
						<div style="display: flex; justify-content: space-between">
							<p>已选：{{ yixuanze1.length }}台设备</p>
							<p style="cursor: pointer" @click="qingkong1">清空</p>
						</div>
						<div style="margin-top: 10px; padding: 0 10px">
							<div style="display: flex; justify-content: space-between" v-for="(item, index) in yixuanze1" :key="index">
								<p>{{ item.assetCode }}</p>
								<p style="cursor: pointer" @click="removeItem1(index)">×</p>
							</div>
						</div>
					</div>
				</div>
				<template #footer>
					<span class="dialog-footer">
						<el-button @click="centerDialogVisible3 = false">取消</el-button>
						<el-button type="primary" @click="shebeiqueren"> 确定 </el-button>
					</span>
				</template>
			</el-dialog>
		</div>
		<!-- 导入设备 -->
		<div class="daorushebei">
			<el-dialog v-model="centerDialogVisible4" title="导入设备" width="40%" align-center draggable>
				<div class="dhk">
					<div class="daorushebei-1">
						<span class="weigth">1、下载导入模板：</span>
						<button @click="downTemplate">下载模板</button>
					</div>
					<div>
						<p class="weigth mt-4">2、上传文件</p>
						<div style="display: flex; margin-top: 20px">
							<el-input
								placeholder="请选择导入文件"
								v-model="file.fileName"
								style="width: 260px; padding-left: 5px; padding-right: 5px"
								:disabled="true"
							>
							</el-input>
							<el-upload
								ref="upload"
								:show-file-list="false"
								:action="apiUrl"
								class="upload-box"
								:headers="header"
								:limit="1"
								:data="wenjian"
								v-model:file-list="fileList"
								:multiple="false"
								accept=".xlsx, .xls"
								:on-exceed="handleExceed"
								:on-success="handleSuccess"
								:before-upload="beforeAvatarUpload1"
							>
								<button class="shangchuan" @click="choseFile">上传文件</button>
								<!-- <el-button class="ml-3" type="success" @click="submitUpload">
				  upload to server
				</el-button> -->
							</el-upload>
						</div>
					</div>
					<div class="weigth mt-16">
						<span>请在此确认需要导入的数据：(确认后只保存验证通过的数据)；</span>
						<span v-if="Daoru !== ''">本次共上传{{ Daoru.allCount }}条；成功{{ Daoru.successCount }}条；失败{{ Daoru.failedCount }}条</span>
					</div>
					<div class="mt-16">
						<el-table ref="multipleTableRef" :data="tableData3" style="width: 100%" @selection-change="handleSelectionChange1" border align-center>
							<el-table-column show-overflow-tooltip label="设备条码" width="">
								<template #default="scope">{{ scope.row.assetCode }}</template>
							</el-table-column>
							<el-table-column show-overflow-tooltip property="shopName" label="门店名称" width="" />
							<el-table-column show-overflow-tooltip property="shopCode" label="门店编码" width="" />
							<el-table-column show-overflow-tooltip property="desc" label="检验结果" width="" />
							<el-table-column show-overflow-tooltip label="操作" width="">
								<template #default="scope">
									<el-button link type="primary" size="small" @click.prevent="shanchu(scope.row)">删除</el-button>
								</template>
							</el-table-column>
						</el-table>
					</div>
				</div>
				<template #footer>
					<span class="dialog-footer">
						<el-button @click="centerDialogVisible4 = false">取消</el-button>
						<el-button type="primary" @click="daoruqueren"> 确定 </el-button>
					</span>
				</template>
			</el-dialog>
		</div>
	</div>
</template>
<script setup lang="ts" name="划拨">
import { remove } from 'nprogress';
import {
	huabolist,
	huaboExport,
	daqulist,
	yingyebulist,
	quanbulist,
	zuzhilist,
	zuzhiqueren,
	shebeilist,
	yedailist,
	yedaiqueren1,
	shanchu1,
	tijiaoshenqing1,
	pinpai,
	stockUpRequisitionDownloadTemplate,
	getAllDepartmentsByRegion
} from '/@/api/cgsq';
import {
	configControllerGetSubdivision
} from '/@/api/assetList'
import {
	getCurrentUserRegion
} from '/@/api/common'
import utils from '/@/utils/index';
import { useRouter } from 'vue-router';
import { Local } from '/@/utils/storage';
import { UploadProps, UploadRawFile, genFileId } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
const selectType = ref('0');
const router = useRouter();
const centerDialogVisible = ref(false);
const centerDialogVisible1 = ref(false);
const centerDialogVisible2 = ref(false);
const centerDialogVisible3 = ref(false);
const centerDialogVisible4 = ref(false);
// import PrepareGoodsImport from './components/prepare_goods_import.vue'
const manufacturer = ref('');
const loading = ref(false);
interface options {
	value: number | string | null;
	label: number | string | null;
}
const disableCurrent = (time: any) => {
	return time.getTime() > Date.now() + 1 * 24 * 60 * 60 * 1000;
};

const cannibalizeTime = ref(null) // 调拨时间
const hczhanqu = ref() // 划出战区
const hcdaqu = ref() // 划出大区
const hcyingyebu = ref() // 划出营业部
const hchczhanquOptions =  ref<options[]>([]); // 战区
const hcdaquOptions = ref<options[]>([]); //大区
const hcyingyebuOptions = ref<options[]>([]); // 营业部
// 划出部门
const value1 = ref(''); //划出部门战区
const options1 = ref([]);
const value2 = ref(''); //划出部门营业部
const options2 = ref([]);
// 划入部门
const hrzhanqu = ref() // 划入战区
const hrdaqu = ref() // 划入大区
const hryingyebu = ref() // 划入营业部
const hrhczhanquOptions =  ref<options[]>([]); // 战区
const hrdaquOptions = ref<options[]>([]); //大区
const hryingyebuOptions = ref<options[]>([]); // 营业部
// 划出部门
const value3 = ref(''); //划入部门战区
const value4 = ref(''); //划入部门营业部
const options4 = ref([]);
const badges = computed(() => {
	let count = 0;
	if (hczhanqu.value) count++;
	if (hcdaqu.value) count++;
	if (hcyingyebu.value) count++;
	if (hrzhanqu.value) count++;
	if (hrdaqu.value) count++;
	if (hryingyebu.value) count++;
	if (shopCodeOrName.value) count++;
	if (serialNumber.value) count++;
	if (assetCodeNc.value) count++;
	if (cannibalizeTime.value)  count++;
	if (assetCode.value) count++;
	return count ? count : '';
});
const drawerShow = ref(false)
// 提交申请的参数
const tijiaoshenqcanshu = ref({
	allotmentApplyVo: {
		cacheKey: '',
		fromDeptId: '',
		reason: '',
		targetList: [],
		toDeptId: '',
		type: 0,
	},
});
// 提交申请
const tijiaoshenqing = async () => {
	console.log('点击了提交申请', tijiaoshenqcanshu.value.allotmentApplyVo);
	if (tijiaoshenqcanshu.value.allotmentApplyVo.fromDeptId == '') {
		ElMessage.error('请选择划出营业部');
	} else if (tijiaoshenqcanshu.value.allotmentApplyVo.toDeptId == '') {
		ElMessage.error('请选择划入营业部');
	} else if (tijiaoshenqcanshu.value.allotmentApplyVo.type !== 0) {
		if (tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey == '' && tijiaoshenqcanshu.value.allotmentApplyVo.targetList == '') {
			ElMessage.error('请选择组织/设备/业代');
		} else {
			if (Daoru.value.failedCount > '0') {
				ElMessage.error('存在错误数据，请选择正确设备');
			} else {
				console.log('可以提交了');
				console.log(tijiaoshenqcanshu.value);
				const data = await tijiaoshenqing1(tijiaoshenqcanshu.value.allotmentApplyVo);
				ElMessage.success(data.message);
				centerDialogVisible.value = false;
			}
		}
	} else {
		const data = await tijiaoshenqing1(tijiaoshenqcanshu.value.allotmentApplyVo);
		centerDialogVisible.value = false;
	}
};
// 选择
const radio = ref(0);
const shebeixuanze = async (val: any) => {
	console.log('选择了', val);
	tijiaoshenqcanshu.value.allotmentApplyVo.type = val;
	if (val == 0) {
		const parmas = {
			departmentId: tijiaoshenqcanshu.value.allotmentApplyVo.fromDeptId,
		};
		if (parmas) {
			const response = await quanbulist(parmas);
			console.log('全部数量', response.data);
			tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey = response.data.cacheKey;
		} else {
			Numberdevices.value = '';
		}
	} else if (val == 1) {
		tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey = '';
	} else if (val == 2) {
		tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey = '';
	} else if (val == 3) {
		tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey = '';
	}
};
// 选择部门
const defaultProps = {
	children: 'children',
	label: 'name',
};
const data = ref([]);
// 点击选择组织
const bumenid = ref('');
const Selectorganization = async () => {
	if (value2.value !== '') {
		const parmas = {
			departmentId: bumenid.value,
		};
		const response = await zuzhilist(parmas);
		console.log('组织列表', response.data);
		data.value = response.data;
		centerDialogVisible1.value = true;
	} else {
		ElMessage.error('请先选择划出营业部');
	}
};
// 监听选择
const zuzhiids = ref([]);
const zuzhinames = ref([]);
const treeRef = ref('');
const handleNodeClick = (nodeData: any) => {
	console.log('多选框点击', nodeData);
	const checkedNodes = treeRef.value.getCheckedNodes();
	console.log('Checked Nodes:', checkedNodes);
	const idArray = checkedNodes.map((item) => item.id);
	const nameArray = checkedNodes.map((item) => item.name);
	console.log('ID Array:', idArray);
	console.log('Name Array:', nameArray);
	zuzhiids.value = idArray;
	zuzhinames.value = nameArray;
};
// 选择完组织的总设备数量
const zuzhitotal = ref('');
// 组织选择完成之后点击确认
const zuzhiqueding = async () => {
	const jsonString = JSON.stringify(zuzhiids.value);
	// 去掉 [] 符号
	const stringWithoutBrackets = jsonString.substring(1, jsonString.length - 1);
	const parmas = {
		officeIds: stringWithoutBrackets,
	};
	const response = await zuzhiqueren(parmas);
	console.log(response.data);
	tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey = response.data.cacheKey;
	zuzhitotal.value = response.data.count;
	centerDialogVisible1.value = false;
};
// 点击选择业代
const Selectoryedai = async () => {
	if (value2.value !== '') {
		const parmas = {
			departmentId: bumenid.value,
		};
		const response = await zuzhilist(parmas);
		console.log('组织列表', response.data);
		data.value = response.data;
		centerDialogVisible2.value = true;
	} else {
		ElMessage.error('请先选择划出营业部');
	}
};
// 点击选择设备
const Selectorshebei = async () => {
	if (value2.value !== '') {
		const parmas = {
			departmentId: bumenid.value,
		};
		const response = await zuzhilist(parmas);
		console.log('设备列表', response.data);
		data.value = response.data;
		centerDialogVisible3.value = true;
	} else {
		ElMessage.error('请先选择划出营业部');
	}
};
// 点击导入设备
const daorushebei = () => {
	if (value2.value !== '') {
		// const parmas = {
		// 	officeId: bumenid.value,
		// };
		// const response = await shebeilist(parmas);
		// console.log('设备列表', response.data);
		// // data.value = response.data;
		centerDialogVisible4.value = true;
	} else {
		ElMessage.error('请先选择划出营业部');
	}
};
// 选择业代-部门选择树形
interface Tree {
	label: string;
	children?: Tree[];
}
const xuanzeyedaibumen = ref({
	name: '',
	officeId: '',
});
const handleNodeClick1 = async (nodeData: any) => {
	console.log('业代部门点击', nodeData);
	xuanzeyedaibumen.value.officeId = nodeData.id;
	const response = await yedailist(xuanzeyedaibumen.value);
	console.log(response.data, '业代列表返回的参数');
	tableData1.value = response.data;
};
const data1: Tree[] = [
	{
		label: 'Level one 1',
		children: [
			{
				label: 'Level two 1-1',
				children: [
					{
						label: 'Level three 1-1-1',
					},
				],
			},
		],
	},
	{
		label: 'Level one 2',
		children: [
			{
				label: 'Level two 2-1',
				children: [
					{
						label: 'Level three 2-1-1',
					},
				],
			},
			{
				label: 'Level two 2-2',
				children: [
					{
						label: 'Level three 2-2-1',
					},
				],
			},
		],
	},
	{
		label: 'Level one 3',
		children: [
			{
				label: 'Level two 3-1',
				children: [
					{
						label: 'Level three 3-1-1',
					},
				],
			},
			{
				label: 'Level two 3-2',
				children: [
					{
						label: 'Level three 3-2-1',
					},
				],
			},
		],
	},
];
const yedainame = ref('');
const defaultProps1 = {
	children: 'children',
	label: 'label',
};
// 业代的表格
const tableData1 = ref([]);
const yixuanze = ref([]);
const yixuanzeids = ref([]);
const handleSelectionChange = (val: any) => {
	console.log('选择了哪一个业代', val);
	const newArray = val.map((item) => ({ agentName: item.agentName }));
	const idArray = val.map((item) => item.id);
	yixuanzeids.value = idArray;
	console.log('新数组id', idArray);
	console.log('新数组名字', newArray);
	newArray.forEach(function (item: any) {
		if (
			!yixuanze.value.some(function (existingItem) {
				return existingItem.agentName === item.agentName;
			})
		) {
			// 如果数组中没有相同agentName的项，则添加
			yixuanze.value.push(item);
		}
	});
	console.log(yixuanze);
};
// 选择完业代点击确认
const yedaiNum = ref('');
const yedaikey = ref('');
const yedaiqueren = async () => {
	const jsonString = JSON.stringify(yixuanzeids.value);
	// 去掉 [] 符号
	const stringWithoutBrackets = jsonString.substring(1, jsonString.length - 1);
	const parmas = {
		agentIds: stringWithoutBrackets,
	};
	const response = await yedaiqueren1(parmas);
	console.log('确认业代返回参数', response.data);
	tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey = response.data.cacheKey;
	yedaiNum.value = response.data.count;
	yedaikey.value = response.data.cacheKey;
	centerDialogVisible2.value = false;
};
const removeItem = (val: any) => {
	yixuanze.value.splice(val, 1);
};
const qingkong = () => {
	yixuanze.value = [];
};
// 业代的分页
const total1 = ref();
const yedaiyema = (val: any) => {
	console.log('业代页码数', val);
};
// 选择设备-部门选择树形
interface Tree {
	label: string;
	children?: Tree[];
}
const tiaoma = ref('');
const xuanzeshebeicanshu = ref({
	assetCode: tiaoma.value,
	officeId: '',
});

const handleNodeClick2 = async (nodeData: any) => {
	console.log('设备多选框点击', nodeData);
	xuanzeshebeicanshu.value.officeId = nodeData.id;
	const response = await shebeilist(xuanzeshebeicanshu.value);
	console.log(response, '设备列表返回的参数');
	tableData2.value = response.data;
};
// 点击搜索设备
const sousuoshebei = async () => {
	xuanzeshebeicanshu.value.assetCode = tiaoma.value;
	const response = await shebeilist(xuanzeshebeicanshu.value);
	console.log(response, '点击设备搜索');
	tableData2.value = response.data;
};

// 设备的表格
const yixuanze1 = ref([]);
const handleSelectionChange1 = (val: any) => {
	console.log('选择了哪一个设备', val);
	const newArray = val.map((item) => ({ assetCode: item.assetCode }));
	console.log('新数组', newArray);
	newArray.forEach(function (item: any) {
		if (
			!yixuanze1.value.some(function (existingItem) {
				return existingItem.assetCode === item.assetCode;
			})
		) {
			// 如果数组中没有相同agentName的项，则添加
			yixuanze1.value.push(item);
		}
	});
	console.log(yixuanze1);
};
// 选择完设备点击确认
const shebeiquerencanshu = ref('');
const shebeiqueren = async () => {
	const assetCodes = yixuanze1.value.map((item) => item.assetCode);
	// const jsonString = JSON.stringify(assetCodes);
	// 去掉 [] 符号
	// const stringWithoutBrackets = jsonString.substring(2, jsonString.length - 2);
	console.log('已选择的设备列表', assetCodes);
	// shebeiquerencanshu.value = stringWithoutBrackets;
	tijiaoshenqcanshu.value.allotmentApplyVo.targetList = assetCodes;
	tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey = '';
	centerDialogVisible3.value = false;
};
const removeItem1 = (val: any) => {
	yixuanze1.value.splice(val, 1);
};
const qingkong1 = () => {
	yixuanze1.value = [];
};
// 设备的分页
const total2 = ref();
const shebeiyema = (val: any) => {
	console.log('设备页码数', val);
};
// 下载模板
const downTemplate = async () => {
	const data = await stockUpRequisitionDownloadTemplate();
	utils.exportDocument(data, '划拨申请设备导入模板.xlsx');
};
// 上传文件
const file = ref({
	fileName: '',
	time: '',
});
const header = {
	'Access-Token': `${Local.get('token')}`,
};
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development' ? '/api/allotment/apply/upload' : import.meta.env.VITE_API_URL + '/allotment/apply/upload';
const fileList = ref([]);
const upload = ref<UploadInstance>();
const handleExceed: UploadProps['onExceed'] = (files) => {
	upload.value!.clearFiles();
	const file = files[0] as UploadRawFile;
	file.uid = genFileId();
	upload.value!.handleStart(file);
};
// 文件参数
const wenjian = ref({
	departmentId: value2.value,
});
const beforeAvatarUpload1: UploadProps['beforeUpload'] = (rawFile) => {
	// file = null;
	// file = rawFile;
	file.value.fileName = rawFile.name;
	return true;
};
const choseFile = () => {
	fileList.value = [];
};
const tableData2 = ref([]);
const tableData3 = ref([]);
const Daoru = ref({
	allCount: '',
	failedCount: '',
	successCount: '',
});
const shanchucanshu = ref({
	departmentId: '',
	index: '',
	key: '',
});
const key = ref('');
const handleSuccess = (response: any, file: any, fileList: any) => {
	console.log(response, '文件上传后返回的数据');
	tableData3.value = response.data.rows;
	Daoru.value.allCount = response.data.allCount;
	Daoru.value.failedCount = response.data.failedCount;
	Daoru.value.successCount = response.data.successCount;
	shanchucanshu.value.key = response.data.cacheKey;
	key.value = response.data.cacheKey;
	const newArray = response.data.rows.map((item) => ({ assetCode: item.assetCode }));
	console.log(newArray, '导入的设备列表');
	yixuanze1.value = newArray;
	if (!response.success) {
		ElMessage.error(response.message);
	} else {
		ElMessage.success(response.message);
	}
};
// 导入文件之后删除
const shanchu = async (val: any) => {
	shanchucanshu.value.index = val.index;
	console.log('点击了删除', shanchucanshu.value);
	const data = await shanchu1(shanchucanshu.value);
	tableData3.value = data.data.rows;
	shanchucanshu.value.key = data.data.cacheKey;
	Daoru.value.allCount = data.data.allCount;
	Daoru.value.failedCount = data.data.failedCount;
	Daoru.value.successCount = data.data.successCount;
	const newArray = data.data.rows.map((item) => item.assetCode);
	const newArray1 = data.data.rows.map((item) => ({ assetCode: item.assetCode }));
	console.log(newArray, '导入的设备列表');
	tijiaoshenqcanshu.value.allotmentApplyVo.targetList = newArray;
	yixuanze1.value = newArray1;
	key.value = data.data.cacheKey;
};
// 导入后点击确认
const daoruqueren = () => {
	tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey = key.value;
	centerDialogVisible4.value = false;
};

const brand = ref('');
const specification = ref('');

const shopCodeOrName = ref() // 	门店编号或名称
const serialNumber = ref(); // 申请单号
const assetCodeNc = ref() // NC资产号
const assetCode = ref() // 设备条码
const tableData = ref([]);
//   战区
const handleSearch1 = async () => {
	const response = await getCurrentUserRegion();
	console.log('战区', response.data);
	options1.value =response.data.map((item:any) => {
		return {
			name: item.deptName,
			id: item.id
		}
	})
	hchczhanquOptions.value =  response.data.map((item:any) => {
		return {
			label: item.deptName,
			value: item.id
		}
	})
	hrhczhanquOptions.value =  response.data.map((item:any) => {
		return {
			label: item.deptName,
			value: item.id
		}
	})
	
	
};

const changeSubdivision = async(name:any) => {
	console.log(name), name
	let id = ''
	if(name == '划出战区') {
		id = hczhanqu.value
		hcdaqu.value = ''
		hcyingyebu.value = ''
		hcdaquOptions.value = []
		hcyingyebuOptions.value = []
	} else if(name == '划出大区') {
		id = hcdaqu.value
		hcyingyebu.value = ''
		hcyingyebuOptions.value = []
	} else if(name == '划出营业部') {
		id = hcyingyebu.value
	} else if(name == '划入战区') {
		id = hrzhanqu.value
		hrdaqu.value = ''
		hryingyebu.value = ''
		hrdaquOptions.value = []
		hryingyebuOptions.value = []
	} else if(name == '划入大区') {
		id = hrdaqu.value
		hryingyebu.value = ''
		hryingyebuOptions.value = []
	} else if(name == '划入营业部') {
		id = hryingyebu.value
	}
	const params = {
		id: id
	}
	if(id) {
		const data = await configControllerGetSubdivision(params)
		if(name == '划出战区') {
			hcdaquOptions.value =  data.data.map((item:any) => {
				return {
					label: item.deptName,
					value: item.id
				}
			})
		} else if(name == '划出大区') {
			hcyingyebuOptions.value =  data.data.map((item:any) => {
				return {
					label: item.deptName,
					value: item.id
				}
			})
		} else if(name == '划入战区') {
			hrdaquOptions.value =  data.data.map((item:any) => {
				return {
					label: item.deptName,
					value: item.id
				}
			})
		} else if(name == '划入大区') {
			hryingyebuOptions.value =  data.data.map((item:any) => {
				return {
					label: item.deptName,
					value: item.id
				}
			})
		}  
	}
}
// 营业部
const handleSelectChange = async (newData: any) => {
	console.log('战区', newData);
	const parmas = {
		regionId: newData,
	};
	if (newData) {
		const response = await getAllDepartmentsByRegion(newData);
		console.log('营业部', response.data);
		options2.value = response.data.map((item:any) => {
			return {
				id: item.id,
				name: item.deptName
			}
		})
	}
};
const handleSelectChange1 = async (newData: any) => {
	console.log('战区', newData);
	const parmas = {
		regionId: newData,
	};
	if (newData) {
		const response = await getAllDepartmentsByRegion(newData);
		console.log('营业部', response.data);
		options4.value = response.data.map((item:any) => {
			return {
				id: item.id,
				name: item.deptName
			}
		})
	}
};
// 设备总数量
const Numberdevices = ref('');
// 划出部门选择
const handleSelectChange2 = async (newData: any) => {
	console.log('划出部门选择', newData);
	shanchucanshu.value.departmentId = newData;
	tijiaoshenqcanshu.value.allotmentApplyVo.fromDeptId = newData;
	wenjian.value.departmentId = newData;
	bumenid.value = newData;
	const parmas = {
		departmentId: newData,
	};
	if (newData) {
		const response = await quanbulist(parmas);
		console.log('全部数量', response.data);
		Numberdevices.value = response.data.count;
		tijiaoshenqcanshu.value.allotmentApplyVo.cacheKey = response.data.cacheKey;
	} else {
		Numberdevices.value = '';
	}
};

// 划入部门选择
const handleSelectChange3 = async (newData: any) => {
	console.log('划入部门选择', newData);
	tijiaoshenqcanshu.value.allotmentApplyVo.toDeptId = newData;
	// const parmas = {
	// 	regionId: newData,
	// };
	// if (newData) {
	// 	const response = await yingyebulist(parmas);
	// 	console.log('营业部', response.data);
	// 	options4.value = response.data;
	// }
};
// 品牌
const options6 = ref([]);
const handleSearch2 = async () => {
	const response = await pinpai();
	// console.log(response);
	options6.value = response.data.map((value: any) => ({ value, label: value }));
};
// 点击申请
const application = () => {
	centerDialogVisible.value = true;
};
// 跳转详情
const clicKorderNumber = (val: any) => {
	console.log('val', val);
	router.push({
		path: '/Transfer/TransferDetail',
		query: {
			serialNumber: val,
		},
		state: { id: JSON.stringify(val) },
	});
};
// 分页
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	shopCodeOrName: shopCodeOrName.value,
	serialNumber: serialNumber.value,
	assetCodeNc: assetCodeNc.value,
	assetCode: assetCode.value,
	fromRegionId: hczhanqu.value,
	fromPartitionId: hcdaqu.value,
	fromDeptId: hcyingyebu.value,
	toRegionId: hrzhanqu.value,
	toPartitionId: hrdaqu.value,
	toDeptId: hryingyebu.value,
	startTime: '',
	endTime: ''
});
const handleSizeChange = (val: any) => {
	listQuery.value.pageSize = val;
	handleSearch();
};
const handleCurrentChange = (val: any) => {
	listQuery.value.pageNum = val;
	handleSearch();
};
const firstPage = () => {
	listQuery.value.pageNum = 1;
	handleSearch();
};
// 查询
const chaxun = () => {
	listQuery.value.pageNum = 1;
	listQuery.value.shopCodeOrName = shopCodeOrName.value
	listQuery.value.serialNumber = serialNumber.value;
	listQuery.value.assetCodeNc = assetCodeNc.value
	listQuery.value.assetCode = assetCode.value
	
	listQuery.value.fromRegionId =  hczhanqu.value
	listQuery.value.fromPartitionId = hcdaqu.value
	listQuery.value.fromDeptId = hcyingyebu.value
	listQuery.value.toRegionId =  hrzhanqu.value
	listQuery.value.toPartitionId = hrdaqu.value
	listQuery.value.toDeptId = hryingyebu.value
	listQuery.value.startTime = cannibalizeTime.value ? cannibalizeTime.value[0] : ''
	listQuery.value.endTime = cannibalizeTime.value ? cannibalizeTime.value[1] : ''
	
	handleSearch();
	drawerShow.value = false
};
// 重置
const clickResetButton = () => {
	listQuery.value.serialNumber = '';
	listQuery.value.assetCodeNc = ''
	listQuery.value.shopCodeOrName = ''
	listQuery.value.fromRegionId =  ''
	listQuery.value.fromPartitionId = ''
	listQuery.value.fromDeptId = ''
	listQuery.value.toRegionId =  ''
	listQuery.value.toPartitionId = ''
	listQuery.value.toDeptId = ''
	listQuery.value.assetCode = ''
	assetCode.value = ''
	hczhanqu.value = ''
	hcdaqu.value = ''
	hcyingyebu.value = ''
	hrzhanqu.value = ''
	hrdaqu.value = ''
	hryingyebu.value = ''
	shopCodeOrName.value = ''
	assetCodeNc.value = ''
	serialNumber.value = '';
	listQuery.value.pageNum = 1;
	listQuery.value.startTime = ''
	listQuery.value.endTime = ''
	cannibalizeTime.value = null
	handleSearch();
	drawerShow.value = false
};
//   导出
const query = ref({
	brand: specification.value,
	manufacturer: brand.value,
	pageNum: 1,
	pageSize: 10,
	workOrderStatus: 0,
	shopCodeOrName: shopCodeOrName.value,
	assetCodeNc:assetCodeNc.value,
	assetCode:assetCode.value,
	workOrderType: manufacturer.value,
	workStatue: 0,
	serialNumber: serialNumber.value,
	fromRegionId: hczhanqu.value,
	fromPartitionId: hcdaqu.value,
	fromDeptId: hcyingyebu.value,
	toRegionId: hrzhanqu.value,
	toPartitionId: hrdaqu.value,
	toDeptId: hryingyebu.value,
	startTime: listQuery.value.startTime,
	endTime: listQuery.value.endTime,
});
const showExport = ref<boolean>(false);
const clickExport = () => {
	showExport.value = true;
	query.value.shopCodeOrName = shopCodeOrName.value
	query.value.brand = specification.value;
	query.value.manufacturer = brand.value;
	query.value.workOrderType = manufacturer.value;
	query.value.shopCodeOrName = shopCodeOrName.value
	query.value.serialNumber = serialNumber.value;
	query.value.assetCodeNc = assetCodeNc.value
	query.value.assetCode = assetCode.value
	
	query.value.fromRegionId =  hczhanqu.value
	query.value.fromPartitionId = hcdaqu.value
	query.value.fromDeptId = hcyingyebu.value
	query.value.toRegionId =  hrzhanqu.value
	query.value.toPartitionId = hrdaqu.value
	query.value.toDeptId = hryingyebu.value
	query.value.startTime = cannibalizeTime.value ? cannibalizeTime.value[0] : ''
	query.value.endTime = cannibalizeTime.value ? cannibalizeTime.value[1] : ''
};
// 获取用户战区信息
const cachedData = ref(JSON.parse(localStorage.getItem('system-management-page:userInfo')!) || 'null');
const daqupanduan = () => {
	if (cachedData.value.regionName !== null) {
		return cachedData.value.regionName;
	} else {
		return cachedData.value.deptName;
	}
};
const exportModalName = () => {
	const suffixMap = {
		0: '（采购入库）',
		2: '（退机入库）',
		// 可以添加其他值到后缀的映射
	};
	let suffix = suffixMap[manufacturer.value] || '';
	let name = '';
	// name += daqupanduan() + '划拨明细.xls';
	name += 'AMS划拨明细.xls'
	return name;
};
// 状态判断
const getStatusText = (serialNumber: any) => {
	// 根据不同的 serialNumber 返回相应的文本
	if (serialNumber === 0) {
		return '进行中'; 
	} else if (serialNumber === 1) {
		return '已完工';
	} else if (serialNumber === -1) {
		return '已驳回';
	} else {
		return '未知状态';
	}
};
//   查询划拨单列表

const handleSearch = async () => {
	loading.value = true;
	const data = await huabolist(listQuery.value);
	tableData.value = data.data.records;
	total.value = data.data.total;
	loading.value = false;
};

onMounted(() => {
	handleSearch1();
	handleSearch2();
	handleSearch();
});
</script>
<style lang="scss" scoped>
:deep .el-drawer.rtl {
	position: fixed !important;
	height: calc(100% - 135px) !important;
	top: 135px !important;
	right: 0;
}
.justify-content-space-between {
	display: flex;
	justify-content: space-between;
}
.align-items-center {
	align-items: center;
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
	.pagination-container {
		display: inline-block;
		margin-top: 20px;
	}
}

.pagination-container {
	display: inline-block;
	margin-top: 20px;
}
:deep(.daochu) {
	background-color: #c81415;
	border: 1px solid #c81415;
}
.blue-link {
	color: blue;
	text-decoration: underline;
	cursor: pointer;
}
:deep(.shenqing .el-dialog__header) {
	margin-right: 0;
	border-bottom: 1px solid #e7e7e7;
	font-weight: 600;
}
:deep(.daorushebei .el-dialog__header) {
	margin-right: 0;
	border-bottom: 1px solid #d1d1d1;
	font-weight: 600;
}
:deep(.xuanzeyedai .el-dialog__header) {
	margin-right: 0;
	border-bottom: 1px solid #d5d5d5;
	font-weight: 600;
}
:deep(.el-radio-group) {
	margin-left: 10px;
}
.xuanzeshebei {
	display: flex;
	align-items: center;
}
.all {
	overflow-wrap: break-word;
	padding-left: 75px;
}
.all p {
	color: #c0c4cc;
}
.all button {
	margin-right: 10px;
	background-color: #c81415;
	color: white;
	border: none;
	border-radius: 5px;
	padding: 4px 8px;
	cursor: pointer;
}
.zuzhi-main {
	flex-wrap: wrap;
	display: flex;
	border: 1px solid #e7e7e7;
	margin-top: 10px;
	padding: 5px 5px 0 5px;
}
.zuzhi-main > div {
	margin-bottom: 5px;
	border: 1px solid #e7e7e7;
	margin-right: 5px;
	padding: 2px 15px;
}
.zuzhi p {
	margin-top: 10px;
}
.shebei p {
	margin-top: 10px;
}
.yedai p {
	margin-top: 10px;
}
.cause {
	margin-top: 50px;
	display: flex;
}
:deep(.xuanzezuzhi .el-dialog__title) {
	border-left: 4px solid #445ed9;
	padding-left: 8px;
}
.xuanzezuzhi .dhk {
	border: 2px solid #d6d3d3;
	padding: 20px;
}
.xuanzeyedai .dhk {
	display: flex;
}
.xuanzeshebei .dhk {
	display: flex;
}
:deep(.xuanzeyedai .el-input--small) {
	width: 130px;
}
:deep(.xuanzeyedai .el-dialog__body) {
	padding: 0 !important;
}
:deep(.xuanzeyedai .el-overlay .el-overlay-dialog .el-dialog .el-dialog__body) {
	padding: 0 !important;
}
:deep(.el-table--large .cell) {
	text-align: center;
}
.weigth {
	font-weight: 700;
}
.daorushebei-1 button {
	padding: 10px 20px;
	color: white;
	background-color: #c81415;
	border: none;
	border-radius: 5px;
}
.shangchuan {
	padding: 10px 20px;
	background-color: white;
	border: 1px solid #e7e7e7;
	border-radius: 8px;
}
</style>
