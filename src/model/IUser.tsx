import type{Address} from "./IAddress.tsx";
import type{Company} from "./ICompany.tsx";

export interface IUser {
    id: number;
    name: string;
    username: string;
    email: string;
    address: Address;
    phone: string;
    website: string;
    company: Company;
}