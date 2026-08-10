import { useEffect, useState } from "react";
import type { ICart } from "../../models/ICart.ts";
import type { ICartResponseModel } from "../../models/ICartResponseModel.ts";
import { cartService } from "../../services/api.service.ts";

type Props = {
    userId: number;
};

export const CartsComponent = ({ userId }: Props) => {

    const [carts, setCarts] = useState<ICart[]>([]);

    useEffect(() => {
        cartService.getCartsOfUser(userId.toString())
            .then(({ carts }: ICartResponseModel) => {
                setCarts(carts);
            });
    }, [userId]);

    return (
        <div>
            {
                carts.map((cart: ICart) => (
                    <div key={cart.id}>
                        {cart.total}
                    </div>
                ))
            }
        </div>
    );
};