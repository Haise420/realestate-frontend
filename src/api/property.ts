import api from "./axios";


export const getChoices = () => {
    return api.get("/choices/");
};

export const getQuickLinks = (url?: string) => {
    return url ? api.get(url) : api.get("/quick-links/");
};

export const deletePropertyImage = async (imageId: number) => {
    return api.delete(`property-images/${imageId}/`);
};

export const getProperties = (params?: object, config?: object) => {
    return api.get("/properties/", {
        params,
        ...config,
    });
};

export const updateProperty = (id: number, data: object) => {
    return api.patch(`/properties/${id}/`, data);
};

export const getPropertiesCount = (params?: object, config?: object) => {
    return api.get<{ count: number }>("/properties/", {
        params,
        ...config,
    });
};

export const getProperty = (id: string | number) => {
    return api.get(`/properties/${id}/`);
};

export const deleteProperty = (id: number) => {
    return api.delete(`/properties/${id}/delete/`);
};

export const toggleFavorite = (id: string | number) => {
    return api.post(`/properties/${id}/favorite/`);
};

export const getFavoriteProperties = () => {
    return api.get("/properties/favorites/");
};

export const createProperty = (data: object) => {
    return api.post("/properties/create/", data);
};

export const addPropertyImages = (
    propertyId: number,
    images: File[]
) => {
    const formData = new FormData();

    formData.append("property_id", String(propertyId));

    images.forEach((image) => {
        formData.append("images", image);
    });

    return api.post("/properties/add-images/", formData);
};



export interface MyProperty {
    id: number;
    title: string;
    city: string | null;
    address: string;
    price: string;
    area: string | null;
    rooms: number | null;
    floor: number | null;
    listing_type: string;
    badge_label: string;
    status: "active" | "pending" | "inactive" | "rejected";
    last_updated: string;
    created_at: string;
    images: {
        image: string;
        is_main: boolean;
        is_thumbnail: boolean;
    }[];
    category_name: string | null;
    type: string;
}

export interface MyPropertiesResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: MyProperty[];
}

export const getMyProperties = () => {
    return api.get<MyPropertiesResponse>("/properties/my/");
};
