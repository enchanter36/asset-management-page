<template>
	<div class="container">
		<el-space direction="vertical" class="spance-box">
			<el-card class="box-card">
				<template #header>
					<el-row class="row-box">
						<el-col class="col-box" :span="24">
							<span class="title-top">基本信息</span> <span class="yyz m-1">已验收</span> <span class="djs m-1">待结算</span>
							<span class="yyq m-1">已逾期</span>
						</el-col>
					</el-row>
				</template>
				<el-row class="row-box">
					<el-col class="col-box" :span="6"><span class="title">采购订单号：</span>DIEA242K4</el-col>
					<el-col class="col-box" :span="6"><span class="title">战区：</span>北方战区</el-col>
					<el-col class="col-box" :span="6"><span class="title">采购年份：</span>DIEA242K4</el-col>
					<el-col class="col-box" :span="6"><span class="title">最晚到货日期：</span>DIEA242K4</el-col>
				</el-row>
				<el-row class="row-box">
					<el-col class="col-box" :span="6"><span class="title">订单日期：</span>2023.11.23</el-col>
					<el-col class="col-box" :span="6"><span class="title">营业部：</span>京东营业部</el-col>
					<el-col class="col-box" :span="6"><span class="title">逾期天数：</span>3天</el-col>
					<el-col class="col-box" :span="6"><span class="title">实际到货日期：</span>2023.09.12 12:12:12</el-col>
				</el-row>
			</el-card>
			<el-card class="box-card">
				<template #header>
					<el-row class="row-box">
						<el-col class="col-box">
							<span class="title-top">设备信息</span>
						</el-col>
					</el-row>
				</template>
				<el-row class="row-box">
					<el-col class="col-box" :span="6"><span class="title">厂商：</span>青岛海信商用冷链股份公司</el-col>
					<el-col class="col-box" :span="6"><span class="title">品牌：</span>凉白开</el-col>
					<el-col class="col-box" :span="6"><span class="title">资产号：</span>0999525652</el-col>
					<el-col class="col-box" :span="6"><span class="title"></span></el-col>
				</el-row>
				<el-row class="row-box">
					<el-col class="col-box" :span="6"><span class="title">设备规格：</span>1000型</el-col>
					<el-col class="col-box" :span="6"><span class="title">设备条码：</span>01923239842</el-col>
				</el-row>
			</el-card>
			<el-card class="box-card">
				<template #header>
					<el-row class="row-box">
						<el-col class="col-box" :span="24">
							<span class="title-top">收货信息</span>
						</el-col>
					</el-row>
				</template>
				<el-row class="row-box">
					<el-col class="col-box" :span="6"><span class="title">收货人：</span>张三</el-col>
					<el-col class="col-box" :span="6"><span class="title">收货人电话：</span>17890987653</el-col>
					<el-col class="col-box" :span="6"><span class="title">仓库名称：</span>北京赛维E站</el-col>
					<el-col class="col-box" :span="6"><span class="title">仓库地址：</span>北京朝阳区119号</el-col>
				</el-row>
			</el-card>
			<el-card class="box-card">
				<template #header>
					<el-row class="row-box">
						<el-col class="col-box" :span="24">
							<span class="title-top">验收信息</span>
						</el-col>
					</el-row>
				</template>
				<el-row class="row-box">
					<el-col class="col-box" :span="6"><span class="title">入库单号：</span>EPIER984EJR</el-col>
					<el-col class="col-box" :span="6"><span class="title">入库日期：</span>2023.09.12 12:12:12</el-col>
					<el-col class="col-box" :span="6"><span class="title">验收经办人：</span>张三</el-col>
					<el-col class="col-box" :span="6"><span class="title">验收日期：</span>2023.09.12 12:12:12</el-col>
				</el-row>
			</el-card>
			<el-card class="box-card-footer">
				<el-tabs v-model="activeName" type="card" class="demo-tabs" @tab-click="handleClick">
					<el-tab-pane label="入库单" name="first" class="tab-pane-box">
						<table class="table-box" cellspacing="0" cellpadding="0">
							<tr>
								<td>单号</td>
								<td>EPOER984RJR</td>
								<td>工单状态</td>
								<td>入库成功</td>
								<td>工单类型</td>
								<td>入库单</td>
							</tr>
							<tr>
								<td>设备条码</td>
								<td>012534563345</td>
								<td>战区</td>
								<td>北方战区</td>
								<td>营业部</td>
								<td>京东营业部</td>
							</tr>
							<tr>
								<td>厂商</td>
								<td>青岛海信商用冷链股份公司</td>
								<td>品牌</td>
								<td>凉白开</td>
								<td>设备规格</td>
								<td>800型</td>
							</tr>
							<tr>
								<td>结算状态</td>
								<td>待结算</td>
								<td>仓库名称</td>
								<td>北京赛维E站</td>
								<td>仓库地址</td>
								<td>北京朝阳区119号</td>
							</tr>
						</table>
					</el-tab-pane>
					<el-tab-pane label="验收单" name="second" class="tab-pane-box">
						<table class="table-box" cellspacing="0" cellpadding="0">
							<tr>
								<td>单号</td>
								<td>EPOER984RJR</td>
								<td>工单状态</td>
								<td>入库成功</td>
								<td>工单类型</td>
								<td>入库单</td>
							</tr>
							<tr>
								<td>设备条码</td>
								<td>012534563345</td>
								<td>战区</td>
								<td>北方战区</td>
								<td>营业部</td>
								<td>京东营业部</td>
							</tr>
							<tr>
								<td>厂商</td>
								<td>青岛海信商用冷链股份公司</td>
								<td>品牌</td>
								<td>凉白开</td>
								<td>设备规格</td>
								<td>800型</td>
							</tr>
							<tr>
								<td>结算状态</td>
								<td>待结算</td>
								<td>仓库名称</td>
								<td>北京赛维E站</td>
								<td>仓库地址</td>
								<td>北京朝阳区119号</td>
							</tr>
						</table>
					</el-tab-pane>
					<el-tab-pane label="发货单" name="third" class="tab-pane-box">
						<table class="table-box" cellspacing="0" cellpadding="0">
							<tr>
								<td>单号</td>
								<td>EPOER984RJR</td>
								<td>工单状态</td>
								<td>入库成功</td>
								<td>工单类型</td>
								<td>入库单</td>
							</tr>
							<tr>
								<td>设备条码</td>
								<td>012534563345</td>
								<td>战区</td>
								<td>北方战区</td>
								<td>营业部</td>
								<td>京东营业部</td>
							</tr>
							<tr>
								<td>厂商</td>
								<td>青岛海信商用冷链股份公司</td>
								<td>品牌</td>
								<td>凉白开</td>
								<td>设备规格</td>
								<td>800型</td>
							</tr>
							<tr>
								<td>结算状态</td>
								<td>待结算</td>
								<td>仓库名称</td>
								<td>北京赛维E站</td>
								<td>仓库地址</td>
								<td>北京朝阳区119号</td>
							</tr>
						</table>
					</el-tab-pane>
				</el-tabs>
			</el-card>
		</el-space>
	</div>
