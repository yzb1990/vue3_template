import { reqLogin } from "@/api";
import type { loginForm } from "@/api/types";
import { constantRoute } from "@/router/routers";
import { defineStore } from "pinia";


let useUserStore = defineStore(
    'User', {
    state: () => {
        return {
            token:localStorage.getItem('TOKEN'),
            menuRoutes: constantRoute, //仓库存储生成菜单需要数组(路由)
            username: '',
            avatar: '',
            //存储当前用户是否包含某一个按钮
            buttons: [],
        }
    },

    actions: {
        async userLogin(data: loginForm) {
            console.log(data)
            // let res = await reqLogin(data)
            // res.code == 200 
            localStorage.setItem("TOKEN",data.username)
        }
    },

    getters: {

    }
}
)

export default useUserStore;