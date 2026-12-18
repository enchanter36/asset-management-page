<template>
	<div class="container">
		<el-space direction="vertical" class="spance-box">
			<el-card class="box-card">
				<el-row class="row-box !mb-5">
					<el-col class="col-box flex justify-between items-center" :span="24">
						<span class="title-top">结算信息</span>
						<el-button class="m-1" type="primary" @click="exportPdf">导出PDF</el-button>
					</el-col>
				</el-row>
				<el-row class="row-box !mb-5">
					<el-col class="col-box" :span="6"><span class="title">单据单号：</span>{{ detail.orderNo }}</el-col>
					<el-col class="col-box" :span="6"><span class="title">战区：</span>{{ detail.regionName }}</el-col>
					<el-col class="col-box" :span="6"><span class="title">结算周期:</span>{{ detail.settleBeginDate }} ~ {{ detail.settleEndDate }}</el-col>
					<el-col class="col-box" :span="6">
						<span class="title">申请人:</span>
						<span class="value">{{ detail.createUserName }}</span>
					</el-col>
				</el-row>
				<el-row class="row-box !mb-5">
					<el-col class="col-box" :span="6"><span class="title">单据状态:</span>{{ orderStatus(detail.status) }}</el-col>
					<el-col class="col-box" :span="6"><span class="title">结算中心:</span>{{ detail.costCenter }}</el-col>
					<el-col class="col-box" :span="6"><span class="title">付款对象:</span>{{ detail.payer }}</el-col>
					<el-col class="col-box" :span="6"><span class="title">应结算金额:</span>{{ detail.shouldPayFee }}</el-col>
				</el-row>
				<el-row class="row-box">
					<el-col class="col-box" :span="6"><span class="title">实际结算金额:</span>{{ detail.realPayFee }}</el-col>
					<el-col class="col-box" :span="6"><span class="title">NC付款时间:</span>{{ detail.ncPayTime }}</el-col>
					<el-col class="col-box" :span="12">
						<span class="title mr-4">说明:</span>
						<el-input
							resize="none"
							:autosize="{ minRows: 2, maxRows: 2 }"
							class="!w-4/5"
							:maxlength="100"
							show-word-limit
							v-model="form.remark"
							type="textarea"
							placeholder="请输入说明"
						/>
						<el-button class="ml-2" type="primary" @click="submitRemark">提交</el-button>
					</el-col>
				</el-row>
			</el-card>
			<el-card class="box-card">
				<template #header>
					<el-row class="row-box">
						<el-col class="col-box" :span="24">
							<span class="title-top">调整项</span>
						</el-col>
					</el-row>
				</template>
				<div class="flex">
					<el-form :disabled="detail.operationFlag !== 1" :inline="true" :model="form" ref="ruleFormRef">
						<el-form-item label="调整项目" prop="adjustItem">
							<el-input v-model="form.adjustItem" placeholder="调整项目" />
						</el-form-item>
						<el-form-item label="调整金额(元)" prop="adjustAmount">
							<el-input-number v-model="form.adjustAmount" :min="0" :max="9999999" placeholder="调整金额(元)" />
						</el-form-item>
					</el-form>
					<el-button v-if="detail.operationFlag === 1" @click="submitForm(ruleFormRef)" type="primary"> 提交 </el-button>
				</div>
			</el-card>
			<el-card class="box-card-footer">
				<el-tabs v-model="activeName" type="card" class="demo-tabs">
					<el-tab-pane label="明细" name="first">
						<el-table border max-height="300" :data="detail.detailVos" style="width: 100%">
							<el-table-column
								show-overflow-tooltip
								v-for="item of column"
								:key="item.prop"
								:prop="item.prop"
								:label="item.label"
								align="center"
								:min-width="item.minWidth"
							>
								<template #default="scope">
									<slot v-if="item.slot" :name="scope.column.property" :row="scope.row">
										<div v-if="item.prop === 'orderType'" class="flex items-center justify-center cursor-pointer">
											<span
												class="mr-2 text-blue-600"
												@click="
													router.push({
														path:
															scope.row[scope.column.property] === 0
																? '/Tickets/Installedmachinelist'
																: scope.row[scope.column.property] === 1
																? '/Tickets/Allot'
																: scope.row[scope.column.property] === 2
																? '/Tickets/Returnorder'
																: '/equipment_procurement/purchase',
														query: {
															settlementNo: detail.orderNo,
														},
													})
												"
											>
												{{ scope.row[scope.column.property] === 0 ? '装机' : scope.row[scope.column.property] === 1 ? '调拨单' : '退机单' }}
											</span>
										</div>
										<el-button v-else-if="item.prop === 'action'" class="m-1" type="primary" size="small" @click="clickExport(scope.row.orderType)">
											下载明细
										</el-button>
									</slot>
									<span v-else>{{ scope.row[scope.column.property] }}</span>
								</template>
							</el-table-column>
						</el-table>
					</el-tab-pane>
					<el-tab-pane label="发票" name="second">
						<div v-if="detail.invoiceUrl">
							<el-form label-width="auto">
								<el-form-item label="发票附件：">
									<a id="photoUrl" :href="detail.invoiceUrl">发票附件</a>
									<el-button @click="downloadImage" class="ml-2" color="#409EFF" plain size="small">下载</el-button>
								</el-form-item>
								<el-form-item label="附件预览：">
									<img :src="detail.invoiceUrl" alt="" v-if="!detail.invoiceUrl.includes('.pdf')" class="w-400px" />
									<div class="w-full relative" v-else>
										<canvas class="mr-5" v-for="i in pdfParams.pdfPageTotal" :key="i" :id="'pdf-render' + i"></canvas>
									</div>
								</el-form-item>
							</el-form>
						</div>
						<div class="w-full p-5" v-if="detail.uploadInvoiceBtn === 1">
							<el-form label-width="auto">
								<el-form-item label="发票格式：">
									<el-radio-group v-model="type">
										<el-radio :value="0">PDF</el-radio>
										<el-radio :value="1">图片</el-radio>
									</el-radio-group>
								</el-form-item>
								<el-form-item label="上传发票：">
									<el-upload
										ref="uploadRef"
										:before-remove="() => false"
										class="avatar-uploader"
										:action="apiUrl"
										:headers="header"
										:limit="1"
										:data="{ id: detail.id, type }"
										v-model:file-list="receiptFileList"
										:accept="type === 0 ? '.pdf' : '.jpg,.jpeg,.png,.gif'"
										:multiple="false"
										:on-exceed="
											(event: UploadRawFile[]) => {
												handleExceed(uploadRef, event);
											}
										"
										:on-error="handleError"
										:on-preview="handlePreviewReceipt"
										:on-success="handleSuccess"
										:before-upload="beforeUpload"
									>
										<el-icon class="avatar-uploader-icon"><Plus /></el-icon>
										<template #tip>
											<div class="text-red-600">请确认上传的发票是否准确，提交之后不允许更改</div>
										</template>
									</el-upload>
								</el-form-item>
								<el-form-item label="    ">
									<el-button @click="showTips = true" type="primary"> 提交 </el-button>
								</el-form-item>
							</el-form>
						</div>
					</el-tab-pane>
					<el-tab-pane label="审批" name="third">
						<div v-if="detail.invoiceUrl">
							<el-form label-width="auto">
								<el-form-item label="审批附件：">
									<a id="photoUrl" :href="detail.invoiceUrl">审批附件</a>
									<el-button @click="downloadImage" class="ml-2" color="#409EFF" plain size="small">下载</el-button>
								</el-form-item>
								<el-form-item label="审批附件：预览：">
									<img :src="detail.invoiceUrl" alt="" v-if="!detail.invoiceUrl.includes('.pdf')" class="w-400px" />
									<div class="w-full relative" v-else>
										<canvas class="mr-5" v-for="i in pdfParams.pdfPageTotal" :key="i" :id="'pdf-render' + i"></canvas>
									</div>
								</el-form-item>
							</el-form>
						</div>
						<div class="w-full p-5 text-center" v-if="detail.uploadApproveBtn === 1">
							<el-form label-width="auto">
								<el-form-item label="审批附件格式：">
									<el-radio-group v-model="type">
										<el-radio :value="0">PDF</el-radio>
										<el-radio :value="1">图片</el-radio>
									</el-radio-group>
								</el-form-item>
								<el-form-item label="上传审批附件：">
									<el-upload
										ref="uploadApproveRef"
										:before-remove="() => false"
										class="avatar-uploader"
										:action="approvalApiUrl"
										:headers="header"
										:limit="1"
										:data="{ id: detail.id, type }"
										v-model:file-list="approveFileList"
										:multiple="false"
										:accept="type === 0 ? '.pdf' : '.jpg,.jpeg,.png,.gif'"
										:on-exceed="
											(event: UploadRawFile[]) => {
												handleExceed(uploadApproveRef, event);
											}
										"
										:on-error="handleError"
										:on-preview="handlePreviewReceipt"
										:on-success="handleSuccess"
										:before-upload="beforeUpload"
									>
										<el-icon class="avatar-uploader-icon"><Plus /></el-icon>
										<template #tip>
											<div class="text-red-600">请确认上传的审批附件是否准确，提交之后不允许更改</div>
										</template>
									</el-upload>
								</el-form-item>
								<el-form-item label="    ">
									<el-button @click="showTips = true" type="primary"> 提交 </el-button>
								</el-form-item>
							</el-form>
						</div>
					</el-tab-pane>
				</el-tabs>
			</el-card>
		</el-space>
		<ExportModal
			v-if="showExport"
			:name="exportName"
			:query="{ settlementNo: detail.orderNo }"
			:exportFuc="
				selectedType === 0
					? InstalledmachinelistExport
					: selectedType === 1
					? allocationRequestsListExport
					: selectedType === 2
					? ReturnorderExport
					: orderExport
			"
			:modelValue="showExport"
			@deleteVisible="showExport = false"
		>
		</ExportModal>
		<el-dialog v-model="showTips" title="提示" width="500">
			<span>
				注：请确认上传的{{ detail.uploadApproveBtn === 1 ? '审批附件' : ''
				}}{{ detail.uploadInvoiceBtn === 1 ? '发票' : '' }}是否准确，提交之后不允许更改
			</span>
			<template #footer>
				<div>
					<el-button @click="showTips = false">取消</el-button>
					<el-button type="primary" @click="submitAttachment"> 确认 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>
