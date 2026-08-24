import {useForm} from "react-hook-form";
import type {ICar} from "../models/ICar.ts";
import {addCar} from "../services/api.service.ts";
import {carValidator} from "../validators/carValidator.ts";
import {joiResolver} from "@hookform/resolvers/joi";
import './CreateCarPage.css';

export const CreateCarPage = () => {
    const {register, handleSubmit, formState: {errors}} = useForm<ICar>({
        mode: 'all',
        resolver: joiResolver(carValidator)
    });

    const createHandler = async (data: ICar) => {
        try {
            await addCar(data);
            alert("Car successfully created");

        } catch (error) {
            console.error("Failed to create car:", error);
            alert("Failed to create car");
        }
    };
    return (
        <div className="create-car">
            <h2>Create car</h2>

            <form onSubmit={handleSubmit(createHandler)}>

                <div className="form-field">
                    <label htmlFor="brand">
                        Brand
                    </label>

                    <input
                        id="brand"
                        type="text"
                        {...register("brand")}
                    />
                    {errors.brand && (
                        <span className="error">
                            {errors.brand.message}
                        </span>
                    )}
                </div>

                <div className="form-field">
                    <label htmlFor="price">
                        Price
                    </label>

                    <input
                        id="price"
                        type="number"
                        {...register("price", {
                            valueAsNumber: true
                        })}
                    />
                    {errors.price && (
                        <span className="error">
                            {errors.price.message}
                        </span>
                    )}
                </div>

                <div className="form-field">
                    <label htmlFor="year">
                        Year
                    </label>

                    <input
                        id="year"
                        type="number"
                        {...register("year", {
                            valueAsNumber: true
                        })}
                    />
                    {errors.year && (
                        <span className="error">
                            {errors.year.message}
                        </span>
                    )}
                </div>

                <button type="submit">
                    Save car
                </button>

            </form>
        </div>
    );
};