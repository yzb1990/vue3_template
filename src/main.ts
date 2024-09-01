// import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
// 本地SVG图标
import 'virtual:svg-icons-register'
import svgIcon from "@/components/svgIcons/index.vue"
 
const app = createApp(App)
app.component('svgIcon',svgIcon)
app.use(ElementPlus, {
    locale: zhCn,
  })
app.use(router)
app.mount('#app')
