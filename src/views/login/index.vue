<template>
	<div class="login-box-container flex">
		<div class="login-box-left">
			<!-- <div class="login-left-logo">
				<div class="login-box-left-logo-text">

				</div>
			</div> -->
			<div class="login-box-left-img">
				<el-carousel :interval="5000"  :autoplay="true"   arrow="never"  class="carousel-box">
					<el-carousel-item v-for="item in urlList" :key="item">
						<img :src="item.url" class="bing"/>
					</el-carousel-item>
				</el-carousel>
			</div>
		</div>
		<div class="login-box-right flex">
			<div class="login-box-right-warp flex-margin">

				<div class="login-box-right-warp-mian">
					<div class="login-box-right-warp-main-title">
						<span class="xing-box"></span>
						<span>AMS设备管理平台</span>
					</div>
					<div class="login-box-right-warp-main-form">
						<div v-if="!state.isScan">
							<Account />
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts" name="loginIndex">
import { defineAsyncComponent, onMounted, reactive } from 'vue';
// import { NextLoading } from '/@/utils/loading';
import loginBg1 from '/@/assets/login-bg-1.png';
import loginBg2 from '/@/assets/login-bg-2.png';
import loginBg3 from '/@/assets/login-bg-3.png';
import loginMain from '/@/assets/login-main.svg';
import logoMini from '/@/assets/logo.svg';
import loginBg from '/@/assets/login-bg.svg';

// 引入组件
const Account = defineAsyncComponent(() => import('/@/views/login/component/account.vue'));
const urlList = ref(
	[
		// {
		// 	url: loginBg1
		// },
		// {
		// 	url: loginBg2
		// },
		{
			url: loginBg3
		}
	]
)
// 定义变量内容
const state = reactive({
	tabsActiveName: 'account',
	isScan: false,
});

// 页面加载时
onMounted(() => {
	// NextLoading.done();
});
</script>

<style scoped lang="scss">
:deep(.el-carousel__container) {
	height: 690px !important;
}
:deep(.el-carousel__button) {
	height: 4px !important;
	background: #ECECEC !important;
	opacity: 1 !important;
}
:deep(.el-carousel__indicator.is-active button) {
	background: #CF0500 !important;
}
.login-box-container {
	height: 100%;
	background: url('@/assets/login-bg.png') no-repeat;
	background-size: 100% 100%;
	display: flex;
	align-items: center;
	.login-box-left {
		// flex: 1;

		width: 100%;
		position: relative;
		// background-color: rgba(211, 239, 255, 1);
		// margin-right: 100px;
		.login-box-left-logo {
			display: flex;
			align-items: center;
			position: absolute;
			top: 50px;
			left: 80px;
			z-index: 1;
			animation: logoAnimation 0.3s ease;
			img {
				width: 52px;
				height: 52px;
			}
			.login-box-left-logo-text {
				display: flex;
				flex-direction: column;
				.login-box-logo-img {
					width: 120px;
				}
				span {
					margin-left: 10px;
					font-size: 28px;
					color: #26a59a;
				}
				.login-box-left-logo-text-msg {
					font-size: 12px;
					color: #32a99e;
				}
			}
		}
		.login-box-left-img {
			width: 100%;
			height: 100%;
			display: flex;
			justify-content: center;
			.carousel-box {
				width: 647px;
				height: 690px;
				.bing {
					width: 647px;
					height: 690px;
				}
			}
		}
		.login-box-left-waves {
			position: absolute;
			top: 0;
			right: -100px;
		}
	}
	.login-box-right {
		width: 700px;
		margin-right: 50px;
		.login-box-right-warp {
			// border: 1px solid var(--el-color-primary-light-3);
			border-radius: 3px;
			width: 500px;
			height: 500px;
			position: relative;
			overflow: hidden;
			background-color: var(--el-color-white);
			.login-box-right-warp-one,
			.login-box-right-warp-two {
				position: absolute;
				display: block;
				width: inherit;
				height: inherit;
				&::before,
				&::after {
					content: '';
					position: absolute;
					z-index: 1;
				}
			}
			.login-box-right-warp-one {
				&::before {
					filter: hue-rotate(0deg);
					top: 0px;
					left: 0;
					width: 100%;
					height: 3px;
					background: linear-gradient(90deg, transparent, var(--el-color-primary));
					animation: loginLeft 3s linear infinite;
				}
				&::after {
					filter: hue-rotate(60deg);
					top: -100%;
					right: 2px;
					width: 3px;
					height: 100%;
					background: linear-gradient(180deg, transparent, var(--el-color-primary));
					animation: loginTop 3s linear infinite;
					animation-delay: 0.7s;
				}
			}
			.login-box-right-warp-two {
				&::before {
					filter: hue-rotate(120deg);
					bottom: 2px;
					right: -100%;
					width: 100%;
					height: 3px;
					background: linear-gradient(270deg, transparent, var(--el-color-primary));
					animation: loginRight 3s linear infinite;
					animation-delay: 1.4s;
				}
				&::after {
					filter: hue-rotate(300deg);
					bottom: -100%;
					left: 0px;
					width: 3px;
					height: 100%;
					background: linear-gradient(360deg, transparent, var(--el-color-primary));
					animation: loginBottom 3s linear infinite;
					animation-delay: 2.1s;
				}
			}
			.login-box-right-warp-mian {
				display: flex;
				flex-direction: column;
				height: 100%;
				.login-box-right-warp-main-title {
					margin-top: 80px;
					margin-bottom: 30px;
					display: flex;
					align-items: center;
					justify-content: center;
					height: 60px;
					line-height: 60px;
					font-size: 40px;
					text-align: center;
					letter-spacing: 3px;
					font-weight: 800;
					color: #CF0500;
					animation: logoAnimation 0.3s ease;
					animation-delay: 0.3s;
					.xing-box {
						display: inline-block;
						width: 6px;
						height: 24px;
						background: #CF0500;
						margin-right: 14px;
					}
				}
				.login-box-right-warp-main-form {
					flex: 1;
					padding: 0 50px 50px;
					.login-box-content-main-sacn {
						position: absolute;
						top: 0;
						right: 0;
						width: 50px;
						height: 50px;
						overflow: hidden;
						cursor: pointer;
						transition: all ease 0.3s;
						color: var(--el-color-primary);
						&-delta {
							position: absolute;
							width: 35px;
							height: 70px;
							z-index: 2;
							top: 2px;
							right: 21px;
							background: var(--el-color-white);
							transform: rotate(-45deg);
						}
						&:hover {
							opacity: 1;
							transition: all ease 0.3s;
							color: var(--el-color-primary) !important;
						}
						i {
							width: 47px;
							height: 50px;
							display: inline-block;
							font-size: 48px;
							position: absolute;
							right: 1px;
							top: 0px;
						}
					}
				}
			}
		}
	}
}
</style>
