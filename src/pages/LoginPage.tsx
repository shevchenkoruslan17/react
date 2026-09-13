import {useEffect} from "react"; //імпортує хук useEffect з бібліотеки React.
import {login} from "../services/api.service.ts";  //імпортує функцію login із файлу api.service.ts

export const LoginPage = () => {  //створює функціональний React-компонент LoginPage та експортує його
    useEffect(() => {
        login({ //викликає функцію login і передає їй об'єкт із даними для авторизації
            username: 'emilys',
            password: 'emilyspass',
            expiresInMins: 1
        });
    }, []);

    return (
        <>
            login Page
        </>
    );
};

//При відкритті LoginPage автоматично викликається login(), якому передаються тестові облікові дані.
// Після цього API має виконати авторизацію та, залежно від реалізації login, отримати токен для подальшої роботи із захищеними ресурсами.