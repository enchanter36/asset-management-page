<template>
	<div>
		<div class="flex align-content page-header">
			<div class="title">设备明细</div>
		</div>
		<PageMain>
			<el-row>
				<el-col :span="22">
					<el-select
						v-if="organization1Show"
						v-model="organization1"
						class="m-1 select-width"
						clearable
						placeholder="选择营销中心"
						@change="organization1Change"
					>
						<el-option v-for="item in organization1Options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select
						v-if="organization2Show"
						v-model="organization2"
						class="m-1 select-width"
						clearable
						placeholder="选择战区"
						@change="organization2Change"
					>
						<el-option v-for="item in organization2Options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select
						v-if="organization3Show"
						v-model="organization3"
						class="m-1 select-width"
						clearable
						placeholder="选择大区"
						@change="organization3Change"
					>
						<el-option v-for="item in organization3Options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select
						v-if="organization4Show"
						v-model="organization4"
						class="m-1 select-width"
						clearable
						placeholder="选择营业部"
						@change="organization4Change"
					>
						<el-option v-for="item in organization4Options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select
						v-if="organization5Show"
						v-model="organization5"
						class="m-1 select-width"
						clearable
						placeholder="选择营业所"
						@change="organization5Change"
					>
						<el-option v-for="item in organization5Options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
					<el-select v-model="purchasingYear" class="m-1 select-width" clearable placeholder="采购年份">
						<el-option v-for="item in purchasingYearOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>

					<el-input v-model="assetCode" class="input-width m-1" clearable placeholder="搜索设备条码" />
					<el-button type="primary" class="m-1" @click="clickSearch()">查询</el-button>
					<el-button type="info" class="m-1" @click="clickResetButton()">重置</el-button>
				</el-col>
				<el-col :span="2" align="right">
					<el-button type="primary" class="m-1" @click="clickExport()">导出</el-button>
				</el-col>
			</el-row>
		</PageMain>
		<PageMain class="page-centent">
			<el-table border :data="tableData" style="width: 100%" :header-cell-class-name="tableHeaderClassName2" max-height="calc(100vh - 320px)">
				<el-table-column
				show-overflow-tooltip prop="date" label="基本信息" min-width="140" align="center">
					<el-table-column
				show-overflow-tooltip prop="address" label="战区" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="大区" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="营业部" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="营业所" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="设备条码" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="品牌" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="型号" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="业代审核时间" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="投放时间" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="address" label="新机闲置天数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
				</el-table-column>

				<el-table-column
				show-overflow-tooltip prop="date" label="开机管理" min-width="140" align="center">
					<el-table-column
				show-overflow-tooltip prop="name" label="日活" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="月开机天数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="有效日活天数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="日台均开机时长" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="date" label="销量管理" min-width="140" align="center">
					<el-table-column
				show-overflow-tooltip prop="name" label="总销量" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="本品销量" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="日均销量" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="本品日均销量" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="date" label="sku管理" min-width="140" align="center">
					<el-table-column
				show-overflow-tooltip prop="name" label="sku数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="本品sku数量" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="本品sku占比" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="date" label="冰道管理" min-width="140" align="center">
					<el-table-column
				show-overflow-tooltip prop="name" label="冰道数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="本品冰道数" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="本品冰道占比%" min-width="140" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
					<el-table-column
				show-overflow-tooltip prop="name" label="本品C位冰道占比%" min-width="160" align="center">
						<template #default="scope">
							<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

							{{ scope.row.data }}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="name" label="门店名称" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.data == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.data }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="name" label="门店地址" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="name" label="店主" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="name" label="店主电话" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="name" label="所长" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="name" label="所长电话" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="name" label="业代" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devSpecification }}
					</template>
				</el-table-column>
				<el-table-column
				show-overflow-tooltip prop="name" label="业代电话" min-width="180" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.devSpecification == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.devSpecification }}
					</template>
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
		<ExportModal
			v-if="showExport"
			:name="exportModalName()"
			:query="query"
			:exportFuc="listEchoAssetListExport"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		></ExportModal>
	</div>
