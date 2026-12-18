export const getNameList = function getNameList(Status: any) {
	return Object.keys(Status);
};

// 方法 2: 获取值数组
export const getValueList = function getValueList(Status: any) {
	return Object.values(Status);
};

// 方法 3: 获取option数组
export const getOptionList = function getOptionList(Status: any) {
	return Object.keys(Status)
		.filter((key) => isNaN(Number(key))) // 过滤掉数字键
		.map((label) => ({ label, value: Status[label] as number }));
};
