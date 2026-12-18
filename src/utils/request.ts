import axios, { AxiosInstance } from 'axios';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Local } from '/@/utils/storage';
import qs from 'qs';
import { useDebounceFn } from '@vueuse/core';
import pinia from '/@/stores/index';
import { loadingStore } from '/@/stores/loading';
import noMessageApiList from '/@/utils/noMessageApiList';

const loading = loadingStore(pinia);
// 配置新建一个 axios 实例
const service: AxiosInstance = axios.create({
	baseURL: import.meta.env.VITE_NODE_ENV === 'development' ? '/api' : import.meta.env.VITE_API_URL,
	timeout: 120000,
	// headers: { 'Content-Type': 'application/json' },
	paramsSerializer: {
		serialize(params) {
			return qs.stringify(params, { allowDots: true });
		},
	},
});
function startLoading() {
	// 使用Element loading-start 方法
	loading.showLoading();
}

function endLoading() {
	// 使用Element loading-close 方法
	loading.hideLoading();
}
let needLoadingRequestCount = 0;
export function showFullScreenLoading() {
	if (needLoadingRequestCount === 0) {
		startLoading();
	}
	needLoadingRequestCount++;
}

export function tryHideFullScreenLoading() {
	if (needLoadingRequestCount <= 0) return;
	needLoadingRequestCount--;
	if (needLoadingRequestCount === 0) {
		// 关闭loading
		setTimeout(function () {
			hideLoading();
		}, 200);
	}
}

// 防抖：将 600ms 间隔内的关闭 loading 便合并为一次。防止连续请求时， loading闪烁的问题。
var hideLoading = useDebounceFn(() => {
	endLoading();
}, 600);

// 添加请求拦截器
service.interceptors.request.use(
	(config) => {
		// 在发送请求之前做些什么 token
		if (Local.get('token')) {
			config.headers!['access-token'] = `${Local.get('token')}`;
			if (!config.loading) {
				showFullScreenLoading();
			}
		}
		// console.log(import.meta.env.VITE_NODE_ENV, 'env', import.meta.env.VITE_API_URL);
		return config;
	},
	(error) => {
		// 对请求错误做些什么
		tryHideFullScreenLoading();
		return Promise.reject(error);
	}
);

// 添加响应拦截器
service.interceptors.response.use(
	(response) => {
		// 对响应数据做点什么
		const res = response.data;
		const config = response.config;
		// console.log('config', config);
		if (res.status === 200 || response.headers['content-type'] === 'application/octet-stream') {
			tryHideFullScreenLoading();
			return res;
		}
		if (response.status && res.code !== '000000') {
			// `token` 过期或者账号已在别处登录
			if (res.code === 401 || res.code === 4001) {
				Local.clear(); // 清除浏览器全部临时缓存
				window.location.href = '/asset-page/'; // 去登录页
				ElMessageBox.alert('你已被登出，请重新登录', '提示', {})
					.then(() => {})
					.catch(() => {});
			} else {
				if (res.code === '-1' && response.request.responseURL.includes('warehouse/manage/edit')) {
					tryHideFullScreenLoading();
					return res;
				}
				if (!noMessageApiList.includes(config.url)) {
					if (res.message) ElMessage.error(res.message);
				}

				// return res;
			}
			tryHideFullScreenLoading();
			// return Promise.reject(service.interceptors.response);
			return Promise.reject(response.data);
		} else {
			tryHideFullScreenLoading();
			return res;
		}
	},
	(error) => {
		tryHideFullScreenLoading();
		// 对响应错误做点什么
		if (error.config.url === '/dealer-list/deposit-clear') {
			ElMessage({
				message: '正在处理中，请耐心等待',
				type: 'info',
				duration: 5000,
			});
		} else if (error.message.indexOf('timeout') != -1) {
			ElMessage.error('网络超时');
		} else if (error.message == 'Network Error') {
			ElMessage.error('网络连接错误');
		} else if (error.response.data?.code === 401) {
			ElMessage.error(error.response.data?.message);
			Local.clear(); // 清除浏览器全部临时缓存
			window.location.href = '/asset-page/'; // 去登录页
		} else {
			if (error.request.responseType === 'blob') {
				const reader = new FileReader();
				reader.onload = (result: any) => {
					ElMessage.error(result.target.result);
				};
				reader.readAsText(error.response?.data);
			} else {
				if (error.response.data) ElMessage.error(error.response.data?.message);
			}
		}
		return Promise.reject(error);
	}
);

// 导出 axios 实例
export default service;
