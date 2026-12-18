<template>
  <el-table
      border
      :cell-style="{ borderBottomColor: '#E1E1D8', fontSize: '18px' }"
      :row-style="{ backgroundColor: '#F3F3E5' }"
      :header-cell-style="{ backgroundColor: '#f4e7d9', fontSize: '18px', fontWeight: 'bold', color: '#333333' }"
      :data="tableData"
      style="width: 100%"
      v-loading="loading"
      max-height="calc(100vh - 320px)"

  >
    <template v-if="type==1">
      <el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" width="170" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="regionName" label="战区" align="center" width="120" fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="partitionName" label="大区" width="130" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="departmentName" label="营业部" width="140" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="warehouseName" label="E站名称" width="140" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="warehouseType" label="E站类型" width="140" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="brand" label="品牌" width="100" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="devSpecification" label="型号" min-width="160" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="generationDate" label="发生时间" width="130" align="center">
        <template #header>
          <Toolitip label="发生时间" content="汇总发生异常时间"></Toolitip>
        </template>
      </el-table-column>
      <el-table-column show-overflow-tooltip prop="value" label="库龄(天)" width="160" align="center">
        <template #header>
          <Toolitip label="库龄(天)" content="设备库龄"></Toolitip>
        </template>
      </el-table-column>
      <el-table-column show-overflow-tooltip prop="occurredTime" label="持续时间(天)" width="170" align="center">
        <template #header>
          <Toolitip label="持续时间(天)" content="从异常开始截至到当前天数"></Toolitip>
        </template>
      </el-table-column>
      <el-table-column show-overflow-tooltip prop="departmentManage" label="部长" width="130" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="departmentManagePhone" label="部长电话" width="150" align="center"></el-table-column>
    </template>
    <template v-else>
      <el-table-column show-overflow-tooltip prop="regionName" label="战区" align="center" width="130" fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="partitionName" label="大区" width="130" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="departmentName" label="营业部" width="140" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="officeName" label="营业所" width="140" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="shopName" label="门店名称" width="140" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="shopCode" label="门店编码" width="140" align="center"  fixed="left"></el-table-column>
      <el-table-column show-overflow-tooltip prop="assetCode" label="设备条码" width="170" align="center"  fixed="left">
        <template #default="{row}">
          <div @click="toDetail(row.assetCode)" class="link">{{row.assetCode}}</div>
        </template>
      </el-table-column>
      <el-table-column show-overflow-tooltip prop="brand" label="品牌" width="100" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="devSpecification" label="型号" width="160" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="generationDate" label="发生时间" width="150" align="center">
        <template #header>
          <Toolitip label="发生时间" content="汇总发生异常时间"></Toolitip>
        </template>
      </el-table-column>
      <el-table-column v-if="type==2" show-overflow-tooltip prop="value" label="闲置(天)" width="160" align="center">
        <template #header>
          <Toolitip label="闲置时间(天)" content="到店之后未开机天数"></Toolitip>
        </template>
      </el-table-column>
      <el-table-column v-if="type==2||type==4||type==6" show-overflow-tooltip prop="occurredTime" label="持续时间(天)" width="170" align="center">
        <template #header>
          <Toolitip label="持续时间(天)" content="从异常开始截至到当前天数"></Toolitip>
        </template>
      </el-table-column>
      <el-table-column v-if="type==4" show-overflow-tooltip prop="iceRoadRatioB" label="昨日纯度" width="170" align="center"></el-table-column>
      <!-- <el-table-column v-if="type==4" show-overflow-tooltip prop="iceRoadRatioB" label="本月日均纯度(%)" width="170" align="center"></el-table-column> -->
      <el-table-column v-if="type==7" show-overflow-tooltip prop="skuB" label="日均sku" width="150" align="center"></el-table-column>
      <!-- <el-table-column v-if="type==7" show-overflow-tooltip prop="skuB" label="本月日均sku" width="150" align="center"></el-table-column> -->
      <el-table-column v-if="type==5" show-overflow-tooltip prop="doorCountB" label="月销(箱)" width="160" align="center"></el-table-column>
      <!-- <el-table-column v-if="type==5" show-overflow-tooltip prop="doorCountB" label="本月月销(箱)" width="160" align="center"></el-table-column> -->
      <el-table-column v-if="type==5" show-overflow-tooltip prop="avgdoorCountB" label="近30日日均销量(瓶)" width="180" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="officeManage" label="所长" width="130" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="officeManagePhone" label="所长电话" width="160" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="businessAgentName" label="业代" width="130" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="businessAgentPhone" label="业代电话" width="160" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="shopNameManage" label="店主" width="130" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="shopNameManagePhone" label="店主联系电话" width="160" align="center"></el-table-column>
      <el-table-column show-overflow-tooltip prop="shopAddress" label="门店地址" width="150" align="center"></el-table-column>
    </template>

  </el-table>
</template>

<script setup lang="ts">
import Toolitip from "/@/views/AbnormalOperation/component/Toolitip.vue";
const props = defineProps({
  tableData: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    required: true
  },
  type: {
    type: Number,
    required: true
  },
});
const router = useRouter();
const toDetail = (x: string) => {
  router.push({
    path: '/inventory/EquipmentManagementCenter/Details',
    query: {
      assetCode: x,
    },
  });
};
</script>

<style scoped lang="scss">
.link {
  color: blue;
  text-decoration: underline;
  cursor: pointer;
}
</style>