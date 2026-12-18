<template>
	<div class="bg">
		<div class="bg-z">
			<slot />
		</div>
	</div>
</template>
<style lang="scss" scoped>
.bg {
	margin: 16px;
	// background: #ffffff;
	border-radius: 10px;
	color: #333;
	.bg-z {
		// padding: 16px 20px;
	}
}
</style>
