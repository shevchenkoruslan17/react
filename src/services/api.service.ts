import axios from 'axios'; //імпортує бібліотеку axios
import type {IUserWithTokens} from "../models/IUserWithTokens.ts"; //імпортує IUserWithTokens
import type {IProduct} from "../models/IProduct.ts"; //імпортує інтерфейс IProduct
import type {IProductsResponseModelType} from "../models/IProductsResponseModelType.ts"; //імпортує тип відповіді API зі списком товарів.
import {retriveLocalStorage} from "./helpers.ts"; //імпортує функцію retriveLocalStorage з helpers.ts
import type {ITokenPair} from "../models/ITokenPair.ts"; //імпортує ITokenPair

type LoginData = { //описує, які дані потрібно передати функції login().
    username: string;
    password: string;
    expiresInMins: number
}

const axiosInstance = axios.create({ //створює окремий екземпляр axios, один раз створюємо налаштований
                                                 // екземпляр і використовуємо його для всіх запитів цього сервісу.
    baseURL: 'https://dummyjson.com/auth',// базова адреса API
    headers: {}
});


axiosInstance.interceptors.request.use((requestObject) => { //створює request interceptor для axios
    if (requestObject.method?.toUpperCase() === 'GET') {
        requestObject.headers.Authorization = 'Bearer ' + retriveLocalStorage<IUserWithTokens>('user').accessToken
    }
    return requestObject;

})


export const login = async ({username, password, expiresInMins}: LoginData): Promise<IUserWithTokens> => {  //створює та експортує асинхронну функцію login

    const {data: userWithTokens} = await axiosInstance.post<IUserWithTokens>('/login', {username, password, expiresInMins}); //відправляє POST-запит на /login
    console.log(userWithTokens);
    localStorage.setItem('user', JSON.stringify(userWithTokens)); //зберігає дані авторизованого користувача в localStorage
    return userWithTokens;
}

export const loadAuthProducts = async (): Promise<IProduct[]> => { //створює та експортує асинхронну функцію для отримання захищених товарів
    const {data: {products}} = await axiosInstance.get<IProductsResponseModelType>('/products'); //відправляє GET-запит на /products і дістає з відповіді поле products

    return products
}


export const refresh = async () => { //створює та експортує асинхронну функцію refresh
                                                                   //функція використовується для оновлення access token, коли старий токен більше не дійсний
    const iUserWithTokens = retriveLocalStorage<IUserWithTokens>('user'); // отримує з localStorage дані користувача разом із його токенами
    const {data: {accessToken, refreshToken}} = await axiosInstance.post<ITokenPair>('/refresh', { // відправляє POST-запит на /refresh для отримання нових токенів
        refreshToken: iUserWithTokens.refreshToken, //передає старий refreshToken до API
        expiresInMin: 1 //передає API час життя нового токена — 1 хвилина
    });
    iUserWithTokens.accessToken = accessToken; //замінює старий access token на новий
    iUserWithTokens.refreshToken = refreshToken; //замінює старий refresh token на новий
    localStorage.setItem('user', JSON.stringify(iUserWithTokens)); //зберігає оновлені дані користувача та нові токени в localStorage

}

//login() відповідає за авторизацію, loadAuthProducts() — за отримання захищених товарів,
// refresh() — за оновлення токенів, а interceptor автоматично додає access token до GET-запитів.