</template>
<script setup lang="ts">
import { listEchoAssetList, listEchoAssetListExport, listEchoPurchaseOrderYear, configControllerGetSubdivision } from '../../api/assetList';
import { dayjs, ElMessage, ElMessageBox } from 'element-plus';
import { ref, onMounted } from 'vue';
import { Session, Local } from '../../utils/storage';
const userInfo = Local.get('userInfo');
const loading = ref(false);
const editRowIndex = ref();
const editStatus = ref(false);
interface options {
	value: number | string | null;
	label: number | string | null;
}
const organization1Show = ref(false);
const organization2Show = ref(false);
const organization3Show = ref(false);
const organization4Show = ref(false);
const organization5Show = ref(false);
const organization1 = ref();
const organization2 = ref();
const organization3 = ref();
const organization4 = ref();
const organization5 = ref();
const organization1Name = ref<number | string | null>('');
const organization2Name = ref<number | string | null>('');
const organization3Name = ref<number | string | null>('');
const organization4Name = ref<number | string | null>('');
const organization5Name = ref<number | string | null>('');
const organization1Options = ref<options[]>([]);
const organization2Options = ref<options[]>([]);
const organization3Options = ref<options[]>([]);
const organization4Options = ref<options[]>([]);
const organization5Options = ref<options[]>([]);
const purchasingYear = ref('');
const purchasingYearOptions = ref<options[]>([]);
const assetCode = ref('');
let deptId = userInfo.deptId;
const deptLevel = userInfo.deptLevel;
const deptName = userInfo.deptName;
const query = ref({
	assetCode: assetCode.value,
	purchasingYear: purchasingYear.value,
	deptId: deptId,
});
const showExport = ref<boolean>(false);
const tableData = ref([]);
const total = ref();
const listQuery = ref({
	pageNum: 1,
	pageSize: 20,
	assetCode: assetCode.value,
	purchasingYear: purchasingYear.value,
	deptId: deptId,
});
const getinfo = () => {
	if (deptLevel === 1) {
		organization1Show.value = true;
		getSubdivision('营销中心');
	} else if (deptLevel === 2) {
		organization2Show.value = true;
		organization1.value = userInfo.deptId;
		getSubdivision('战区');
	} else if (deptLevel === 3) {
		organization3Show.value = true;
		organization2.value = userInfo.deptId;
		getSubdivision('大区');
	} else if (deptLevel === 4) {
		organization4Show.value = true;
		organization3.value = userInfo.deptId;
		getSubdivision('营业部');
	} else if (deptLevel === 5) {
		organization5Show.value = true;
		organization4.value = userInfo.deptId;
		getSubdivision('营业所');
	}
};
const getSubdivision = async (name: any) => {
	const params = {
		id: listQuery.value.deptId,
	};
	const data = await configControllerGetSubdivision(params);
	if (name === '营销中心') {
		organization1Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '战区') {
		organization2Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '大区') {
		organization3Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业部') {
		organization4Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	} else if (name === '营业所') {
		organization5Options.value = data.data.map((res: any, index: any) => {
			res.value = res.id;
			res.label = res.deptName;
			return res;
		});
	}
};
const organization1Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization2Show.value = true;
		getSubdivision('战区');

		organization1Name.value = organization1Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = deptId;
		organization2Show.value = false;
		organization1Name.value = '';
	}
	organization2.value = '';
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization2Name.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization3Show.value = false;
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization2Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization3Show.value = true;
		getSubdivision('大区');
		organization2Name.value = organization2Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization1.value;
		organization3Show.value = false;
		organization2Name.value = '';
	}
	organization3.value = '';
	organization4.value = '';
	organization5.value = '';
	organization3Name.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization4Show.value = false;
	organization5Show.value = false;
};
const organization3Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization4Show.value = true;
		getSubdivision('营业部');
		organization3Name.value = organization3Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization2.value;
		organization4Show.value = false;
		organization3Name.value = '';
	}
	organization4.value = '';
	organization5.value = '';
	organization4Name.value = '';
	organization5Name.value = '';
	organization5Show.value = false;
};
const organization4Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization5Show.value = true;
		getSubdivision('营业所');
		organization4Name.value = organization4Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization3.value;
		organization5Show.value = false;
		organization4Name.value = '';
	}
	organization5.value = '';
	organization5Name.value = '';
};
const organization5Change = async (e: any) => {
	if (e) {
		listQuery.value.deptId = e;
		organization5Name.value = organization5Options.value.filter((item: any) => item.value === e)[0].label;
	} else {
		listQuery.value.deptId = organization4.value;
		organization5Name.value = '';
		// organization2Show.value = false
		// organization3Show.value = false
		// organization4Show.value = false
		// organization5Show.value = false
	}
};
const getListEchoAssetList = async () => {
	loading.value = true;
	const data = await listEchoAssetList(listQuery.value);
	tableData.value = data.data.rows;
	total.value = data.data.total;
	loading.value = false;
};

const getPurchasingYear = async () => {
	const data = await listEchoPurchaseOrderYear();
	console.log('data', data.data);
	purchasingYearOptions.value = data.data.map((res: any, index: any) => {
		return {
			value: res,
			label: res,
		};
	});
};

