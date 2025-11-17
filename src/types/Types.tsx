export interface Address {
    street: string;
    city: string;
}

export interface User {
    id: number;
    username: string;
    email: string;
    address: Address;
}  