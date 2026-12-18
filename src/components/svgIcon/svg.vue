<template>
	<svg :class="svgClass" v-bind="$attrs" :style="{ fontSize: size }">
		<use :href="iconName"></use>
	</svg>
</template>

<script setup lang="ts">
import { computed } from 'vue';
const props = defineProps({
	name: {
		type: String,
		required: true,
	},
	size: {
		type: Number,
	},
});
const iconName = computed(() => `#icon-${props.name}`);
const svgClass = computed(() => {
	if (props.name) return `svg-icon icon-${props.name}`;
	return 'svg-icon';
});
</script>

<style scoped>
.svg-icon {
	width: 20px;
	height: 20px;
	vertical-align: middle;
}
</style>
