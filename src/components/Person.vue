<template>
    <div>
        <h2>一辆{{ car.brand }}车，价值{{ car.price }}</h2>
        <button @click="changePrice">修改价格</button>
    </div>
</template>
<script lang="ts" setup>
    import {ref} from 'vue'

    let car = ref({brand:'奔驰',price:100})

    function changePrice(){
        car.value.price+=10
    }

</script>

