import { useEffect, useState } from "react";
import type { Product } from "../../models/Product.ts";
import { getProducts } from "../../services/ProductServices.ts";
import ProductItem from "../productItem-component/ProductItem.tsx";
import "./ProductList.css";

const ProductList = () => {

    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        getProducts()
            .then(res => setProducts(res.products))
            .catch(console.error);
    }, []);

    return (
        <div className="products">
            {products.map(product => (
                <ProductItem key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ProductList;