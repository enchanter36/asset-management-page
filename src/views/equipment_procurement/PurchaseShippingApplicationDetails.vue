<template>
	<div>
        <PageMain class="page-centent header-box">
            <div class="title">采购发货申请-详情</div>
            <div class="centent-box mb-20px">
                
                <div class="flex justify-content-space-between  mb-20px">
                    <div class="title-1">单号：{{ detailsData.code }} <text class="statusStr">{{ detailsData.statusStr }}</text></div>
                </div>
                <div class="card-box mb-20px">
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">年度：</span><span>{{ detailsData.year }}</span></el-col>
                        <el-col :span="8"><span class="h-color">E站编号：</span><span>{{ detailsData.warehouseCode }}</span></el-col>
                        <el-col :span="8"><span class="h-color">申请数量(台)：</span><span>{{ detailsData.num }}</span></el-col>
                    </el-row>
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">战区：</span><span>{{ detailsData.regionName }}</span></el-col>
                        <el-col :span="8"><span class="h-color">E站名称：</span><span>{{ detailsData.warehouseName }}</span></el-col>
                        <el-col :span="8"><span class="h-color">已发货数量(台)：</span><span>{{ detailsData.deliverNum }}</span></el-col>
                    </el-row>
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">大区：</span><span>{{ detailsData.partitionName }}</span></el-col>
                        <el-col :span="8"><span class="h-color">E站类型：</span><span>{{ detailsData.warehouseType }}</span></el-col>
                        <el-col :span="8"><span class="h-color">已验收数量(台)：</span><span>{{ detailsData.acceptanceNum }}</span></el-col>
                    </el-row>
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">营业部：</span><span>{{ detailsData.departmentName }}</span></el-col>
                        <el-col :span="8"><span class="h-color">营业部E站编号：</span><span>{{ detailsData.virtuallyCode }}</span></el-col>
                        <el-col :span="8"><span class="h-color">创建时间：</span><span>{{ detailsData.createAt }}</span></el-col>
                    </el-row>
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">申请人：</span><span>{{ detailsData.createUser }}</span></el-col>
                        <el-col :span="8"><span class="h-color">E站地址：</span><span>{{ detailsData.address }}</span></el-col>
                        <el-col :span="8"><span class="h-color">更新时间：</span><span>{{ detailsData.updateAt }}</span></el-col>
                    </el-row>
                </div>
                <el-table 
                    :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
                    :row-style="{ backgroundColor: '#F3F3E5' }"
                    :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '16px', fontWeight: 'bold', color: '#333333' }"
                    :data="detailsData.details" 
                    style="width: 100%">
                    <el-table-column type="index" label="序号" width="120" />
                    <el-table-column prop="devSpecification" label="规格型号" min-width="180" align="center">
                        <template #default="scope">
                           {{ scope.row.devSpecification }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="brand" label="品牌" min-width="140" align="center">
                        <template #default="scope">
                            {{ scope.row.brand }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="version" label="版本" min-width="140" align="center">
                        <template #default="scope">
                            {{ scope.row.version }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="manufacturer" label="冰箱厂商" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.manufacturer }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="num" label="申请数量(台)" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.num }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="remark" label="备注" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.remark }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="deliverNum" label="已发货数量(台)" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.deliverNum }}
                        </template>
                    </el-table-column>
                    <el-table-column prop="acceptanceNum" label="已验收数量(台)" min-width="180" align="center">
                        <template #default="scope">
                            {{ scope.row.acceptanceNum }}
                        </template>
                    </el-table-column>
                    
                </el-table>
                
            </div>
            <div class="centent-box mb-20px">
                <div class="flex justify-content-space-between  mb-20px">
                    <div class="title-1">发货申请审批</div>
                </div>
                <el-steps :active="currentActive" align-center>
                    <el-step class="tep-sbox" :title="item.status" v-for="(item, index) in detailsData.approveHistories" :key="index" :icon="SuccessFilled">
                        <template v-slot:description>
                            <div>
                                {{ item.approveUserName }}
                            </div>
                            <div v-if="item.time">
                                {{ item.time }} <span v-if="item.step !== 1">{{ '(用时: '  + getTime(item.duration) + ')' }}</span>
                            </div>
                            <div v-if="item.remark" class="desc-remark">审批意见：{{ item.remark }}</div>
                        </template>
                    </el-step>
                </el-steps>
            </div>
            <div class="centent-box">
                <div class="flex justify-content-space-between  mb-20px">
                    <div class="title-1">取消发货申请审批</div>
                </div>
                <div class="card-box mb-20px">
                    <el-row class="mb-10px">
                        <el-col :span="8"><span class="h-color">取消时间：</span><span>{{ detailsData.cancelApplyTime }}</span></el-col>
                        <el-col :span="8"><span class="h-color">取消附件：</span><span @click="handleClickFuJIan()" class="blue-link">{{ '查看' }}</span></el-col>
                        <el-col :span="8"><span class="h-color">取消原因：</span><span>{{ detailsData.cancelReason }}</span></el-col>
                    </el-row>
                </div>
                <el-steps :active="currentActive1" align-center>
                    <el-step class="tep-sbox" :title="item.status" v-for="(item, index) in detailsData.cancelApproveHistories" :key="index" :icon="SuccessFilled">
                        <template v-slot:description>
                            <div>
                                {{ item.approveUserName }}
                            </div>
                            <div v-if="item.time">
                                {{ item.time }} <span v-if="item.step !== 1">{{ '(用时: '  + getTime(item.duration) + ')' }}</span>
                            </div>
                            <div v-if="item.remark" class="desc-remark">审批意见：{{ item.remark }}</div>
                        </template>
                    </el-step>
                </el-steps>
            </div>
        </PageMain>
        <el-image-viewer @close="() => { showViewer = false }" v-if="showViewer" :url-list="previewList" />
    </div>
