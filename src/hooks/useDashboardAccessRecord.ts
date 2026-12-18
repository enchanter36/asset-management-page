import { onActivated, onBeforeUnmount, onDeactivated, onMounted, ref } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';
import {
	heartbeatDashboardAccessApi,
	leaveDashboardAccessApi,
	leaveDashboardAccessWithKeepaliveApi,
	openDashboardAccessApi,
	type DashboardAccessRequest,
	type DashboardLeaveReason,
} from '/@/api/dashboardAccess';

const HEARTBEAT_INTERVAL = 60 * 1000;

interface DashboardAccessApi {
	open: (data: DashboardAccessRequest) => Promise<void>;
	heartbeat: (data: DashboardAccessRequest) => Promise<void>;
	leave: (data: DashboardAccessRequest & { leaveReason: DashboardLeaveReason }) => Promise<void>;
	leaveWithKeepalive?: (data: DashboardAccessRequest & { leaveReason: DashboardLeaveReason }) => Promise<unknown>;
}

interface UseDashboardAccessRecordOptions {
	pageCode: string;
	heartbeatInterval?: number;
	api?: DashboardAccessApi;
}

const createAccessToken = () => {
	if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
	if (globalThis.crypto?.getRandomValues) {
		const random = Array.from(globalThis.crypto.getRandomValues(new Uint32Array(3)), (value) => value.toString(36)).join('');
		return `${Date.now().toString(36)}-${random}`.slice(0, 64);
	}
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`.slice(0, 64);
};

export const useDashboardAccessRecord = ({ pageCode, heartbeatInterval = HEARTBEAT_INTERVAL, api }: UseDashboardAccessRecordOptions) => {
	const accessApi =
		api ??
		({
			open: openDashboardAccessApi,
			heartbeat: heartbeatDashboardAccessApi,
			leave: leaveDashboardAccessApi,
			leaveWithKeepalive: leaveDashboardAccessWithKeepaliveApi,
		} satisfies DashboardAccessApi);
	const isRecording = ref(false);
	let accessToken: string | null = null;
	let heartbeatTimer: ReturnType<typeof setInterval> | undefined;

	const stopHeartbeat = () => {
		if (!heartbeatTimer) return;
		clearInterval(heartbeatTimer);
		heartbeatTimer = undefined;
		console.log('[驾驶舱访问记录] 停止心跳', { pageCode });
	};

	const sendHeartbeat = () => {
		if (!accessToken) return;
		const request = { visitToken: accessToken };
		console.log('[驾驶舱访问记录] 发送心跳', request);
		void accessApi.heartbeat(request).catch((error) => console.error('[驾驶舱访问记录] 心跳失败', error));
	};

	const enterPage = async () => {
		if (accessToken || document.visibilityState === 'hidden') return;
		const token = createAccessToken();
		accessToken = token;
		isRecording.value = true;
		console.log('[驾驶舱访问记录] 进入页面', { pageCode, visitToken: token });

		try {
			await accessApi.open({ visitToken: token });
			if (accessToken !== token) {
				console.log('[驾驶舱访问记录] 打开记录完成时页面已离开', { pageCode, visitToken: token });
				return;
			}
			console.log('[驾驶舱访问记录] 打开记录成功，启动心跳', { token, pageCode, heartbeatInterval });
			heartbeatTimer = setInterval(sendHeartbeat, heartbeatInterval);
		} catch (error) {
			console.error('[驾驶舱访问记录] 打开记录失败', error);
			if (accessToken !== token) return;
			accessToken = null;
			isRecording.value = false;
		}
	};

	const leavePage = (leaveReason: DashboardLeaveReason = 'pagehide', keepalive = false) => {
		if (!accessToken) return;
		const token = accessToken;
		accessToken = null;
		isRecording.value = false;
		stopHeartbeat();
		const request = { visitToken: token, leaveReason };
		console.log('[驾驶舱访问记录] 离开页面', request);
		if (keepalive && accessApi.leaveWithKeepalive) {
			void accessApi.leaveWithKeepalive(request).catch((error) => console.error('[驾驶舱访问记录] 关闭记录失败', error));
			return;
		}
		void accessApi.leave(request).catch((error) => console.error('[驾驶舱访问记录] 关闭记录失败', error));
	};

	const handlePageVisibilityChange = () => {
		console.log('[驾驶舱访问记录] 页面可见性变化', { pageCode, visibilityState: document.visibilityState });
		if (document.visibilityState === 'hidden') {
			leavePage('pagehide', true);
		} else {
			void enterPage();
		}
	};
	const handlePageHide = () => leavePage('pagehide', true);
	const handleBeforeUnload = () => leavePage('unload', true);

	onMounted(() => {
		void enterPage();
		document.addEventListener('visibilitychange', handlePageVisibilityChange);
		window.addEventListener('pagehide', handlePageHide);
		window.addEventListener('beforeunload', handleBeforeUnload);
	});

	// Vue route and keep-alive changes are also treated as a page-hidden event.
	onBeforeRouteLeave(() => leavePage('navigate'));
	onDeactivated(() => leavePage('navigate'));
	onActivated(() => void enterPage());

	onBeforeUnmount(() => {
		leavePage('navigate');
		document.removeEventListener('visibilitychange', handlePageVisibilityChange);
		window.removeEventListener('pagehide', handlePageHide);
		window.removeEventListener('beforeunload', handleBeforeUnload);
	});

	return {
		isRecording,
		enterPage,
		leavePage,
	};
};
