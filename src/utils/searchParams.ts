import {
    DEFAULT_FILTERS,
    type Filters,
} from "../types/search";

const URL_KEY_MAP: Record<string, string> = {
    // Osnovna pretraga
    listing: "vrsta_oglasa",
    category: "kategorija",
    city: "grad",
    client_type: "tip_oglasivaca",
    address: "adresa",
    advertiser: "oglasivac",

    // Cena i površina
    minPrice: "cena-od",
    maxPrice: "cena-do",
    maxPricePerSqm: "cena-po-m2-do",
    minArea: "povrsina-od",
    maxArea: "povrsina-do",

    // Sobe, kupatila i spratovi
    minRooms: "broj-soba-od",
    maxRooms: "broj-soba-do",
    minBathrooms: "broj-kupatila-od",
    maxBathrooms: "broj-kupatila-do",
    minFloor: "sprat-od",
    maxFloor: "sprat-do",
    minFloors: "broj-spratova-od",
    maxFloors: "broj-spratova-do",

    // Opremljenost
    tehnicka_opremljenost: "tehnicka-oprema",
    dodatna_opremljenost: "dodatna-oprema",
    sigurnosna_oprema: "sigurnosna-oprema",

    // Karakteristike nekretnine
    grejanje: "grejanje",
    stanje_nekretnine: "stanje-nekretnine",
    struktura: "struktura",
    vrsta_stana: "vrsta-stana",
    orijentacija: "orijentacija",
    teren: "tip-terena",

    // Infrastruktura
    kanalizacija: "kanalizacija",
    voda: "voda",
    struja: "struja",
    gradski_prevoz: "gradski-prevoz",

    // Ostalo
    furnished: "namesten",
    tip_kuce: "tip-kuce",
    vrsta_kuce: "vrsta-kuce",

    quick_link: "brza-pretraga",
};

const API_KEY_MAP: Record<string, string> = {
    // Common filters
    listing: "listing_type",
    category: "category",
    city: "city",
    client_type: "client_type",
    agencija: "agency",
    // Price and area
    minPrice: "min_price",
    maxPrice: "max_price",
    minArea: "min_area",
    maxArea: "max_area",
    maxPricePerSqm: "max_price_per_sqm",
    // Property filters
    floor: "floor",

    // Equipment
    tehnicka_opremljenost: "technical_equipment",
    grejanje: "heating_type",
    gradski_prevoz: "public_transport",
    dodatna_opremljenost: "additional_equipment",
    sigurnosna_oprema: "additional_furnishing",

    // Property condition and location
    stanje_nekretnine: "property_condition",
    teren: "terrain",
    kanalizacija: "sewage_system",

    // Apartment filters
    struktura: "structure",
    vrsta_stana: "apartment_type",
    orijentacija: "orientation",
    furnished: "furnished",

    // House filters
    tip_kuce: "house_type",
    vrsta_kuce: "house_category",

    // Agricultural land
    voda: "water_availability",
    struja: "electricity_availability",

    quick_link: "quick_link",
};

const ARRAY_FILTERS = new Set<string>([
    "tehnicka_opremljenost",
    "dodatna_opremljenost",
    "sigurnosna_oprema",
    "grejanje",
    "stanje_nekretnine",
    "struktura",
    "vrsta_stana",
    "orijentacija",
    "teren",
    "kanalizacija",
    "voda",
    "struja",
    "gradski_prevoz",
]);

const toUrlKey = (key: string): string =>
    URL_KEY_MAP[key] ?? key;

const LEGACY_URL_KEY_MAP: Record<string, string> = {
    listing: "listing",
    category: "category",
    city: "city",
    client_type: "client_type",
    min_price: "minPrice",
    max_price: "maxPrice",
    min_area: "minArea",
    max_area: "maxArea",
    gradovi: "city",
};

const fromUrlKey = (key: string): string => {
    const mappedEntry = Object.entries(URL_KEY_MAP)
        .find(([, urlKey]) => urlKey === key);

    if (mappedEntry) {
        return mappedEntry[0];
    }

    return LEGACY_URL_KEY_MAP[key] ?? key;
};

export function getFiltersFromParams(
    params: URLSearchParams
): Filters {
    const filters: Filters = {
        ...DEFAULT_FILTERS,
        tehnicka_opremljenost: [],
        dodatna_opremljenost: [],
        sigurnosna_oprema: [],
        grejanje: [],
        stanje_nekretnine: [],
        struktura: [],
        vrsta_stana: [],
        orijentacija: [],
        teren: [],
        kanalizacija: [],
        voda: [],
        struja: [],
        gradski_prevoz: [],
    };

    params.forEach((value, urlKey) => {
        const key = fromUrlKey(urlKey);

        if (!(key in DEFAULT_FILTERS)) return;

        if (ARRAY_FILTERS.has(key)) {
            const values = params.getAll(urlKey);

            filters[key] = values;
            return;
        }

        filters[key] = value;
    });

    // Podrška za stare URL-ove koji koriste gradovi
    if (!params.has("grad") && !params.has("city") && params.has("gradovi")) {
        filters.city = params.get("gradovi") ?? "";
    }

    // Listing je već mapiran kroz fromUrlKey
    const listing = filters.listing;

    filters.listing =
        listing === "iznajmljivanje" || listing === "stan_na_dan" || listing === "novogradnja"
            ? listing
            : "prodaja";

    return filters;
}

export function filtersToSearchParams(
    filters: Filters
): URLSearchParams {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") {
            return;
        }

        const urlKey = toUrlKey(key);

        if (Array.isArray(value)) {
            value.forEach((item) => {
                if (item !== "") {
                    params.append(urlKey, String(item));
                }
            });

            return;
        }

        params.set(urlKey, String(value));
    });

    return params;
}



export function filtersToApiParams(filters: Filters): URLSearchParams {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") {
            return;
        }

        const apiKey = API_KEY_MAP[key];

        // Ne šaljemo filtere koje backend trenutno ne podržava.
        if (!apiKey) return;

        if (Array.isArray(value)) {
            value.forEach((item) => {
                if (item !== "") {
                    params.append(apiKey, String(item));
                }
            });

            return;
        }

        params.set(apiKey, String(value));
    });

    return params;
}