</template>
<script setup lang="ts">
import {  Plus, Delete, SuccessFilled } from '@element-plus/icons-vue';
// import { Edit, SuccessFilled } from '@element-plus/icons-vue';
import {
    shipmentQueryOneById
} from '/@/api/equipment_procurement'
const router = useRouter();
const route = useRoute();
const detailsData = ref<any>({})
const showViewer = ref(false)
const previewList = ref([])
const getStsus = (index: any) => {
    if(index == -1) {
        return '已取消'
    } else  if(index == 0) {
        return '待审批'
    } else  if(index == 1) {
        return '审批中'
    } else  if(index == 2) {
        return '审批通过'
    } else  if(index == 3) {
        return '审批不通过'
    }  
}
const currentActive = ref(0)
const currentActive1 = ref(0)

const getTime = (val: any) => {
	// return dayjs.duration(val, 'seconds').format('HH:mm:ss');
	let h = parseInt(val / 60 / 60);
	let m = parseInt((val / 60) % 60);
	let s = parseInt(val % 60);
	//三元表达式 补零 如果小于10 则在前边进行补零 如果大于10 则不需要补零
	h = h < 10 ? '0' + h : h;
	m = m < 10 ? '0' + m : m;
	s = s < 10 ? '0' + s : s;
	// console.log('小时',  `${h}:${m}:${s}`)
	return `${h}:${m}:${s}`;
};
const getshipmentQueryOneById = () => {
    // route.query.id
    const params = {
        id: route.query.id
    }
    shipmentQueryOneById(params).then(res => {
        detailsData.value = res.data
        detailsData.value.approveHistories = detailsData.value.approveHistories.map((item, index) => {
            if (item.step === 1) {
                if (item.status === -1) {
                    item.status = '已取消';
                } else if (item.status === 0) {
                    item.status = '待审批';
                } else if (item.status === 1) {
                    item.status = '审批中';
                } else if (item.status === 2) {
                    currentActive.value = 1;
                    item.status = '发起申请';
                } else if (item.status === 3) {
                    item.status = '未通过';
                }
            } else {
                if (item.status === -1) {
                    item.status = '已取消';
                } else if (item.status === 0) {
                    item.status = '待审批';
                } else if (item.status === 1) {
                    item.status = '审批中';
                } else if (item.status === 2) {
                    currentActive.value = index + 1;
                    item.status = '已通过';
                } else if (item.status === 3) {
                    item.status = '未通过';
                }
            }
            return item;
        });
         detailsData.value.cancelApproveHistories = detailsData.value.cancelApproveHistories.map((item, index) => {
            if (item.step === 1) {
                if (item.status === -1) {
                    item.status = '已取消';
                } else if (item.status === 0) {
                    item.status = '待审批';
                } else if (item.status === 1) {
                    item.status = '审批中';
                } else if (item.status === 2) {
                    currentActive1.value = 1;
                    item.status = '发起申请';
                } else if (item.status === 3) {
                    item.status = '未通过';
                }
            } else {
                if (item.status === -1) {
                    item.status = '已取消';
                } else if (item.status === 0) {
                    item.status = '待审批';
                } else if (item.status === 1) {
                    item.status = '审批中';
                } else if (item.status === 2) {
                    currentActive1.value = index + 1;
                    item.status = '已通过';
                } else if (item.status === 3) {
                    item.status = '未通过';
                }
            }
            return item;
        });
        
        console.log(' detailsData.value',  detailsData.value)
    })
}
const handleClickFuJIan = () => {
    showViewer.value = true
    previewList.value =  detailsData.value.cancelFileUrl.split(';')
  
}
onMounted(() => {
    getshipmentQueryOneById()
    console.log('route.query.id', route.query.id)
})
</script>

<style lang="scss" scoped>
.select-class {
    width: 200px;
}
.h-color {
    color: #a8abb2;
}
.verificationImg {
    width: 180px;
    height: 48px;
}
.page-centent {
    .title {
		margin-right: 10px;
		font-size: 22px;
		font-weight: bold;
        margin-bottom: 14px;
	}
    .centent-box {
        padding: 24px 40px;
        border: 1px solid #ffffff;
		border-radius: 4px;
		background: #f3f3e5;
		width: 100%;
		overflow-y: auto;
        .add-button {
            display: flex;
            align-items: center;
            color: red;
            cursor: pointer;
        }
        .title-1 {
            font-weight: 600;
            font-size: 20px;
            .statusStr {
                display: inline-block;
                background: #FF9747;
                border-radius: 2px;
                font-weight: 400;
                font-size: 12px !important;
                color: #FFFFFF;
                padding: 6px 10px;
            }
        }
        .card-box {
            // padding: 24px 32px;
            width: 100%;

            // border: 1px solid #D8D8D8;
        }
        .desc-remark {
            padding: 10px;
            background: #FFFFFF;
            border-radius: 2px;
            border: 1px solid #D2D2D2; 
        }
    }
    .footer-box {
        padding-top: 20px;
        display: flex;
        justify-content: center;
    }
}
</style>