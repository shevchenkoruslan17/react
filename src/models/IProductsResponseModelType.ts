import type {IProduct} from "./IProduct"; //імпортує тип IProduct з файлу IProduct.ts

export type IProductsResponseModelType = { //це TypeScript-інтерфейс, який описує структуру об'єкта товару, що приходить з API.
    total: number;
    skip: number;
    limit: number;
    products: IProduct[]

}