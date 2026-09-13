import {useEffect} from "react"; //імпортує хук useEffect з бібліотеки React
import {loadAuthProducts, refresh} from "../services/api.service.ts"; //імпортує дві функції з файлу api.service.ts

export const AuthResourcesPage = () => {  //створює функціональний компонент AuthResourcesPage та експортує його

    useEffect(() => { //запускає useEffect
        loadAuthProducts().then(products => {//викликає функцію loadAuthProducts(), яка повертає Promise.
                                                      //Після успішного виконання запиту спрацьовує .then() і в змінну products потрапляють отримані товари.
            console.log(products)//виводить отримані товари в консоль браузера
        }).catch(reason => {
            console.log(reason);//містить інформацію про причину помилки
            refresh()//намагається оновити токен авторизаці
                .then(() => loadAuthProducts())//після успішного виконання refresh() повторно викликає loadAuthProducts()
                .then(value => console.log(value))//перевірити, чи вдалося отримати ресурси після оновлення токена.
        })

    }, []);

    return (
        <>
            AuthResourcesPage
        </>//відображає текст AuthResourcesPage на сторінці.
    );
};