<script lang="ts" setup>
import { Plus } from '@element-plus/icons-vue';
import type { FormInstance, FormRules } from 'element-plus';
import { useFeeStore } from '/@/stores/fee';
import { storeToRefs } from 'pinia';
import { downloadFeePdfApi, updateFeeFormApi, confirmApprovalApi, confirmInvoiceApi } from '/@/api/fee';
import { Local } from '/@/utils/storage';
import { UploadProps, ElMessage, UploadRawFile, genFileId } from 'element-plus';
import { orderExport } from '/@/api/equipment_procurement';
import { InstalledmachinelistExport, ReturnorderExport } from '/@/api/cgsq';
import { allocationRequestsListExport } from '/@/api/cannibalize';

const userStore = useFeeStore();
const { detail } = storeToRefs(userStore);
const router = useRouter();
const routes = useRoute();
const { id }: any = routes.params;
const receiptFileList = ref<any>([]);
const approveFileList = ref<any>([]);

if (detail.value.approveUrl) {
	approveFileList.value.push({
		name: '审批.pdf',
		data: detail.value.approveUrl,
	});
}
const type = ref<number>(0);
const showTips = ref<boolean>(false);
const showExport = ref<boolean>(false);
const activeName = ref('first');
const exportName = ref<string>('');
const uploadRef = ref();
const selectedType = ref<number | null>(null);
const uploadApproveRef = ref();
const header = { 'Access-Token': `${Local.get('token')}` };
const ruleFormRef = ref<FormInstance>();
let pdfDoc: { getPage?: any; numPages?: number } | null = null;
const apiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/expense-statement/upload-invoice'
		: import.meta.env.VITE_API_URL + 'expense-statement/upload-invoice';
