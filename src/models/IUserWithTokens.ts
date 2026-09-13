export interface IUserWithTokens {  //це TypeScript-інтерфейс, який описує структуру об'єкта товару, що приходить з API.
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    gender: string;
    image: string;
    accessToken: string;
    refreshToken: string;
}