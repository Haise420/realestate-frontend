import api from "./axios";

export const getProperties = (params?: object) => {
    return api.get("/properties/", {
        params,
    });
};

export const getProperty = (id: string | number) => {
    return api.get(`/properties/${id}/`);
};

export const toggleFavorite = (id: string | number) => {
    return api.post(`/properties/${id}/favorite/`);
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