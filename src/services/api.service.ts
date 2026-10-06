const baseUrl = 'https://jsonplaceholder.typicode.com';
// Зберігаємо базову адресу API в окремій константі.
// Завдяки цьому не потрібно повторювати повну адресу
// під час виконання кожного HTTP-запиту.

// Старий варіант сервісу для отримання користувачів.
// Залишений як приклад прямого використання fetch.

export const getAll = async <T>(endpoint: string) => {
    // Створюємо та експортуємо універсальну асинхронну функцію getAll().
    // export дозволяє використовувати цю функцію в інших файлах.
    // async означає, що функція працює асинхронно
    // та повертає Promise.
    // <T> — generic TypeScript, який дозволяє вказати тип
    // даних, які ми очікуємо отримати від API.
    // endpoint — параметр функції з адресою конкретного ресурсу API.
    // Наприклад: '/users' або '/posts'.

    const responseResult = await fetch(`${baseUrl}${endpoint}`)
        // fetch() виконує HTTP-запит до API.
        // Тут baseUrl та endpoint об'єднуються в повну адресу запиту.

        .then((response: Response) => response.json());
        // Після отримання відповіді виконується .then().
        // response — об'єкт HTTP-відповіді сервера.
        // response.json() перетворює JSON-відповідь сервера
        // на JavaScript-значення.

    return responseResult as T;
    // Повертаємо отримані дані з функції.
    // "as T" — TypeScript type assertion.
    // Він повідомляє TypeScript, що отримані дані потрібно
    // розглядати як тип T.
}
