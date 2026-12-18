<!-- loading.vue -->
<template>
    <div v-if="loading.getLoading" class="custom-loading">
        <div class="custom-loading-Mask" />
        <div class="custom-loading-box animate__animated animate__fadeInUp" style="animation-duration: 200ms;">
            <div class="custom-loading-content">
                <img src="../../assets/loading.gif">
                <span style="color: #606266;">{{ text }}</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
const text = ref('正在加载中...')
const progressColor = ref('#ff0000')
const flag = ref(false)
import { loadingStore } from '/@/stores/loading'

const loading = loadingStore()
</script>
<style>
.custom-loading {
    position: fixed;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: 9999999999;
    display: flex;
    justify-content: center;
    align-items: center;
}
.custom-loading-Mask {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    background: rgb(0 0 0 / 40%);
}
.custom-loading-box {
    width: 160px;
    height: 160px;
    border-radius: 12px;
    background: #fff;
    position: relative;
    z-index: 100;
    display: flex;
    justify-content: center;
    align-items: center;
}
.custom-loading-content {
    width: 106px;
    height: 106px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-content: center;
    flex-wrap: wrap;

    /* border: 3px solid #eee; */
    position: relative;
}

/* .custom-loading-content::after{
} */

/* @keyframes motion {
    0% { transform: rotate(0deg); }
    25% { transform: rotate(90deg); }
    50% { transform: rotate(180deg); }
    75% { transform: rotate(270deg); }
    100% { transform: rotate(360deg); }
} */
.custom-loading-content img {
    width: 110px;
    /* height: 50px; */
    /* margin-bottom: 20px; */
}
.custom-loading-content span {
    width: 100%;
    text-align: center;
    font-size: 12px;
}

/* .custom-loading-content em {
    position: absolute;
    width: 106px;
    height: 106px;
    top: -3px;
    left: -3px;
    border: 3px solid transparent;
    border-left: 3px solid;
    border-radius: 50%;
    box-sizing: content-box;
    animation: motion 1s infinite linear;
    animation: motion 1s infinite linear;
} */
</style>
