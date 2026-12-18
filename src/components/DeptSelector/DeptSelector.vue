<template>
	<el-form :class="direction == 'row' ? 'fs' : 'pd10'" :label-position="direction == 'row' ? 'left' : 'top'" label-width="auto">
		<el-form-item v-if="level <= 2" :label="direction == 'row' ? '' : '选择战区'">
			<el-select
				:class="direction == 'row' ? 'w120px' : level <= 2 && !org1 ? '' : 'mb-20px'"
				v-model="org1"
				clearable
				:placeholder="(firstPlaceHolder&&level<=2)?firstPlaceHolder:'选择战区'"
				filterable
				@change="orgChange1"
			>
				<el-option v-for="item in orgOption1" :key="item.id" :label="item.deptName" :value="item.id" />
			</el-select>
		</el-form-item>
		<el-form-item v-if="(level <= 2 && org1) || level == 3" :label="direction == 'row' ? '' : '选择大区'">
			<el-select
				:class="direction == 'row' ? 'w120px' : level <= 2 && org1 && !org2 ? '' : 'mb-20px'"
				v-model="org2"
				clearable
        :placeholder="(firstPlaceHolder&&level == 3)?firstPlaceHolder:'选择大区'"
				filterable
				@change="orgChange2"
			>
				<el-option v-for="item in orgOption2" :key="item.id" :label="item.deptName" :value="item.id" />
			</el-select>
		</el-form-item>
		<el-form-item v-if="org2 || level == 4" :label="direction == 'row' ? '' : '选择营业部'">
			<el-select
				:class="direction == 'row' ? 'w120px' : (org2 || level == 4) && !org3 ? '' : 'mb-20px'"
				v-model="org3"
				clearable
        :placeholder="(firstPlaceHolder&&level == 4)?firstPlaceHolder:'选择营业部'"
				filterable
				@change="orgChange3"
			>
				<el-option v-for="item in orgOption3" :key="item.id" :label="item.deptName" :value="item.id" />
			</el-select>
		</el-form-item>
		<el-form-item v-if="org3 || level == 5" :label="direction == 'row' ? '' : '选择营业所'">
			<el-select
				:class="direction == 'row' ? 'w120px' : (org3 || level == 5) && !org4 ? '' : 'mb-20px'"
				v-model="org4"
				clearable
        :placeholder="(firstPlaceHolder&&level == 5)?firstPlaceHolder:'选择营业所'"
				filterable
				@change="orgChange4"
			>
				<el-option v-for="item in orgOption4" :key="item.id" :label="item.deptName" :value="item.id" />
			</el-select>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { configControllerGetSubdivision } from '/@/api/assetList';

// 接收v-model参数
const props = defineProps({
	modelValue: {
		type: [Number, String] as PropType<number | string | null>,
		required: true,
	},
	level: {
		type: Number,
		required: true,
	},
	initialOrgId: {
		type: Number,
		required: true,
	},
	direction: {
		type: String,
		default: 'column',
	},
  firstPlaceHolder:{
    type: String,
    default:null
  }
});

watch(
	() => props.modelValue,
	(n: number | null) => {
		if (!n) {
			org1.value = null;
			org2.value = null;
			org3.value = null;
			org4.value = null;
		}
	}
);

const emit = defineEmits(['update:modelValue', 'change']);

const org1 = ref<number | null>(null);
const org2 = ref<number | null>(null);
const org3 = ref<number | null>(null);
const org4 = ref<number | null>(null);
const orgOption1 = ref<any>([]);
const orgOption2 = ref<any>([]);
const orgOption3 = ref<any>([]);
const orgOption4 = ref<any>([]);

const fetchOrgOptions = async (parentId: number | null) => {
	// 通过接口获取下一级组织选项
	// 这里假设一个接口 getOrgOptions(level: number, parentId: number | null)
	let arr: any = [];
	await configControllerGetSubdivision({ id: parentId }).then((res) => {
		if (res.success) {
			arr = res.data;
		}
	});
	return arr;
};

const initializeOptions = async () => {
	let option: any = [];
	option = await fetchOrgOptions(props.initialOrgId);
	console.log('pro', props.level, option);

	if (props.level <= 2) {
		orgOption1.value = option;
	} else if (props.level == 3) {
		orgOption2.value = option;
	} else if (props.level == 4) {
		orgOption3.value = option;
	} else if (props.level == 5) {
		orgOption4.value = option;
	}
};

const orgChange1 = async (val: number | null) => {
	org2.value = null;
	org3.value = null;
	org4.value = null;
	if (val) {
		orgOption2.value = await fetchOrgOptions(val);
	}
	emitUpdate();
};

const orgChange2 = async (val: number | null) => {
	org3.value = null;
	org4.value = null;
	console.log(val);
	if (val) {
		orgOption3.value = await fetchOrgOptions(val);
	}
	emitUpdate();
};

const orgChange3 = async (val: number | null) => {
	org4.value = null;
	if (val) {
		orgOption4.value = await fetchOrgOptions(val);
	}
	emitUpdate();
};

const orgChange4 = (val: number | null) => {
	emitUpdate();
};

const emitUpdate = () => {
	// 找到最后一个被选中的组织ID
	let finalId = org4.value || org3.value || org2.value || org1.value;
	emit('update:modelValue', finalId);
	let obj = null;
	if (org4.value) {
		obj = {
			condition: { level: props.level, org1: org1.value, org2: org2.value, org3: org3.value, org4: org4.value },
			label: orgOption4.value.filter((i: any) => i.id == org4.value)[0].deptName,
			value: org4.value,
		};
	} else if (org3.value) {
		obj = {
			condition: { level: props.level, org1: org1.value, org2: org2.value, org3: org3.value, org4: org4.value },
			label: orgOption3.value.filter((i: any) => i.id == org3.value)[0].deptName,
			value: org3.value,
		};
	} else if (org2.value) {
		obj = {
			condition: { level: props.level, org1: org1.value, org2: org2.value, org3: org3.value, org4: org4.value },
			label: orgOption2.value.filter((i: any) => i.id == org2.value)[0].deptName,
			value: org2.value,
		};
	} else if (org1.value) {
		obj = {
			condition: { level: props.level, org1: org1.value, org2: org2.value, org3: org3.value, org4: org4.value },
			label: orgOption1.value.filter((i: any) => i.id == org1.value)[0].deptName,
			value: org1.value,
		};
	}
	emit('change', obj);
};
watch(
  () => props.initialOrgId,
  async (newVal, oldVal) => {
    // 新旧值不同、不为空才重新初始化
    if (newVal !== oldVal && newVal != null) {
      await initializeOptions();
    }
  }
)
onMounted(() => {
	// initializeOptions();
});
</script>

<style scoped lang="scss">
.fs {
	display: flex;
	justify-content: flex-start;
	align-items: center;
	display: inline-block;
}
.w120px {
	width: 140px;
	margin-left: 10px;
	margin-bottom: 0 !important;
}
:deep(.el-form-item--large) {
	margin-bottom: 0 !important;
}
:deep(.el-form-item) {
	margin-bottom: 0 !important;
}
.pd10 {
	display: inline-block;
  width: 100%;
  margin: 0 !important;
  margin-bottom: 15px !important;
}
</style>
