import api from "./axios";

export const getProperty = (id: string | number) => {
  return api.get(`/properties/${id}/`);
};

