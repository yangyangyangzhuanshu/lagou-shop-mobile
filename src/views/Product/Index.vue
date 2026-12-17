<template>
产品页面
</template>

<script setup>
const { productId } = defineProps({
  productId: {
    type: String,
    required: true
  }
})
console.log(productId);
</script>

<style lang='scss'>

</style>
