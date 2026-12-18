import { defineStore } from 'pinia';

interface FeeType {
	detail: any | null;
}

export const useFeeStore = defineStore('fee', {
	state: (): FeeType => ({ detail: useStorage('feeDetail', {}) }),
	actions: {
		save(data: any) {
			this.detail = data;
		},
	},
});
