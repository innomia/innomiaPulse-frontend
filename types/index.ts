export interface User {
    id: string; // or number, depends on backend guid
    email: string;
    fullName?: string;
    role: string;
    token?: string; // Sometimes flattened
}

export interface AuthResponse {
    token: string;
    email: string;
    role: string;
}

export interface Client {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    userId: string;
}

export interface Employee {
    id: string;
    name: string;
    role: string;
    email: string;
    phone: string;
    status: 'Active' | 'Inactive';
}

export interface Sale {
    id: string;
    clientId: string;
    total: number;
    date: string;
}

export interface Subscription {
    id: string;
    plan: string;
    status: string;
    startDate: string;
    endDate: string;
}