const approvalApiUrl =
	import.meta.env.VITE_NODE_ENV === 'development'
		? '/api/expense-statement/upload-approval'
		: import.meta.env.VITE_API_URL + 'expense-statement/upload-approval';
const form = ref<any>({
	adjustAmount: detail.value.adjustAmount,
	adjustItem: detail.value.adjustItem,
	id: detail.value.id,
	remark: detail.value.remark,
});
const column = ref<any>([]);
const pdfParams = reactive({
	currentPageNumber: 1,
	pdfScale: 1.0,
	pdfPageTotal: 0, // 总页数
});

if (detail.value.type === 0) {
	column.value = [
		{ prop: 'serialNumber', label: '序号', minWidth: '80' },
		{ prop: 'devSpecification', label: '设备型号', minWidth: '120' },
		{ prop: 'brand', label: '设备品牌', minWidth: '120' },
		{ prop: 'acceptanceCount', label: '验收台数', minWidth: '120' },
		{ prop: 'price', label: '含税单价(元)', minWidth: '120' },
		{ prop: 'overdueFee', label: '逾期扣款', minWidth: '120' },
		{ prop: 'forwardingFee', label: '转寄费', minWidth: '120' },
		{ prop: 'closingFee', label: '结算金额', minWidth: '120' },
		{ prop: 'action', label: '操作', minWidth: '120', slot: true },
	];
} else {
	column.value = [
		{ prop: 'serialNumber', label: '序号', minWidth: '80' },
		{ prop: 'orderType', label: '费用类型', minWidth: '120', slot: true },
		{ prop: 'orderFee', label: '费用金额(未税)', minWidth: '180' },
		{ prop: 'orderOverdueFee', label: '逾期扣款(未税)', minWidth: '180' },
		{ prop: 'orderClosingFee', label: '结算金额(未税)', minWidth: '180' },
		{ prop: 'orderClosingCost', label: '结算金额(含税9%)', minWidth: '180' },
		{ prop: 'orderCount', label: '单/次', minWidth: '120' },
		{ prop: 'action', label: '操作', minWidth: '120', slot: true },
	];
}

