import type { ProductResponse } from "../models/ProductResponse";

const productJson = import.meta.env.VITE_API_BASE_URL + '/products'

export const getProducts = async (): Promise<ProductResponse> => {
    const response = await fetch(productJson);

    if (!response.ok) {
        throw new Error();
    }

    return response.json();
};