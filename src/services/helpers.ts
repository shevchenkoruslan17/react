export const retriveLocalStorage = <T>(key: string) => { //створює та експортує функцію retriveLocalStorage, яка отримує дані з localStorage
                                                                              //Тут використовується узагальнений тип (Generic) <T>,
                                                                             // функція може працювати з різними типами даних
    const object = localStorage.getItem(key) || ''; //отримує значення з localStorage за переданим ключем
    if (!object) { //перевіряє, чи є значення object порожнім
        return {} as T; //якщо даних у localStorage немає, функція повертає порожній об'єкт {} і повідомляє TypeScript, що цей об'єкт потрібно вважати типом T
    }
    const parse = JSON.parse(object); //перетворює JSON-рядок, отриманий із localStorage, назад у JavaScript-об'єкт
    return parse as T; //вказує TypeScript, що він має тип T

}