const rules = reactive<FormRules>({
	adjustAmount: [{ required: true, message: '请输入调整金额', trigger: 'blur', type: 'number' }],
	adjustItem: [
		{
			required: true,
			message: '请输入调整项目',
			trigger: 'blur',
		},
	],
});

const submitForm = (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	formEl.validate(async (valid) => {
		if (valid) {
			await updateFeeFormApi(form.value);
			ElMessage.success('保存成功');
			console.log(form.value);
		} else {
			ElMessage.error('请输入必填项');
		}
	});
};

const handleExceed = (dom: any, files: UploadRawFile[]) => {
	dom!.clearFiles();
	const file = files[0] as UploadRawFile;
	file.uid = genFileId();
	dom!.handleStart(file);
	dom!.submit();
};

const orderStatus = (type: number) => {
	switch (type) {
		case 0:
			return '待确认';
		case 1:
			return '待厂商确认';
		case 2:
			return '待发票上传';
		case 3:
			return '待付款';
		case 4:
			return '已完成';
	}
};

const downloadImage = () => {
	const link = document.getElementById('photoUrl') as HTMLElement;
	link.click();
};

const exportPdf = async () => {
	const { data } = await downloadFeePdfApi(detail.value.id);
	if (data.filePath) {
		const fileUrl = data.filePath;
		const link = document.createElement('a');
		link.href = fileUrl;
		link.setAttribute('download', data.fileName);
		link.click();
	}
};

const clickExport = (type: number) => {
	selectedType.value = type;
	if (type === 0) {
		//装机
		exportName.value = `${detail.value.settleAt}${detail.value.type === 0 ? '设备费用' : 'E站费用'}${detail.value.payer}装机单${
			detail.value.orderNo
		}.xls`;
	} else if (type === 1) {
		// 调拨单
		exportName.value = `${detail.value.settleAt}${detail.value.type === 0 ? '设备费用' : 'E站费用'}${detail.value.payer}调拨单${
			detail.value.orderNo
		}.xls`;
	} else if (!type) {
		// 采购订单
		exportName.value = `${detail.value.settleAt}${detail.value.type === 0 ? '设备费用' : 'E站费用'}${detail.value.payer}采购订单${
			detail.value.orderNo
		}.xls`;
	} else {
		// 退机单
		exportName.value = `${detail.value.settleAt}${detail.value.type === 0 ? '设备费用' : 'E站费用'}${detail.value.payer}退机单${
			detail.value.orderNo
		}.xls`;
	}
	showExport.value = true;
};

const submitRemark = async () => {
	if (!form.value.remark) {
		ElMessage.warning('请先填写内容');
		return;
	}
	detail.value.remark = form.value.remark;
	await updateFeeFormApi({ remark: form.value.remark, id: form.value.id });
	ElMessage.success('保存成功');
};

const handleError = () => {
	ElMessage.error('请求失败');
};

const handlePreviewReceipt = (uploadFile: any) => window.open(uploadFile.response ? uploadFile.response.data : uploadFile.data);

const handleSuccess = (response: any, file: any, receiptFileList: any) => {
	console.log(response);
	if (!response.success) {
		// receiptFileList.value = [];
		ElMessage.error(response.message);
	} else {
		ElMessage.success(response.message);
	}
};

const beforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
	if (rawFile.size / 1024 / 1024 > 1) {
		ElMessage.error('文件大小超过1MB!');
		return false;
	} else {
		return true;
	}
};

const submitAttachment = async () => {
	showTips.value = false;
	if (detail.value.uploadApproveBtn === 1) {
		const { data } = await confirmApprovalApi({ id });
		ElMessage.success(data);
		router.push('/fee/list');
	}
	if (detail.value.uploadInvoiceBtn === 1) {
		const { data } = await confirmInvoiceApi({ id });
		ElMessage.success(data);
		router.push('/fee/list');
	}
};

watch(
	() => detail.value,
	async () => {
		if (detail.value.invoiceUrl && detail.value.invoiceUrl.includes('.pdf')) {
			let pdfjs = await import('pdfjs-dist/build/pdf');
			let pdfjsWorker = await import('pdfjs-dist/build/pdf.worker.entry');
			pdfjs.GlobalWorkerOptions.workerSrc = pdfjsWorker;
			pdfjs.getDocument(detail.value.invoiceUrl).promise.then(async (doc: { numPages: number }) => {
				pdfDoc = doc;
				pdfParams.pdfPageTotal = doc.numPages;
				// 加载pdf所有页
				for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
					await getPdfPage(pageNum);
				}
			});
		}
	},
	{ deep: true, immediate: true }
);

const getPdfPage = (number: number) => {
	return new Promise<void>((resolve, reject) => {
		pdfDoc!
			.getPage(number)
			.then((page: any) => {
				const canvas = document.getElementById(`pdf-render${number}`) as HTMLCanvasElement;
				const context = canvas.getContext('2d');
				const scale = 1;
				const dpr = window.devicePixelRatio || 1;
				const bsr =
					context.webkitBackingStorePixelRatio ||
					context.mozBackingStorePixelRatio ||
					context.msBackingStorePixelRatio ||
					context.oBackingStorePixelRatio ||
					context.backingStorePixelRatio ||
					1;
				const ratio = dpr / bsr;
				const viewport = page.getViewport({ scale: pdfParams.pdfScale });
				const canvasWidth = Math.floor(viewport.width * ratio);
				const canvasHeight = Math.floor(viewport.height * ratio);
				// const canvasWidth = props.containerWidth;
				// const canvasHeight = Math.floor(viewport.height * ratio) * (props.containerWidth / Math.floor(viewport.width * ratio));
				canvas.width = canvasWidth;
				canvas.height = canvasHeight;
				// canvas.style.width = Math.floor(viewport.width) + 'px'
				// canvas.style.height = Math.floor(viewport.height) + 'px'
				canvas.style.width = Math.floor(700) + 'px';
				canvas.style.height = Math.floor((viewport.height * 700) / viewport.width) + 'px';

				let renderContext = {
					canvasContext: context,
					viewport: viewport,
					// 这里transform的六个参数，使用的是transform中的Matrix(矩阵)
					transform: [ratio, 0, 0, ratio, 0, 0],
				};
				page
					.render(renderContext)
					.promise.then(() => {
						resolve();
					})
					.catch((error: any) => {
						reject(error);
					});
			})
			.catch((error: any) => {
				reject(error);
			});
	});
};
</script>

<style lang="scss" scoped>
:deep(.avatar-uploader) {
	text-align: left;
	.el-upload {
		border: 1px dashed var(--el-border-color);
		border-radius: 6px;
		cursor: pointer;
		position: relative;
		overflow: hidden;
		transition: var(--el-transition-duration-fast);
	}
	.el-icon--close {
		display: none;
	}
	.el-icon.avatar-uploader-icon {
		font-size: 28px;
		color: #8c939d;
		width: 178px;
		height: 178px;
		text-align: center;
	}
	.el-upload:hover {
		border-color: var(--el-color-primary);
	}
}

.el-link-style {
	color: #0091ff !important;
	text-align: left !important;
}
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
					font-weight: 600;
				}
				.title {
					display: inline-block;
					// width: 100px;
					color: #9b9b9b;
				}
				.value {
					// width:calc(100% - 100px);
					flex: 1;
				}
			}
		}
	}
}
.applications-num-box {
	padding-right: 100px;
	text-align: right;
	.title {
		color: #9f9f9f;
	}
	.num {
		font-weight: 600;
		color: #333333;
		line-height: 56px;
		font-size: 40px;
		color: #333333;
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
.pagination-container {
	display: flex;
	justify-content: center;
	margin-top: 10px;
}
</style>
