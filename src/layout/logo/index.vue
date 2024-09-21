<template>
    <div class="logo">
        <svg-icon name="my" color='pink' size='100px'></svg-icon>
        <p>{{ setting.title }}</p>
    </div>
</template>

<script setup lang="ts">
import setting from '@/setting';

</script>
<style scoped lang="scss">

.logo {
    width: 100%;
    height: 50px;
    color: wheat;
    display: flex;
    align-items: center;
    padding: 20px;
    img{
        width: 40px;
        height: 40px;
    }
    p{
        font-size: 20px;
        margin-left: 10px;
    }
}

</style>