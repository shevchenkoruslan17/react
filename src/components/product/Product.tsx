import type { FC } from "react";
import type { Product as ProductModel } from "../../models/Product";
import "./Product.css";

type ProductProps = {
    product: ProductModel;
};

export const Product: FC<ProductProps> = ({
                                              product: {
                                                  title,
                                                  description,
                                                  category,
                                                  price,
                                                  discountPercentage,
                                                  rating,
                                                  stock,
                                                  brand,
                                                  thumbnail,
                                              },
                                          }) => {
    return (
        <article className="product">
            <img
                className="product__image"
                src={thumbnail}
                alt={title}
            />

            <div className="product__content">
                <h2 className="product__title">{title}</h2>

                <p className="product__description">
                    {description}
                </p>

                <p>
                    <strong>Категорія:</strong> {category}
                </p>

                <p>
                    <strong>Бренд:</strong> {brand}
                </p>

                <p>
                    <strong>Ціна:</strong> ${price}
                </p>

                <p>
                    <strong>Знижка:</strong>{" "}
                    {discountPercentage}%
                </p>

                <p>
                    <strong>Рейтинг:</strong> {rating}
                </p>

                <p>
                    <strong>На складі:</strong> {stock}
                </p>
            </div>
        </article>
    );
};