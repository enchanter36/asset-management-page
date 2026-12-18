<template>
	<el-form size="large" class="login-content-form">
		<el-form-item class="login-animation1">
			<el-input text placeholder="请输入用户名" v-model="state.ruleForm.account" clearable autocomplete="off" class="input-box">
				<template #prefix>
					<el-icon class="el-input__icon"><img :src="userimg" alt="" class="img-item" /></el-icon>
				</template>
			</el-input>
		</el-form-item>
		<el-form-item class="login-animation2">
			<el-input
				:type="state.isShowPassword ? 'text' : 'password'"
				placeholder="请输入密码"
				v-model="state.ruleForm.password"
				autocomplete="off"
				class="input-box"
			>
				<template #prefix>
					<el-icon class="el-input__icon"><img :src="passwoderImg" alt="" class="img-item" /></el-icon>
				</template>
				<template #suffix>
					<i
						class="iconfont el-input__icon login-content-password"
						:class="state.isShowPassword ? 'icon-xianshimima' : 'icon-yincangmima'"
						@click="state.isShowPassword = !state.isShowPassword"
					>
					</i>
				</template>
			</el-input>
		</el-form-item>
		<el-checkbox class="login-animation2" v-model="state.rem" label="记住密码" />
		<el-form-item class="login-animation4">
			<el-button class="login-content-submit" round v-waves @click="onSignIn" :loading="state.loading.signIn">
				<span>{{ $t('message.account.accountBtnText') }}</span>
			</el-button>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts" name="loginAccount">
import { reactive, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { useI18n } from 'vue-i18n';
import Cookies from 'js-cookie';
import { storeToRefs } from 'pinia';
import { useThemeConfig } from '/@/stores/themeConfig';
import { initFrontEndControlRoutes } from '/@/router/frontEnd';
import { initBackEndControlRoutes } from '/@/router/backEnd';
import { Session, Local } from '/@/utils/storage';
import { formatAxis } from '/@/utils/formatTime';
// import { NextLoading } from '/@/utils/loading';
import { login, userInformation } from '/@/api/login';
import userimg from '/@/assets/user.png';
import passwoderImg from '/@/assets/passwoder.png';
import { stat } from 'fs';
// 定义变量内容
const { t } = useI18n();
const storesThemeConfig = useThemeConfig();
const { themeConfig } = storeToRefs(storesThemeConfig);
const route = useRoute();
const router = useRouter();
const state = reactive({
	rem: false,
	isShowPassword: false,
	ruleForm: {
		account: '',
		password: '',
	},
	loading: {
		signIn: false,
	},
});

if (Local.get('user')) {
	Object.assign(state.ruleForm, Local.get('user'));
	state.rem = Local.get('user').rem;
}

// 时间获取
const currentTime = computed(() => {
	return formatAxis(new Date());
});
// 登录
const onSignIn = async () => {
	state.loading.signIn = true;
	const accessToken = '9YXsaot9iH3y8AFa0itJr99hyXSwmhcfcJ+iRGHIT0s=';
	try {
		const data = await login(state.ruleForm, accessToken);
		Cookies.set('userName', state.ruleForm.account);
		Local.set('token', data.data);
		Local.set('user', Object.assign(state.rem ? state.ruleForm : {}, { rem: state.rem }));
		if (data.success == true) {
			getUserInformation();
		}
		if (!themeConfig.value.isRequestRoutes) {
			// 前端控制路由，2、请注意执行顺序
			const isNoPower = await initFrontEndControlRoutes();
			signInSuccess(isNoPower);
		} else {
			const isNoPower = await initBackEndControlRoutes();
			signInSuccess(isNoPower);
		}
	} catch {
		state.loading.signIn = false;
	}
};
// 登录成功后的跳转
const signInSuccess = (isNoPower: boolean | undefined) => {
	if (isNoPower) {
		ElMessage.warning('抱歉，您没有登录权限');
		Session.clear();
	} else {
		// 初始化登录成功时间问候语
		let currentTimeInfo = currentTime.value;
		// 登录成功，跳到转首页
		// 如果是复制粘贴的路径，非首页/登录页，那么登录成功后重定向到对应的路径中
		if (route.query?.redirect) {
			router.push({
				path: <string>route.query?.redirect,
				query: Object.keys(<string>route.query?.params).length > 0 ? JSON.parse(<string>route.query?.params) : '',
			});
		} else {
			router.push('/');
		}
		// 登录成功提示
		const signInText = t('message.signInText');
		ElMessage.success(`${currentTimeInfo}，${signInText}`);
		// 添加 loading，防止第一次进入界面时出现短暂空白
		// NextLoading.start();
	}
	state.loading.signIn = false;
};
const getUserInformation = async () => {
	const data = await userInformation();
	if (data.success == true) {
		Local.set('userInfo', data.data);
	}
};
</script>

<style scoped lang="scss">
:deep(.el-form-item--large) {
	margin-bottom: 40px !important;
}
// :deep(.input-box .el-input__inner) {
// 	// background: #F7F8F8 !important;
// 	border: none !important;
// }
// /deep/ .input-box .el-input__inner {
// 	border: none !important;
// }
.img-item {
	width: 16px;
	height: 16px;
}
.login-content-form {
	margin-top: 20px;
	@for $i from 1 through 4 {
		.login-animation#{$i} {
			opacity: 0;
			animation-name: error-num;
			animation-duration: 0.5s;
			animation-fill-mode: forwards;
			animation-delay: calc($i/10) + s;
		}
	}
	.login-content-password {
		display: inline-block;
		width: 20px;
		cursor: pointer;
		&:hover {
			color: #909399;
		}
	}
	.login-content-code {
		width: 100%;
		padding: 0;
		font-weight: bold;
		letter-spacing: 5px;
	}
	.login-content-submit {
		border: none;
		width: 100%;
		letter-spacing: 2px;
		font-weight: 600;
		margin-top: 15px;
		font-size: 20px;
		// width: 426px;
		height: 48px;
		background: linear-gradient(270deg, #c71414 0%, #ff0005 100%);
		border-radius: 30px;
		color: #ffffff;
	}
}
</style>
