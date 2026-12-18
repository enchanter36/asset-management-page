import request from '/@/utils/request';
import { Local } from '/@/utils/storage';

export interface DashboardAccessRequest {
	visitToken: string;
}

export type DashboardLeaveReason = 'navigate' | 'pagehide' | 'unload';

export interface DashboardLeaveRequest extends DashboardAccessRequest {
	leaveReason: DashboardLeaveReason;
}

export interface DashboardAccessDurationParams {
	deptId?: number;
	pageNum: number;
	pageSize: number;
	roleId?: number;
	statDate?: string;
}

const getApiBaseUrl = () => (import.meta.env.VITE_NODE_ENV === 'development' ? '/api' : import.meta.env.VITE_API_URL).replace(/\/$/, '');

export const openDashboardAccessApi = (data: DashboardAccessRequest) => request.post('/data-screen/access-record/open', data, { loading: true });

export const heartbeatDashboardAccessApi = (data: DashboardAccessRequest) => request.post('/data-screen/access-record/heartbeat', data, { loading: true });

export const leaveDashboardAccessApi = (data: DashboardLeaveRequest) => request.post('/data-screen/access-record/leave', data, { loading: true });

export const leaveDashboardAccessWithKeepaliveApi = (data: DashboardLeaveRequest) => {
	const accessToken = Local.get('token');
	return fetch(`${getApiBaseUrl()}/data-screen/access-record/leave`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			...(accessToken ? { 'access-token': String(accessToken) } : {}),
		},
		body: JSON.stringify(data),
		keepalive: true,
	});
};

export const fetchDashboardAccessDurationPageApi = (data: DashboardAccessDurationParams) => request.post('/data-screen/access-duration/page', data, { loading: true });

export const exportDashboardAccessDurationApi = (data: DashboardAccessDurationParams) =>
	request.post('/data-screen/access-duration/export', data, { responseType: 'blob', loading: true });
