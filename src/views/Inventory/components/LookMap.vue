<template>
    <!-- <div> -->
    <el-dialog
        v-model="isShow" title="查看地图" width="60%" :before-close="handleClose"
        custom-class="tbnormalInformation-dialog" center
    >
        <div id="map-container" class="content" />
    </el-dialog>
    <!-- </div> -->
</template>
<script>
import AMapLoader from '@amap/amap-jsapi-loader' // 按需引入依赖
window._AMapSecurityConfig = {
    securityJsCode: '6c5db86367eadc38f7726e136389311c' // 安全密钥
}

export default {
    props: {
        dialogVisible: {
            type: Boolean,
            default: false,
            require: true
        },

        longitudeLatitude: {
            type: Object
        }
    },
    emits: ['closeButton'],
    data() {
        return {
            isShow: this.dialogVisible,
            inspectionRecord: [],
            map: null,
            longLat: this.longitudeLatitude,
            lat: null,
            lng: null
        }
    },
    mounted() {
        this.initMap()
    },
    created() {
        this.initMap()
    },
    methods: {
        handleClose(done) {
            this.$emit('closeButton', false)
        },

        initMap() {
            AMapLoader.load({
                key: '86468d08da5e9e1ac3499ca77074cb50', // 申请好的Web端开发者Key，首次调用 load 时必填
                version: '2.0', // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
                plugins: [] // 需要使用的的插件列表，如比例尺'AMap.Scale'等
            })
                .then(AMap => {
                    // console.log(AMap)
                    this.map = new AMap.Map('map-container', {
                        viewMode: '2D', //  是否为3D地图模式
                        zoom: 13, // 初始化地图级别
                        center: [this.longLat.lng, this.longLat.lat], // 中心点坐标
                        resizeEnable: true
                    })
                    const marker = new AMap.Marker({
                        position: new AMap.LngLat(this.longLat.lng, this.longLat.lat)
                        // center: [120.4328403, 36.1608957]
                    })
                    this.map.add(marker)

                })
                .catch(e => {
                    console.log(e)
                })
        }
    }
}
</script>
<style scoped>
:deep(.amap-logo) {
    display: none !important;
}
:deep(.amap-copyright) {
    visibility: hidden !important;
}
.content {
    width: 100%;
    height: 600px;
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
