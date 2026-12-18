<template>
	<div class="box">
		<!-- 搜索功能 -->
		<div class="sousuo">
			<div class="sousuo-left">
				<el-select v-model="value1" clearable placeholder="单据类型">
					<el-option v-for="item in options1" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
				<el-select v-model="value2" clearable placeholder="结算状态">
					<el-option v-for="item in options2" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
				<el-select v-model="value3" clearable placeholder="厂商">
					<el-option v-for="item in options3" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
				<el-select v-model="value4" clearable placeholder="品牌">
					<el-option v-for="item in options4" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
				<el-select v-model="value5" clearable placeholder="设备规格">
					<el-option v-for="item in options5" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
			</div>
			<div class="input">
				<el-input v-model="input" :prefix-icon="Search" placeholder="请输入采购订单号或采购申请单号" clearable />
			</div>
			<div class="anniu">
				<el-button type="primary" class="m-1">查询</el-button>
				<el-button type="info" class="m-1">重置</el-button>
			</div>
			<div class="anniu1">
				<el-button type="info" class="m-1">导出</el-button>
			</div>
		</div>
		<!-- 表单 -->
		<div class="biaodan">
			<div>
				<el-table :data="tableData" style="width: 100%" border>
					<el-table-column
				show-overflow-tooltip v-for="column in tableColumns" :key="column.prop" :prop="column.prop" :label="column.label" :width="column.width" />
				</el-table>
			</div>
			<div class="fenye">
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
			</div>
		</div>
		<!-- 采购申请对话框 -->
		<div>
			<el-dialog v-model="centerDialogVisible" title="采购申请导入" width="50%" align-center>
				<div class="dhk">
					<div class="xiazai">
						<span>1、下载导入模板</span>
						<span>下载导入模板</span>
						<p>请按照导入模板的格式导入数据，模板的表头名称不可更改，列表头行不能删除。</p>
					</div>
					<div class="nianfen">
						<span>2、选择年份：</span>
						<el-select v-model="value8" clearable placeholder="请选择年份">
							<el-option v-for="item in options8" :key="item.value" :label="item.label" :value="item.value" />
						</el-select>
					</div>
					<div class="daoru">
						<span>3、上传导入文件（大小不超过5M）：</span>
						<el-upload
							ref="uploadRef"
							class="upload-demo"
							action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
							:auto-upload="false"
							:before-upload="beforeAvatarUpload"
						>
							<template #trigger>
								<span>浏览文件</span>
							</template>
							<!-- <el-button class="ml-3" type="success" @click="submitUpload">
                  upload to server
                </el-button> -->
						</el-upload>
						<p>请在此确认需要导入的数据（确认后只保存校验通过的数据）</p>
					</div>
				</div>
				<template #footer>
					<span class="dialog-footer">
						<el-button @click="centerDialogVisible = false">取消</el-button>
						<el-button type="primary" @click="centerDialogVisible = false"> 确认 </el-button>
					</span>
				</template>
			</el-dialog>
		</div>
	</div>
</template>
<script lang="ts" setup>
import { ref, getCurrentInstance } from 'vue';
import { ElMessage } from 'element-plus';
import { Plus,Search } from '@element-plus/icons-vue';
const uploadRef = ref(null);
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
	if (rawFile.type !== 'xlsx') {
		ElMessage.error('请上传正确文件');
		console.log('文件不对');
		return false;
	} else if (rawFile.size / 1024 / 1024 > 5) {
		ElMessage.error('文件大小不能超过5MB！');
		return false;
	}
	return true;
};

const input = ref('');
const value1 = ref('');
const options1 = [
	{
		value: '1',
		label: '正式订单',
	},
	{
		value: '2',
		label: '预约订单',
	},
];
const value2 = ref('');
const options2 = [
	{
		value: '1',
		label: '自采',
	},
	{
		value: '2',
		label: '转卖(经销商订单)',
	},
];
const value3 = ref('');
const options3 = [
	{
		value: '1',
		label: '现货',
	},
	{
		value: '2',
		label: '量产',
	},
];
const value4 = ref('');
const options4 = [
	{
		value: '1',
		label: '全款',
	},
	{
		value: '2',
		label: '融资租赁',
	},
];
const value5 = ref('');
const options5 = [
	{
		value: '1',
		label: '海信',
	},
	{
		value: '2',
		label: '松洋',
	},
	{
		value: '3',
		label: '美的',
	},
];
const value6 = ref('');
const options6 = [
	{
		value: '1',
		label: '凉白开',
	},
	{
		value: '2',
		label: '茶萃',
	},
	{
		value: '3',
		label: '今矿',
	},
];
const value7 = ref('');
const options7 = [
	{
		value: '1',
		label: '1000型',
	},
	{
		value: '2',
		label: '800型',
	},
];
const value8 = ref('');
const options8 = [
	{
		value: '2023',
		label: '2023',
	},
	{
		value: '2024',
		label: '2024',
	},
	{
		value: '2025',
		label: '2025',
	},
	{
		value: '2026',
		label: '2026',
	},
	{
		value: '2027',
		label: '2027',
	},
];
const tableColumns = [
	{ prop: 'date', label: '采购订单号', width: '100' },
	{ prop: 'name', label: '单据状态', width: '70' },
	{ prop: 'name', label: '结算状态', width: '70' },
	{ prop: 'name', label: '战区', width: '70' },
	{ prop: 'name', label: '营业部', width: '70' },
	{ prop: 'name', label: '设备条码', width: '70' },
	{ prop: 'name', label: '厂商', width: '70' },
	{ prop: 'name', label: '品牌', width: '70' },
	{ prop: 'name', label: '设备规格', width: '70' },
	{ prop: 'name', label: '采购申请单号', width: '100' },
	{ prop: 'name', label: '订单日期', width: '130' },
	{ prop: 'name', label: '采购申请单据类型', width: '130' },
	{ prop: 'name', label: '采购年份', width: '70' },
	{ prop: 'name', label: '最晚到货日期', width: '120' },
	{ prop: 'name', label: '实际到货日期', width: '120' },
	{ prop: 'name', label: '实际逾期天数', width: '120' },
	{ prop: 'name', label: '延期天数', width: '70' },
	{ prop: 'name', label: '是否免罚', width: '70' },
	{ prop: 'name', label: '免罚原因', width: '70' },
	{ prop: 'name', label: '应扣罚金额', width: '100' },
	{ prop: 'name', label: '仓库', width: '70' },
	{ prop: 'name', label: '仓库地址', width: '70' },
	{ prop: 'name', label: '收货人', width: '70' },
	{ prop: 'name', label: '收获电话', width: '70' },
	{ prop: 'name', label: '入库单号', width: '70' },
	{ prop: 'name', label: '验收日期', width: '70' },
	{ prop: 'name', label: '转固日期', width: '70' },
	{ prop: 'name', label: '资产号', width: '70' },
];
const tableData = [
	{
		date: '2016-05-03',
		name: 'Tom',
		address: 'No. 189, Grove St, Los Angeles',
	},
	{
		date: '2016-05-02',
		name: 'Tom',
		address: 'No. 189, Grove St, Los Angeles',
	},
	{
		date: '2016-05-04',
		name: 'Tom',
		address: 'No. 189, Grove St, Los Angeles',
	},
	{
		date: '2016-05-01',
		name: 'Tom',
		address: 'No. 189, Grove St, Los Angeles',
	},
];
const currentPage4 = ref(1);
const pageSize4 = ref(10);
const small = ref(false);
const background = ref(true);
const disabled = ref(false);
const total = ref(100);

