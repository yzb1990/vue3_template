<template>
    <div class="login_container">
        <h1>
            登录路由
        </h1>
        <el-row>
            <el-col :span="12" :xs="0" />
            <el-col :span="12" :xs="24">
                
                <el-form class="login_form" :model="loginForm" :rules="rules" ref='loginForms'>
                    <h1>Hello</h1>
                    <h1>登录页面</h1>
                    <el-form-item prop="username">
                        <el-input :prefix-icon="User" v-model="loginForm.username" style="width: 440px"
                            placeholder="Please input username" />
                    </el-form-item>
                    <el-form-item prop="password">
                        <el-input :prefix-icon="Lock" v-model="loginForm.password" style="width: 440px" type="password"
                            placeholder="Please input password" show-password />
                    </el-form-item>
                    <el-button :loading="loading" type="primary" style="width: 440px" plain
                        @click="login">登录</el-button>
                </el-form>

            </el-col>
        </el-row>
    </div>
</template>

<script setup lang="ts">
import useUserStore from '@/store/modules/user';
import { User, Lock } from '@element-plus/icons-vue'
import { ElNotification } from 'element-plus';

import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router';
let loginForm = reactive({ username: '', password: '' })
let userStore = useUserStore();
let $router = useRouter()

let loading = ref(false)
let loginForms = ref();

const rules = {
    username:[
        { required: true, message: 'Please input Activity name', trigger: 'blur' },
    ],
    password:[
    {    min: 3, max: 5, message: 'Length should be 3 to 5', trigger: 'blur' },
    ]
}

const getTime = () => {
    let msg = ''
    let hours = new Date().getHours();
    console.log(hours)
}



const login = async () => {
    console.log('123')
    let res =  await loginForms.value.validate()
    console.log(res)
    
    try {
        await userStore.userLogin(loginForm)
        $router.push('/')
        ElNotification(
            {
                type: 'success',
                message: '登录成功'
            }
        )
    } catch (error) {
        ElNotification(
            {
                type: 'error',
                message: '登录失败'
            }
        )
    } finally {
        loading.value = false
    }

}
</script>

<style scoped lang="scss">
.login_container {
    width: 100%;
    height: 100vh;
}
</style>