const baseUrl = 'https://jsonplaceholder.typicode.com';
// Зберігаємо базову адресу API в окремій константі.
// Щоб не писати повну адресу в кожному запиті.

// export const userService = {
//     getAllUsers: async (): Promise<IUser[]> => {
//         const users = await fetch(baseUrl + '/users')
//             .then(value => value.json());
//         console.log(users);
//         return users;
//     }
// }
// const postService = {}
// const commentService = {}

export const getAll = async <T>(endpoint: string) => {
    // Створюємо та експортуємо універсальну асинхронну функцію getAll().
    // export означає, що її можна імпортувати в інших файлах.
    // async означає, що функція працює асинхронно і повертає Promise.
    // <T> — це GENERIC.
    // endpoint — параметр функції.
    // Він містить частину URL після baseUrl.

    const responseResult = await fetch(`${baseUrl}${endpoint}`)
        // fetch() виконує HTTP-запит.

        .then((response: Response) => response.json());
    // .then() виконається після того як fetch отримає HTTP-відповідь.
    // response об'єкт відповіді сервера.

    return responseResult as T;
    // Повертаємо отримані дані з функції.
    // "as T" — це TypeScript type assertion.

}