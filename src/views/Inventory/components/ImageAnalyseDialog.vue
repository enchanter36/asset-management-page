<template>
    <div>
        <el-dialog
            v-model="isShow" title="图像分析" width="55%" top="10vh" :before-close="handleClose" :align-center="true"
            center custom-class="img-dialog"
        >
            <div class="justify-content img-dialog">
                <div class="left-box">
                    <img ref="myImage" :src="imageList[index].pic">
                    <div id="imageBox" class="image-box">
                        <el-image ref="image" class="image" :src="imageList[index].pic"/>
                        <!-- <el-image ref="image" class="image" src="http://uat-imagedt-shelf.oss-cn-shenzhen.aliyuncs.com/42/42f90c7dd0a3aeca07ccaa96264f7a26.jpg" /> -->
                    </div>
                    <div class="image-forter">
                        <div class="image-forter-left">
                          <span>纯度：</span> {{ imageList[index].plumpness }} %
                          <span class="ml10">{{imageList[index].createAt}}</span>
<!--                          <span-->
<!--                            class="SKU">SKU：</span> {{ imageList[index].sku }}-->
                        </div>
                        <div class="image-forter-right">
                            {{ index + 1 }} / {{ imageList.length }}
                          <span class="n-btn" @click="clickLastStep">{{'<'}}</span><span class="n-btn" @click="clickNextStep">{{'>'}}</span>
                        </div>
                    </div>
                </div>
                <div class="right-box" style="flex-grow: 1">
                    <svg-icon
                        name="cuohao" class="cuohao-icon" @click="handleClose()"
                    />
                    <div class="button-box">
                        <div class="button">在售品项</div>
                        <!-- <div class="button">竞品品项</div> -->
                    </div>
                    <el-table border v-loading="loadingState" :data="saleList" style="width: 100%;" height="600"
                              highlight-current-row @row-click="rowClick">
                        <el-table-column
				show-overflow-tooltip type="index" align="center" label="序号" min-width="100"/>
                        <el-table-column
				show-overflow-tooltip label="名称" prop="actualName" align="center">
                         <template #default="scope">
                           <span>{{scope.row.actualName}}</span>
                         </template>
                        </el-table-column>
                      <el-table-column
				show-overflow-tooltip label="冰道" prop="skuNum" align="center">
                      </el-table-column>
                      <el-table-column
				show-overflow-tooltip>
                            <template #default="scope">
                                <el-radio v-model="radioId" :label="scope.row.actualName">&nbsp;
                                </el-radio>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import dayjs from 'dayjs'
import {ArrowLeftBold,ArrowRightBold} from "@element-plus/icons-vue";
// import {
//     assetDetailsImageAnalysis
// } from '@/api/facility'

