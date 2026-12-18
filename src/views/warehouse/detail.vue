<template>
	<div class="container">
		<div class="card">
			<div class="card-title">基本信息 <el-button v-if="getBbuttonShow()" type="primary" style="margin-left: 10px" :size="'default'" @click="clickEditButton()">编辑</el-button></div>
			<div class="top-content">
				<el-row class="row-box">
					<el-col class="col-box mb-2" :span="6"> <span class="title">战区：</span>{{ basic.regionName }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">E站编号：</span>{{ basic.warehouseCode }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">E站名称：</span>{{ basic.name }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">E站类型：</span>{{ basic.type }} </el-col>
				</el-row>
				<el-row class="row-box">
					<el-col class="col-box mb-2" :span="6"> <span class="title">E站归属：</span>{{ basic.belongTo }} </el-col>
					<el-col class="col-box mb-2" :span="12"> <span class="title">E站地址：</span>{{ basic.address }} </el-col>
					<el-col class="col-box mb-2" :span="6">
						<span class="title">省市区县：</span>{{ basic.province + '/' + basic.city + '/' + basic.county }}
					</el-col>
				</el-row>
				<el-row class="row-box">
					<el-col class="col-box mb-2" :span="6"> <span class="title">服务商名称：</span>{{ basic.wmName }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">服务商电话：</span>{{ basic.mobile }} </el-col>
					<el-col class="col-box mb-2" :span="6">
						<span class="title">经度：</span><span v-if="basic.lon">{{ parseFloat(basic.lon).toString() }}</span>
					</el-col>
					<el-col class="col-box mb-2" :span="6">
						<span class="title">纬度：</span><span v-if="basic.lat">{{ parseFloat(basic.lat).toString() }}</span>
					</el-col>
				</el-row>
				<el-row class="row-box">
					<el-col class="col-box mb-2" :span="6"> <span class="title">库位数：</span>{{ basic.warehouseNum }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">锁定库位数：</span>{{ basic.lockNum }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">已使用库位数：</span>{{ basic.useNum }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">状态：</span>{{ basic?.state == '0' ? '有效' : '无效' }} </el-col>
				</el-row>
				<el-row class="row-box">
					<el-col class="col-box mb-2" :span="6"> <span class="title">创建人：</span>{{ basic.createByName }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">创建时间：</span>{{ basic.createAt }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">更新人：</span>{{ basic.updateByName || '--' }} </el-col>
					<el-col class="col-box mb-2" :span="6"> <span class="title">更新时间：</span>{{ basic.updateAt || '--' }} </el-col>
				</el-row>
			</div>
		</div>
		<div class="card">
			<div class="top-content">
				<el-row class="row-box">
					<el-col class="col-box" :span="20">
						<el-tabs v-model="activeName" @tab-click="handleClick">
							<el-tab-pane label="营业部E站" name="1"></el-tab-pane>
							<el-tab-pane label="营业部E站覆盖城市" name="2"></el-tab-pane>
							<el-tab-pane label="仓储费用" name="3"></el-tab-pane>
							<!-- <el-tab-pane label="移机费用" name="4"></el-tab-pane> -->
							<el-tab-pane label="清洁包装费用" name="5"></el-tab-pane>
							<el-tab-pane label="计次翻新费用" name="6"></el-tab-pane>
							<el-tab-pane label="E站服务价格" name="7"></el-tab-pane>
						</el-tabs>
					</el-col>
				</el-row>
				<div>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
						:data="InfoDetailData.virtuallyVos"
						max-height="600"
						v-show="activeName == 1"
					>
						<el-table-column show-overflow-tooltip prop="deptName" label="营业部" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="name" label="营业部E站名称" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="stateStr" label="状态" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="createByName" label="创建人" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="createAt" label="创建日期" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="updateByName" label="更新人" min-width="180" align="center">
							<template #default="{ row }">
								<el-divider v-if="row.updateByName == undefined" style="width: 20%; margin-left: 40%" />
								{{ row.updateByName }}
							</template>
						</el-table-column>
						<el-table-column show-overflow-tooltip prop="updateAt" label="更新日期" min-width="180" align="center" >
							<template #default="{ row }">
								<el-divider v-if="row.updateAt == undefined" style="width: 20%; margin-left: 40%" />
								{{ row.updateAt }}
							</template>
						</el-table-column>
					</el-table>
				</div>
				<div>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
						:data="InfoDetailData.distancePos"
						max-height="600"
						v-show="activeName == 2"
					>
						<el-table-column show-overflow-tooltip prop="virtuallyCode" label="营业部E站编号" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="virtuallyName" label="营业部E站名称" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="province" label="省名称" min-width="140" align="center" />
						<el-table-column show-overflow-tooltip prop="city" label="市名称" min-width="140" align="center" />
						<el-table-column show-overflow-tooltip prop="area" label="区县名称" min-width="140" align="center" />
						<el-table-column show-overflow-tooltip prop="coefficient" label="距离系数" min-width="140" align="center" />
						<el-table-column show-overflow-tooltip prop="serviceTime" label="服务失效(天)" min-width="140" align="center" />
						<el-table-column show-overflow-tooltip prop="state" label="状态" min-width="140" align="center" />
						<el-table-column show-overflow-tooltip prop="start" label="生效日期" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="end" label="失效日期" min-width="180" align="center" />
					</el-table>
				</div>
				<div>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
						:data="InfoDetailData.storageFees"
						max-height="600"
						v-show="activeName == 3"
					>
						<el-table-column show-overflow-tooltip prop="taxIncludedPrice" label="含税价格(元)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxExcludedPrice" label="未税价格(元)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxRate" label="税率(%)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="state" label="状态" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="start" label="生效日期" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="end" label="失效日期" min-width="180" align="center" />
					</el-table>
				</div>
				<div>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
						:data="InfoDetailData.deliveryFees"
						max-height="500"
						v-show="activeName == 4"
					>
						<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="minNum" label="最低台数≥" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="maxNum" label="最高台数<" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxIncludedPrice" label="含税价格(元)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxExcludedPrice" label="未税价格(元)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxRate" label="税率(%)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="state" label="状态" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="start" label="生效日期" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="end" label="失效日期" min-width="180" align="center" />
					</el-table>
				</div>
				<div>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
						:data="InfoDetailData.cleanPackingFees"
						max-height="500"
						v-show="activeName == 5"
					>
						<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxIncludedPrice" label="含税价格(元)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxExcludedPrice" label="未税价格(元)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxRate" label="税率(%)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="state" label="状态" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="start" label="生效日期" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="end" label="失效日期" min-width="180" align="center" />
					</el-table>
				</div>
				<div>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '16px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
						:data="InfoDetailData.renovateFees"
						max-height="500"
						v-show="activeName == 6"
					>
						<el-table-column show-overflow-tooltip prop="specification" label="规格型号" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxIncludedPrice" label="含税价格(元)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxExcludedPrice" label="未税价格(元)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="taxRate" label="税率(%)" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="state" label="状态" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="start" label="生效日期" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="end" label="失效日期" min-width="180" align="center" />
					</el-table>
				</div>
				<div>
					<el-table
						border
						:cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
						:row-style="{ backgroundColor: '#F3F3E5' }"
						:header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
						:data="tableData"
						max-height="600"
						style="width: 100%"
						v-show="activeName == 7"
					>
						<el-table-column show-overflow-tooltip prop="invCode" label="E站编号" min-width="180" align="center" />
						<el-table-column show-overflow-tooltip prop="invName" label="E站名称" min-width="100" align="center" />
						<el-table-column show-overflow-tooltip prop="specification" label="型号" min-width="130" align="center" />
						<el-table-column show-overflow-tooltip prop="deliveryPrice" label="配送单台基准价" min-width="160" align="center" />
						<el-table-column show-overflow-tooltip prop="deliveryNum" label="配送台数" min-width="120" align="center" />
						<!-- <el-table-column show-overflow-tooltip prop="cleanPackingPrice" label="清洁包装价格（台/次）" min-width="240" align="center" /> -->
						<!-- <el-table-column show-overflow-tooltip prop="cleanPackingExamine" label="清洁包装考核时效（天）" min-width="240" align="center" /> -->
						<!-- <el-table-column show-overflow-tooltip prop="renovatePrice" label="外观翻新价格（台/次）" min-width="240" align="center" /> -->
						<!-- <el-table-column show-overflow-tooltip prop="renovateExamine" label="外观翻新考核时效（天）" min-width="240" align="center" /> -->
						<el-table-column show-overflow-tooltip prop="start" label="生效时间" min-width="120" align="center" />
						<el-table-column show-overflow-tooltip prop="end" label="失效时间" min-width="120" align="center" />
					</el-table>
				</div>	
			</div>
		</div>
	</div>
</template>
<script lang="ts" setup>
import { useRoute } from 'vue-router';
import {
	getPrices,
	manageInfoDetail,
} from '/@/api/WareHouse';
import { ElMessage } from 'element-plus';
import { ref } from 'vue';
import { Local } from '../../utils/storage';
const userInfo = Local.get('userInfo');
const route = useRoute();
const props = {
	checkStrictly: false,
	label: 'name',
	value: 'code',
};
const tableData = ref<any>([])
const router = useRouter();
const basic = ref<any>({
	warehouseCode: '',
	province: '',
	address: '',
	city: '',
	county: '',
	createAt: '',
	lat: '',
	lon: '',
	mobile: '',
	name: '',
	state: '',
	type: '',
	useNum: '',
	warehouseNum: '',
	wmName: '',
	id: '',
});
const InfoDetailData = ref<any>({})
const activeName = ref<any>('1');
const handleClick = (e: any) => {
	console.log(e);
};
// 获取E站信息详情
const getManageInfoDetail = () => {
	const params = {
		warehouseId: route.query.id
	}
	manageInfoDetail(params).then(res => {
		InfoDetailData.value = res.data
		basic.value = res.data.warehouseVo
	})
}
const getBbuttonShow = () => {
	if(([13].some((item) => userInfo.roleIds.includes(item)) ? true : false) && basic.value.type == 'E站B' ) {
		return true
	} else if(([34].some((item) => userInfo.roleIds.includes(item)) ? true : false) && basic.value.type == 'E站A') {
		return true
	} else if(([1].some((item) => userInfo.roleIds.includes(item)) ? true : false) ) {
		return true
	} else {
		return false
	}

}
//
const clickEditButton = () => {
	router.push({
		path: '/EStation/warehouse/edit',
		query: { id: route.query.id },
	});
}
onMounted(() => {
	
	getManageInfoDetail()
	getPrices(route.query.warehouseCode).then((res) => {
		if (res.data) {
			tableData.value = res.data;
		}
	});
});
</script>
<style lang="scss" scoped>
.container {
	padding: 15px;
	.spance-box {
		width: 100%;
		.row-box {
			margin: 5px 0;
			.col-box {
				display: flex;
				align-items: center;
				align-content: center;
				.title-top {
					font-size: 24px;
				}
				.title {
					color: #9b9b9b;
				}
			}
		}
	}
}
.card {
	border: 1px solid white;
	background-color: #f3f3e5;
	border-radius: 10px;
	padding: 15px;
	box-sizing: border-box;
	margin-bottom: 20px;
	&-title {
		font-size: 18px;
		font-weight: bold;
		padding-bottom: 15px;
		border-bottom: 1px solid #e3e3e3;
	}
	&-desc {
		font-size: 16px;
		margin-left: 15px;
	}
	.top-content {
		margin-top: 10px;
	}
}
</style>
