<template>
    <div>
        <PageMain class="page-centent header-box">
            <div class="title">{{ routeData.activeName }}</div>
            <el-divider class="divider-box"/>
            <el-row class="row-box" :gutter="20">
                <el-col :span="6"><span class="lable">战区：</span><span class="value" v-if="routeData.regionName">{{ routeData.regionCode  }}{{ routeData.regionName }}</span></el-col>
                <el-col :span="6"><span class="lable">大区：</span><span class="value" v-if="routeData.partitionName">{{ routeData.partitionCode  }}{{ routeData.partitionName }}</span></el-col>
                <el-col :span="6"><span class="lable">营业部：</span><span class="value" v-if="routeData.departmentName">{{ routeData.departmentCode  }}{{ routeData.departmentName }}</span></el-col>
                <el-col v-if="routeData.activeName == '组织架构NC'" :span="6"><span class="lable">结算中心：</span><span class="value">{{ routeData.settlementCenterCode +  ' ' + routeData.settlementCenterName  }}</span></el-col>
                <el-col v-else :span="6"><span class="lable">营业所：</span><span class="value" v-if="routeData.officeName">{{ routeData.officeCode }}{{ routeData.officeName  }}</span></el-col>
            </el-row>
            <el-row  class="row-box" :gutter="20">
                <el-col :span="6"><span class="lable">状态：</span><span class="value">{{ routeData.state  }}</span></el-col>
                <el-col :span="6"><span class="lable">创建时间：</span><span class="value">{{ routeData.createAt  }}</span></el-col>
                <el-col :span="6"><span class="lable">更新时间：</span><span class="value">{{ routeData.updateAt  }}</span></el-col>
                <el-col :span="6" v-if="routeData.activeName == '组织架构NC'"><span class="lable">更新人：</span><span class="value">{{ routeData.updateBy  }}</span></el-col>
            </el-row>
        </PageMain>
        <PageMain class="page-centent footer-table-box">
            <div class="title">变更记录</div>
            <el-table  
                border 
                :data="tableData" 
                :cell-style="{ borderBottomColor: '#E1E1D8'}" 	
                :row-style="{ backgroundColor: '#F3F3E5' }" 
                :header-cell-style="{ backgroundColor: '#f4e7d9', fontWeight: 'bold', color: '#333333' }"
                style="width: 100%">
                <el-table-column show-overflow-tooltip  type="index" label="序号" min-width="80" align="center"> </el-table-column>
				<el-table-column show-overflow-tooltip  prop="changeType" label="变更类型" min-width="100" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.changeType == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.changeType }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip  prop="level" label="组织" min-width="140" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.level == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.level }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip  label="变更前" min-width="400" align="center" >
					<template #default="scope">
						<div  v-if="routeData.activeName == '组织架构NC'" ><span >{{ scope.row.oldCode + scope.row.oldName  }}</span> <span>{{ scope.row.oldCostCenterCode   }}{{ scope.row.oldCostCenterName  }}</span></div>
                        <div  v-else ><span >{{ scope.row.oldCode  }}{{ scope.row.oldName }}</span> <span>{{ scope.row.oldParentCode  }}{{ scope.row.oldParentName }}</span></div>
                    </template>
				</el-table-column>
                <el-table-column show-overflow-tooltip  label="变更后" min-width="400" align="center">
					<template #default="scope">
                        <div  v-if="routeData.activeName == '组织架构NC'"><span >{{ scope.row.newCode + scope.row.newName  }}</span> <span>{{ scope.row.newCostCenterCode   }}{{ scope.row.newCostCenterName}}</span></div>
                        <div  v-else><span >{{ scope.row.newCode }}{{ scope.row.newName }}</span> <span>{{ scope.row.newParentCode  }}{{ scope.row.newParentName  }}</span></div>
                    </template>
				</el-table-column>
                <el-table-column  v-if="routeData.activeName == '组织架构NC'" show-overflow-tooltip  prop="operator" label="操作人" min-width="120" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.operator == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.operator }}
					</template>
				</el-table-column>
                <el-table-column show-overflow-tooltip  prop="operateTime" label="操作时间" min-width="220" align="center">
					<template #default="scope">
						<el-divider v-if="scope.row.operateTime == undefined" style="width: 20%; margin-left: 40%" />

						{{ scope.row.operateTime }}
					</template>
				</el-table-column>
            </el-table>
        </PageMain>
    </div>
</template>
<script setup lang="ts">
import { configSystemDeptGetSfaDeptChangeList, configSystemDeptGetCostCenterChangeList } from '../../api/systemConfiguration';
import { useRoute } from 'vue-router';
const route = useRoute();
const routeData = ref<any>({})
const tableData = ref([]);
const getDeptChangeList = (id:any,departmentCode:any) => {
    if(routeData.value.activeName == '组织架构SFA') {
        configSystemDeptGetSfaDeptChangeList({deptId: id}).then(res => {
            tableData.value = res.data
        })
    } else {
        configSystemDeptGetCostCenterChangeList({departmentCode: departmentCode}).then(res => {
            tableData.value = res.data
        })
    }
    
}
onMounted(() => {
    
    routeData.value = JSON.parse(route.query.rows)
    getDeptChangeList(routeData.value.id, routeData.value.departmentCode)
})
</script>
<style lang="scss" scoped>
.header-box {
    padding-bottom: 20px;
    .row-box {
        padding: 20px 0 0 20px;
        .lable {
            color: #999999;
        }
        .value {

        }
    }
}
.footer-table-box , .header-box {
    border: 1px solid #FFFFFF;
    border-radius: 4px;
    background: #F3F3E5;
    .title {
        padding: 20px 0 15px 20px;
        font-weight: 600;
        font-size: 22px;
        color: #333333;
    }
    // .divider-box {
    //     margin: 0 0 10px  !important;
    // }
}
</style>