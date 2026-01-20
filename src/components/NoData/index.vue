<template>
  <div class="no-data">
    <img src="@/assets/no_data.png" alt="">
    <p>暂无数据</p>
  </div>
</template>

<script setup>

</script>

<style scoped lang="scss">
.no-data{
  width: 240px;
  height: 240px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  p{
    font-size: 20px;
    font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 2.0-400;
    font-weight: 400;
    color: #111317;
    line-height: 18px;
    position: absolute;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>