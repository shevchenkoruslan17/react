import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { ICart } from "../../models/ICart.ts";
import type { ICartResponseModel } from "../../models/ICartResponseModel.ts";
import { cartService } from "../../services/api.service.ts";

export const CartsComponent = () => {
    const { id } = useParams();

    const [carts, setCarts] = useState<ICart[]>([]);

    useEffect(() => {
        if (!id) return;

        cartService.getCartsOfUser(id)
            .then(({ carts }: ICartResponseModel) => {
                setCarts(carts);
            });
    }, [id]);

    return (
        <div>
            {carts.map((cart: ICart) => (
                <div key={cart.id}>
                    {cart.total}

                    {cart.products.map(product => (
                        <p key={product.id}>
                            {product.title} - {product.quantity}
                        </p>
                    ))}
                </div>
            ))}
        </div>
    );
};