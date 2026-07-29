import type { Product } from "../../models/Product.ts";

interface Props {
    product: Product;
}

const ProductItem = ({ product }: Props) => {
    return (
        <div style={{border: "1px solid gray", margin: 20, padding: 20}}>
            <img src={product.thumbnail} width={200} />

            <h2>{product.title}</h2>

            <p>{product.description}</p>

            <p>Category: {product.category}</p>
            <p>Brand: {product.brand}</p>
            <p>Price: ${product.price}</p>
            <p>Discount: {product.discountPercentage}%</p>
            <p>Rating: {product.rating}</p>
            <p>Stock: {product.stock}</p>
            <p>SKU: {product.sku}</p>
            <p>Weight: {product.weight}</p>

            <p>
                Dimensions:
                {product.dimensions.width} ×
                {product.dimensions.height} ×
                {product.dimensions.depth}
            </p>

            <p>{product.warrantyInformation}</p>
            <p>{product.shippingInformation}</p>
            <p>{product.availabilityStatus}</p>
            <p>{product.returnPolicy}</p>

            <h3>Tags</h3>

            {product.tags.map(tag => (
                <span key={tag}>{tag} </span>
            ))}

            <h3>Images</h3>

            {product.images.map(image => (
                <img
                    key={image}
                    src={image}
                    width={120}
                    style={{margin:5}}
                />
            ))}

            <h3>Reviews</h3>

            {product.reviews.map((review, index) => (
                <div key={index}>
                    <b>{review.reviewerName}</b>

                    <p>{review.comment}</p>

                    <p>Rating: {review.rating}</p>

                    <p>{review.date}</p>
                </div>
            ))}
        </div>
    );
};

export default ProductItem;