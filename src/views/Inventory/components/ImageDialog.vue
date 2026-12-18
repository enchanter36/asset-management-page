<template>
    <div>
        <el-dialog
            v-model="isShow" title="预览" :width="425" top="10vh" :before-close="handleClose" :align-center="true"
            center custom-class="img-dialog"
        >
            <el-row>
                <el-col :span="24">
                    <svg-icon v-if="index > 0" name="jiantou_left_fill" class="jiantou-left-icon" @click="clickLastStep()" />
                    <div class="image-box">
                        <el-image class="image" :src="imageList[index].pic" />
                        <div v-if="imageList.status == 1" class="type">
                            <svg-icon name="jingshi" class="jingshi" />
                            {{ imageList[index].message }}
                        </div>
                        <div class="nodataDisplay-createAt">
                            {{ getCreateAt(imageList[index].createAt) }}
                        </div>
                    </div>
                    <svg-icon v-if="index < imageList.length - 1" name="jiantou_right_fill" class="jiantou-right-icon" @click="clickNextStep()" />
                </el-col>
            </el-row>
        </el-dialog>
    </div>
</template>
<script>
import dayjs from 'dayjs'
export default {
    props: {
        dialogVisible: {
            type: Boolean,
            default: false,
            require: true
        },
        imgList: {
            type: Object
        },

        assetCode: {
            type: String
        }
    },
    emits: ['closeButton'],
    data() {
        return {
            isShow: this.dialogVisible,
            index: 0,
            imageList: this.imgList

        }
    },
    methods: {
        handleClose(done) {
            this.$emit('closeButton', false)
        },
        getCreateAt(createAt) {
            return dayjs(createAt).format('YYYY-MM-DD HH:mm:ss')
        },
        // 上一步
        clickLastStep() {
            if (this.index > 0) {

                this.index -= 1
            }
        },
        // 下一步
        clickNextStep() {
            if (this.index < this.imageList.length - 1) {
                this.index += 1
            }

        }

    }
}
</script>
<style lang="scss" scoped>
:deep(.el-dialog__header) {
    display: none !important;
    background: #438e94 !important;
}
:deep(.el-dialog__body) {
    padding: 10px 0 !important;
}
:deep(.el-overlay) {
    background-color: rgb(0 0 0 / 90%) !important;
}
.image {
    width: 405px;
    height: 720px;
    border-radius: 10px;
}
.img-dialog {
    position: relative;
    .jiantou-left-icon {
        position: absolute;
        left: -50px;
        top: 50%;
        font-size: 40px;
        color: #fff;
        cursor: pointer;
    }
    .jiantou-right-icon {
        position: absolute;
        right: -50px;
        top: 50%;
        font-size: 40px;
        color: #fff;
        cursor: pointer;
    }
    .jiantou-left-icon:hover {
        // color: $theme-bg;
        color: #484848;
    }
    .jiantou-right-icon:hover {
        color: #484848;
        // color: $theme-bg;
    }
}
.jiantou-icon:hover {
    color: #991c1c;
}
.image-box {
    position: relative;
    left: 50%;
    margin-left: -202.5px;
    width: 405px;
    height: 720px;
    .type {
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 140px;
        padding: 4px 0;
        top: 20px;
        left: 50%;
        margin-left: -70px;
        background-color: rgb(178 23 0 / 20%);
        color: #fff;
        text-align: center;
        border: 4px solid red;
        border-radius: 10px;
        font-size: 18px;
        .jingshi {
            font-size: 30px;
            margin-right: 10px;
        }
    }
    .nodataDisplay-createAt {
        position: absolute;
        bottom: 10px;
        right: 10px;
        color: #fff;
        font-size: 12px;
    }
}
</style>
