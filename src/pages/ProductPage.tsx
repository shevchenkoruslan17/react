import { useEffect, useState } from "react";
import type { Product} from "../models/Product.ts";
import { getProducts} from "../services/api.services.ts";

const limit = 10;

export const ProductsPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [page, setPage] = useState(1);

    useEffect(() => {
        getProducts(page, limit)
            .then(setProducts)
            .catch(console.error);
    }, [page]);

    return (
        <div>
            <h1>Products</h1>

            {products.map((product) => (
                <div key={product.id}>
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        width="150"
                    />

                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <p>Price: ${product.price}</p>
                </div>
            ))}

            <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
            >
                Назад
            </button>

            <span> Сторінка {page} </span>

            <button
                onClick={() => setPage(page + 1)}
            >
                Вперед
            </button>
        </div>
    );
};