const clickSearch = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		(listQuery.value.assetCode = assetCode.value), (listQuery.value.purchasingYear = purchasingYear.value), (query.value.assetCode = assetCode.value);
		query.value.purchasingYear = purchasingYear.value;
		getListEchoAssetList();
	}
};
const clickResetButton = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		if (deptLevel === 1) {
			organization1.value = '';
			organization2.value = '';
			organization3.value = '';
			organization4.value = '';
			organization5.value = '';
			organization1Name.value = '';
			organization2Name.value = '';
			organization3Name.value = '';
			organization4Name.value = '';
			organization5Name.value = '';
			organization1Show.value = true;
			organization2Show.value = false;
			organization3Show.value = false;
			organization4Show.value = false;
			organization5Show.value = false;
		} else if (deptLevel === 2) {
			organization1.value = userInfo.deptId;
			organization2.value = '';
			organization3.value = '';
			organization4.value = '';
			organization5.value = '';
			organization2Name.value = '';
			organization3Name.value = '';
			organization4Name.value = '';
			organization5Name.value = '';
			organization1Show.value = false;
			organization2Show.value = true;
			organization3Show.value = false;
			organization4Show.value = false;
			organization5Show.value = false;
		} else if (deptLevel === 3) {
			organization2.value = userInfo.deptId;
			organization3.value = '';
			organization4.value = '';
			organization5.value = '';
			organization3Name.value = '';
			organization4Name.value = '';
			organization5Name.value = '';
			organization1Show.value = false;
			organization2Show.value = false;
			organization3Show.value = true;
			organization4Show.value = false;
			organization5Show.value = false;
		} else if (deptLevel === 4) {
			organization3.value = userInfo.deptId;
			organization4.value = '';
			organization5.value = '';
			organization4Name.value = '';
			organization5Name.value = '';
			organization1Show.value = false;
			organization2Show.value = false;
			organization3Show.value = false;
			organization4Show.value = true;
			organization5Show.value = false;
		} else if (deptLevel === 5) {
			organization4.value = userInfo.deptId;
			organization5.value = '';
			organization5Name.value = '';
			organization1Show.value = false;
			organization2Show.value = false;
			organization3Show.value = false;
			organization4Show.value = false;
			organization5Show.value = true;
		}
		listQuery.value.deptId = userInfo.deptId;
		assetCode.value = '';
		purchasingYear.value = '';
		clickSearch();
	}
};
const tableHeaderClassName2 = ({ row, rowIndex, column }) => {
	if (['型号', '生效日期', '失效日期'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-class-name1';
	} else if (['开机管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-class-name2';
	} else if (['单台基准价', '距离倍数', '起送台数'].indexOf(column.label) > -1 && rowIndex === 1) {
		return 'table-header-class-name3';
	} else if (['销量管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-class-name4';
	} else if (['价格(台/次)', '考核时效(天)'].indexOf(column.label) > -1 && rowIndex === 1) {
		return 'table-header-class-name5';
	} else if (['sku管理'].indexOf(column.label) > -1 && rowIndex === 0) {
		return 'table-header-class-name6';
	} else if (['价格(台/次)', '考核时效(天)'].indexOf(column.label) > -1 && rowIndex === 1) {
		return 'table-header-class-name7';
	}
};
onMounted(() => {
	getinfo();
	getListEchoAssetList();
	getPurchasingYear();
});
// 自定义索引序号
const fetchIndex = (index: number) => {
	const pageNum = listQuery.value.pageNum;
	const pageSize = listQuery.value.pageSize;
	return (pageNum - 1) * pageSize + index + 1;
};
const handleSizeChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageSize = val;
		getListEchoAssetList();
	}
};
const handleCurrentChange = (val: any) => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = val;
		getListEchoAssetList();
	}
};
const firstPage = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		listQuery.value.pageNum = 1;
		getListEchoAssetList();
	}
};

const clickExport = () => {
	if (editStatus.value) {
		isEditRowSave();
	} else {
		showExport.value = true;
	}
};

const isEditRowSave = () => {
	ElMessageBox.confirm('是否放弃当前正在编辑的备货数量?', '提示', {
		confirmButtonText: '是',
		cancelButtonText: '否',
		type: 'warning',
	})
		.then(() => {
			editRowIndex.value = -1;
			editStatus.value = false;
			listQuery.value.pageNum = 1;
			getListEchoAssetList();
		})
		.catch(() => {});
};
const exportModalName = () => {
	let name = '';
	name +=
		deptName +
		organization1Name.value +
		organization2Name.value +
		organization3Name.value +
		organization4Name.value +
		organization5Name.value +
		purchasingYear.value +
		'资产列表.xls';
	return name;
};
</script>
<style lang="scss" scoped>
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
<style>
.table-header-class-name1 {
	color: #333333;
	background: #efefef !important;
}
.table-header-class-name2 {
	color: #333333;
	background: #fae0e0 !important;
}
.table-header-class-name3 {
	color: #333333;
	background: #fff7f7 !important;
}
.table-header-class-name4 {
	color: #333333;
	background: #e0faeb !important;
}
.table-header-class-name5 {
	color: #333333;
	background: #f7fff7 !important;
}
.table-header-class-name6 {
	color: #333333;
	background: #e0f8fa !important;
}
.table-header-class-name7 {
	color: #333333;
	background: #f7fffe !important;
}
.success-row {
	background: #fff7f7 !important;
}
</style>
