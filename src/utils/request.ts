import axios from "axios";
import { ElMessage } from "element-plus";
let request = axios.create(
    {
        baseURL: '',
        timeout: 5000
    }
);

request.interceptors.request.use((config) => {
    // config.headers
    return config;
})

request.interceptors.response.use((response) => {
    return response.data;
}, (error) => {
    let msg = '';
    let status = error.response.status;
    switch (status) {
        case 403:
            msg = "无权访问"
            break;
        case 500:
            msg = "服务器错误"
            break;
        default:
            msg = '网络出现问题'
            break;
    }

    ElMessage({
        type:'error',
        message:msg
    })

    return Promise.reject(error)
})


export default request;