export interface IProduct { // це TypeScript-інтерфейс, який описує структуру об'єкта товару, що приходить з API.
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    tags: string[];
    brand: string;
    sku: string;
    weight: number;
    dimensions: IDimensions;
    warrantyInformation: string;
    shippingInformation: string;
    availabilityStatus: string;
    reviews: IReviews[];
    returnPolicy: string;
    minimumOrderQuantity: number;
    meta: IMeta;
    images: string[];
    thumbnail: string;
}

interface IDimensions { //це TypeScript-інтерфейс, який описує структуру об'єкта товару, що приходить з API.
    width: number;
    height: number;
    depth: number;
}

interface IReviews { //це TypeScript-інтерфейс, який описує структуру об'єкта товару, що приходить з API.
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
}

interface IMeta { //це TypeScript-інтерфейс, який описує структуру об'єкта товару, що приходить з API.
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
}