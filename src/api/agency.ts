import axios from "axios";
import type {
    AgencyFilters,
    AgencyListResponse,
} from "../types/agency";

export const getAgencies = async (
    filters: AgencyFilters
): Promise<AgencyListResponse> => {
    const params: Record<string, string> = {};

    if (filters.search.trim()) {
        params.search = filters.search.trim();
    }

    if (filters.city) {
        params.city = filters.city;
    }

    if (filters.ordering) {
        params.ordering = filters.ordering;
    }

    const response = await axios.get<AgencyListResponse>(
        "/api/agencies/",
        { params }
    );

    return response.data;
};