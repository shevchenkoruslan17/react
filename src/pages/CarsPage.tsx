import {useEffect, useState} from "react";
import {getCars} from "../services/api.service.ts";
import type {ICar} from "../models/ICar.ts";

export const CarsPage = () => {

    const [cars, setCars] = useState<ICar[]>([]);
    useEffect(() => {
        getCars()
            .then((cars) => {
                setCars(cars);
            })
            .catch((error) => {
                console.error("Failed to load cars:", error);
            });
    }, []);

    return (
        <div>
            <h2>Cars</h2>

            {cars.map((car) => (
                <div key={car.id}>
                    {car.id} - {car.brand} - {car.price} - {car.year}
                </div>
            ))}
        </div>
    );
};