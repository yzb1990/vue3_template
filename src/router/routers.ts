import Home from '@/components/Home.vue'
import About from '@/components/About.vue'
import News from '@/components/News.vue'
import Login from '@/views/login/index.vue'
export const constantRoute = [
    {
        path: '/home',
        component: Home,
        name: 'home'
    },
    {
        path: '/about',
        component: About
    },
    {
        path: '/news',
        component: News
    },
    {
        path: '/login',
        component: Login,
        name: 'login'
    },
    {
        path: '/404',
        component: Login,
        name: '404'
    },

    {
        path: '/:pathMatch(.*)*',
        redirect: '/404',
        name: 'Any'
    },
]