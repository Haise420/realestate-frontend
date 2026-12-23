export interface Agency {
    id: number;
    title: string;
    city: string | null;
    country: string | null;
    summary: string | null;
    broker_registration_number: number;
    business_phone: string;
    cell_phone: string | null;
    website: string | null;
    logo: string | null;
    created_at: string;
    properties_count: number;
    slug: string; // 

    // Podaci koje možemo dodati u backend kasnije
    cover_image?: string | null;
    rating?: number | null;
    reviews_count?: number | null;
    response_time?: string | null;
}

export interface AgencyFilters {
    search: string;
    city: string;
    ordering?: string;
}

export interface AgencyListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Agency[];
}