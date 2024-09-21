<template>
    <div class="layout_container">
        <div class="layout_slider">
            <Logo></Logo>
            <el-scrollbar class="scrollbar">
                <el-menu :collapse="LayOutSettingStore.fold ? true : false" :default-active="$route.path"
                    background-color="#001529" text-color="white" active-text-color="yellowgreen">
                    <!--根据路由动态生成菜单-->
                    <Menu :menuList="userStore.menuRoutes"></Menu>
                </el-menu>
            </el-scrollbar>
        </div>


        <div class="layout_tabbar">
        </div>

        <div class="layout_main">789</div>
    </div>
</template>

<script setup lang="ts">
import Logo from '@/layout/logo/index.vue'
import useUserStore from '@/store/modules/user';
import useLayOutSettingStore from '@/store/modules/setting';
let LayOutSettingStore = useLayOutSettingStore();
let userStore = useUserStore();
import Menu from './menu/index.vue'
</script>

<style scoped lang="scss">
.layout_container {
    width: 100%;
    height: 100vh;
    background: red;

    .layout_slider {
        color: white;
        width: 260px;
        height: 100vh;
        background: #001529;
        transition: all 0.3s;

        .scrollbar {
            width: 100%;
            height: calc(100vh - 50px);

            .el-menu {
                border-right: none;
            }
        }

    }

    .layout_tabbar {
        position: fixed;
        width: calc(100% - 260px);
        height: 50px;
        top: 0px;
        left: 260px;
        transition: all 0.3s;

        &.fold {
            width: calc(100vw - 50px);
            left: 50px;
        }
    }

    .layout_main {
        position: absolute;
        width: calc(100% - 260px);
        height: calc(100vh - 50px);
        left: 260px;
        top: 50px;
        padding: 20px;
        overflow: auto;
        transition: all 0.3s;

        &.fold {
            width: calc(100vw - 50px);
            left: 50px;
        }
    }
}
</style>