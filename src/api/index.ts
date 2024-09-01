import request from "@/utils/request";
import type { loginForm } from "./types";

enum API {
    LOGIN_URL = '/user/login',
    USER_INFO = '/user/info',

}

export const reqLogin = (data: loginForm) => request.post(API.LOGIN_URL, data);