// 分页
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: number) => {
	console.log(`${val} items per page`);
};
const handleCurrentChange = (val: number) => {
	console.log(`current page: ${val}`);
};
// 采购申请导入对话框
const centerDialogVisible = ref(false);
// 上传文件
// import type { UploadInstance } from "element-plus";
// const uploadRef = ref<UploadInstance>();
// const submitUpload = () => {
//   uploadRef.value!.submit();
// };
</script>

<style lang="scss" scoped>
* {
	padding: 0;
	margin: 0;
}

.box {
	background-color: #f0f1f5;
}

.cgsq {
	padding: 20px;
	display: flex;
}

.cgsq h3 {
	padding: 10px;
}

.span {
	padding: 10px;
}

.span > span:nth-child(1) {
	margin-right: 10px;
	background-color: #cc1115;
	color: white;
	font-size: 12px;
	padding: 3px 10px;
	border-radius: 5px;
	cursor: pointer;
}

.span > span:nth-child(2) {
	font-size: 12px;
	padding: 3px 8px;
	cursor: pointer;
}

.sousuo-left {
	width: 42%;
}

:deep(.sousuo-left .el-input__inner) {
	text-align: center;
}

:deep(.select-trigger) {
	width: 120px;
	margin-left: 10px;
}

.sousuo {
	margin-top: 20px;
	width: 100%;
	display: flex;
	padding: 10px;
	background-color: white;
	border-radius: 8px;
	position: relative;
}

.input {
	/* Add your styles for .input here */
}

:deep(.input .el-input__wrapper) {
	width: 300px;
}

:deep(.el-button) {
	width: 70px;
}

.anniu {
	margin-left: 10px;
}

.anniu1 {
	position: absolute;
	right: 10px;
}

:deep(.biaodan .cell) {
	text-align: center;
	padding: 0 7px;
}

.biaodan {
	margin-top: 20px;
	border-radius: 8px;
	background-color: white;
}

.fenye {
	display: flex;
	justify-items: center;
	align-items: center;
	flex-direction: column;
	padding: 30px 0;
}

:deep(.el-pagination button) {
	box-shadow: 0 0 0 1px #dcdfe6;
	margin-right: 1px;
}

:deep(.el-pager li) {
	box-shadow: 0 0 0 1px #dcdfe6;
	margin: 0 5px;
}

:deep(.el-pagination.is-background .el-pager li.is-active) {
	background-color: #19898e;
}

:deep(.el-pagination.is-background .el-pager li) {
	background-color: white;
}

:deep(.el-dialog__footer) {
	text-align: center;
}

:deep(.el-dialog__header) {
	border-bottom: 1px solid #f2f2f2;
}

:deep(.el-dialog__footer .el-button:nth-child(2)) {
	background-color: #c81415;
	border-color: #c81415;
}

.xiazai span {
	padding: 5px 10px;
}

.xiazai span:nth-child(2) {
	color: white;
	background-color: #bb1b1b;
	border-radius: 5px;
	cursor: pointer;
}

.xiazai p {
	margin-top: 4px;
	padding: 7px 10px;
	color: #a7a7a7;
}

.nianfen {
	margin-top: 20px;
}

.nianfen span {
	padding: 5px 10px;
}

.daoru {
	margin-top: 60px;
}

.daoru span {
	padding: 5px 10px;
}

.daoru span:nth-child(2) {
	color: white;
	background-color: #bb1b1b;
	border-radius: 5px;
	cursor: pointer;
}

:deep(.upload-demo) {
	display: inline;
}

:deep(.upload-demo span) {
	color: white;
	background-color: #bb1b1b;
	border-radius: 5px;
	cursor: pointer;
}

.daoru p {
	margin-top: 4px;
	padding: 7px 10px;
	color: #a7a7a7;
}
</style>
