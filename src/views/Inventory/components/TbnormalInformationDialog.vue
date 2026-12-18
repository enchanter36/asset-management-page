<template>
    <!-- <div> -->
    <el-dialog
        v-model="isShow"
        title="巡检记录"
        width="30%"
        :before-close="handleClose"
        custom-class="tbnormalInformation-dialog" center
    >
        <div class="content">
            <template v-for="(item, ind) in inspectionRecord" :key="ind">
                <el-row class="content-style">
                    <span class="dian" />
                    <span class="lable">{{ item }}</span>
                </el-row>
            </template>
        </div>
    </el-dialog>
    <!-- </div> -->
</template>
<script>
// import {
//     assetDetailsPatrolRecords
// } from '@/api/facility'
export default {
    props: {
        dialogVisible: {
            type: Boolean,
            default: false,
            require: true
        },

        assetCode: {
            type: String
        }
    },
    emits: ['closeButton'],
    data() {
        return {
            isShow: this.dialogVisible,
            inspectionRecord: []
        }
    },
    created() {
        this.getAssetDetailsPatrolRecords()
    },
    methods: {
        handleClose(done) {
            this.$emit('closeButton', false)
        },
        getAssetDetailsPatrolRecords() {
            const params = {
                assetCode: this.assetCode,
                pageNum: 1,
                pageSize: 1000
            }
            // assetDetailsPatrolRecords(params).then(res => {
            //     this.inspectionRecord = res.data.rows
            // })
        }
    }
}
</script>
<style scoped>
    .content {
        height: 500px;
        overflow-x: hidden;
        overflow-y: scroll;
        width: 100%;
        text-align: center !important;

        /* margin-left: 100px; */
    }
    .content-style {
        display: flex;
        align-items: center;
        padding: 8px 0;
    }
    .dian {
        display: inline-block;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #666;
        margin: 0 15px;
    }
    .lable {
        display: inline-block;
        color: #333;
    }
</style>