</template>
<script lang="ts" setup>
import { useRoute } from 'vue-router';

const route = useRoute();
const data = ref();
const activeName = ref('first');

const tableData = [
	{
		date: '安师大',
		name: 'Tom',
		address: '阿萨德撒大',
	},
	{
		date: '安师大',
		name: 'Tom',
		address: '阿萨德撒大',
	},
	{
		date: '安师大',
		name: 'Tom',
		address: '阿萨德撒大',
	},
	{
		date: '安师大',
		name: 'Tom',
		address: '阿萨德撒大',
	},
];

const handleClick = () => {};
onMounted(() => {
	// data.value = route.params
	console.log('history.state', JSON.parse(history.state.id));
});
</script>
<style lang="scss" scoped>
:deep(.el-space__item) {
	width: 100% !important;
}
:deep(.el-card.is-always-shadow) {
	box-shadow: none !important;
}
:deep(.el-card) {
	border: 0 !important;
}
:deep(.el-tabs--card > .el-tabs__header) {
	border: none !important;
}
:deep(.el-tabs--card > .el-tabs__header .el-tabs__nav) {
	background: #ebebeb !important;

	border: none !important;
}
:deep(.el-tabs--card > .el-tabs__header .el-tabs__item) {
	border-bottom: none !important;
}
:deep(.el-tabs__item.is-active) {
	color: #ffffff !important;
	background: var(--el-color-primary) !important;
}
:deep(.box-card-footer .el-card__body) {
	padding-left: 0 !important;
	padding-top: 0 !important;
}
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
				.yyz {
					display: inline-block;
					width: 48px;
					height: 22px;
					line-height: 22px;
					font-size: 12px;
					border-radius: 4px;
					color: #ffffff;
					text-align: center;
					background: #2db210;
				}
				.djs {
					display: inline-block;
					width: 48px;
					height: 22px;
					line-height: 22px;
					font-size: 12px;
					border-radius: 4px;
					color: #ffffff;
					text-align: center;
					background: #f7b500;
				}
				.yyq {
					display: inline-block;
					width: 48px;
					height: 22px;
					line-height: 22px;
					font-size: 12px;
					border-radius: 4px;
					color: #ffffff;
					text-align: center;
					background: #f7b500;
					background: #ba1b1b;
				}
				.title {
					color: #9b9b9b;
				}
			}
		}
	}
}
.tab-pane-box {
	display: flex;
	justify-content: center;
}
.table-box {
	border: 0.5px solid #cecece;
	tr td {
		text-align: center;
		height: 57px;
	}

	tr td:nth-child(odd) {
		background: #fff7f0;
		width: 140px;
		border: 0.5px solid #cecece;
	}
	tr td:nth-child(even) {
		width: 300px;
		border: 0.5px solid #cecece;
	}
}
.box-card-footer {
}
</style>
