import { defineStore } from 'pinia';

interface DepositType {
	detail: any | null;
}

export const useDepositStore = defineStore('deposit', {
	state: (): DepositType => ({ detail: useStorage('depositDetail', {}) }),
	actions: {
		save(data: any) {
			this.detail = data;
		},
	},
});
