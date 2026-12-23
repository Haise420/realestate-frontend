export interface Agency {
    title: string;
    city: string | null;
    country: string | null;
    postal_code: string;
    summary: string | null;
    description: string | null;
    broker_registration_number: number;
    business_phone: string;
    cell_phone: string | null;
    website: string | null;
    logo: string | null;
    approved: boolean;
    created_at: string;
}

export interface User {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    cell_phone: string | null;
    address: string;
    city: string;
    postal_code: string;
    client_type: string;
    created_at: string;
    agency?: Agency;
}