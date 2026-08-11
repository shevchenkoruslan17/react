import type { Product } from "../models/Product";

export const getProducts = async (
    page: number,
    limit: number
): Promise<Product[]> => {
    const skip = (page - 1) * limit;

    const response = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
    );

    const data = await response.json();

    return data.products;
};