export default {
    props: {
        dialogVisible: {
            type: Boolean,
            default: true,
            require: true
        },
        imgList: {
            type: Object
        },
      index:{
        type:Number,
        default: 0
      },

        assetCode: {
            type: String
        },
        saleLists: {
            type: Array
        }
    },
    emits: ['closeButton'],
    computed:{
      saleList(){
        return this.saleLists
      }
    },
    data() {
        return {
            loadingState: false,
            isShow: true,
            imageList: this.imgList,
            radioId: null,
            banMa: [],           // 斑马线的数组

            canBiaoZhu: false,  // 是否可以进行标注
            pointColor: 'red',   // 点的颜色
            pointSize: 10       // 点的大小
        }
    },
    mounted() {
        this.$nextTick(() => {
            this.getAssetDetailsImageAnalysis()
            // this.objBoxes.forEach(item => {
            //     this.createMarker(item.x, item.y, item.objectId)
            // })
          this.saleList.forEach(item=>{
            item.locations.forEach(item2=>{
              this.createMarker(item2.x, item2.y, item.type)
            })
          })


        })
      console.log('sale',this.saleList,this.saleLists)
    },
    methods: {
        handleClose(done) {
            this.$emit('closeButton', false)
        },
        getCreateAt(createAt) {
            return dayjs(createAt).format('YYYY-MM-DD HH:mm:ss')
        },
        getAssetDetailsImageAnalysis() {
            let imageBox = document.getElementById('imageBox')
            var pObjs = imageBox.childNodes
            for (var i = pObjs.length - 1; i >= 1; i--) { // 一定要倒序，正序是删不干净的，可自行尝试
                imageBox.removeChild(pObjs[i])
            }
            let params = {
                assetCode: this.assetCode,
                dateTime: dayjs(this.imageList[this.index].createAt).format('YYYY-MM-DD'),
                objectId: this.radioId,
                url: this.imageList[this.index].url
            }

            const image = this.$refs.myImage
            image.style.display = 'block'
            // 获取图片宽度
            const imageWidth = image.clientWidth
            image.style.display = 'none'


            // assetDetailsImageAnalysis(params).then(res => {
            //     if (res.data.objectId.length > 0) {
            //         res.data.objectId.forEach(item => {
            //             this.createMarker(item.x, item.y, item.firstBrand, imageWidth)
            //         })
            //     }
            // }).catch(err => console.log(err))
            this.saleList.forEach(item=>{
              // eslint-disable-next-line no-cond-assign
              if(item.actualName==this.radioId){
                item.locations.forEach(item2=>{
                  this.createMarker(item2.x, item2.y, item.type, imageWidth)
                })
              }
            })
        },
        // 上一步
        clickLastStep() {
           this.$emit('clickLastStep')
          this.$nextTick(() => {
            this.getAssetDetailsImageAnalysis()
            this.saleList.forEach(item=>{
              item.locations.forEach(item2=>{
                this.createMarker(item2.x, item2.y, item.type)
              })
            })
          })
        },
        // 下一步
        clickNextStep() {
          this.$emit('clickNextStep')
          this.$nextTick(() => {
            this.getAssetDetailsImageAnalysis()
            this.saleList.forEach(item=>{
              item.locations.forEach(item2=>{
                this.createMarker(item2.x, item2.y, item.type)
              })
            })
          })
        },
        rowClick(row) {
            // console.log('row', row)
            this.radioId = row.actualName
            this.getAssetDetailsImageAnalysis()
        },
        // 画点
        createMarker(x, y, firstBrand, width) {
            var div = document.createElement('div')
            div.className = 'marker'
          console.log('ref',this.$refs.image,document.getElementById('imageBox').offsetWidth)
            let bi = width / document.getElementById('imageBox').offsetWidth

            // y = y*100 / bi
            // x = x*100 / bi
            // console.log(x, y)
            div.style.width = this.pointSize + 'px'
            div.style.height = this.pointSize + 'px'
            div.style.backgroundColor = firstBrand==2 ? '#1643A5' : 'red'
            div.style.position = 'absolute'
            div.style.borderRadius = '50%'
            div.style.left = x*100 + '%'
            div.style.top = y*100 + '%'
            document.getElementById('imageBox').appendChild(div)
        },
        radioIdChange(val) {
            // console.log('valval', val)
        }

    }
}
</script>
<style lang="scss" scoped>
:deep(.el-dialog__header) {
    display: none !important;
    background: #C71414 !important;
}

:deep(.el-overlay) {
    background-color: rgb(0 0 0 / 90%);
}

:deep(.el-dialog__body) {
    padding: 0 !important;
}

:deep(.el-table__body-wrapper::-webkit-scrollbar-thumb) {
    background-color: #C71414 !important;
}

.justify-content {
    display: flex;
    justify-content: space-between;
  align-items: flex-start;
}

.image {
    width: 405px;
    height: 650px;
}

.img-dialog {
    .left-box {
        width: 405px;

        .image-box {
            position: relative;
            width: 405px;
            height: 650px;

            .marker {
                position: absolute;
                border-radius: 50%;
                z-index: 999;
            }
        }

        .image-forter {
            width: 405px;
            padding: 0 4px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            background-color: rgb(0 0 0 / 90%);
            color: #fff;

            .image-forter-left {
                .SKU {
                    margin-left: 10px;
                }
            }

            .image-forter-right {
                display: flex;
                align-items: center;

                .jiantou-icon {
                    font-size: 20px;
                    cursor: pointer;
                  z-index: 10;
                }
            }
        }
    }

    .right-box {
        flex-grow: 1;
        padding: 40px 20px 0 40px;
        position: relative;

        .cuohao-icon {
            position: absolute;
            top: -30px;
            right: -60px;
            font-size: 50px;
            color: #999;
            cursor: pointer;
        }

        .button-box {
            display: flex;

            .button {
                widows: 100px;
                height: 30px;
                line-height: 30px;
                padding: 0 30px;
                border-radius: 10px;
                margin-bottom: 20px;
            }

            .button:nth-child(1) {
                background: #C71414;
                color: #fff;
                margin-right: 20px;
            }

            .button:nth-child(2) {
                background: #e9e9e9;
            }
        }
    }
}
.n-btn{
  margin-left: 10px;font-weight: bold;
  cursor: pointer;
  font-size: 16px;
}
.ml10{
  margin-left: 10px;
}
</style>
