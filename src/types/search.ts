
export type FilterValue = string | number | string[] | undefined;

export type Filters = {
    // Osnovni filteri
    listing: "prodaja" | "iznajmljivanje" | "stan_na_dan" | "novogradnja";
    category: string;
    city: string;
    client_type: string;
    address: string;
    minPrice: string;
    maxPrice: string;
    maxPricePerSqm: string;
    minArea: string;
    maxArea: string;
    floor: string;
    advertiser: string;
    agencija: string;
    
    // Brojčane karakteristike
    minRooms: string;
    maxRooms: string;
    minBathrooms: string;
    maxBathrooms: string;
    minFloor: string;
    maxFloor: string;
    minFloors: string;
    maxFloors: string;
    quick_link: string;
    // Višestruki izbor
    tehnicka_opremljenost: string[];
    dodatna_opremljenost: string[];
    sigurnosna_oprema: string[];
    grejanje: string[];
    stanje_nekretnine: string[];
    struktura: string[];
    vrsta_stana: string[];
    orijentacija: string[];
    teren: string[];
    kanalizacija: string[];
    voda: string[];
    struja: string[];
    gradski_prevoz: string[];

    // Pojedinačni izbor
    furnished: string;
    tip_kuce: string;
    vrsta_kuce: string;

    // Omogućava buduće proširenje
    [key: string]: FilterValue;
};

export type UpdateFilter = (
    name: keyof Filters,
    value: FilterValue
) => void;

export type ChoiceOptions = Record<string, string>;

export type Choices = Record<string, ChoiceOptions | undefined>;

export const DEFAULT_FILTERS: Filters = {
    listing: "prodaja",
    category: "",
    city: "",
    quick_link: "",
    client_type: "",
    address: "",
    minPrice: "",
    maxPrice: "",
    minArea: "",
    maxArea: "",
    floor: "",
    advertiser: "",
    agencija: "",
    minRooms: "",
    maxRooms: "",
    minBathrooms: "",
    maxBathrooms: "",
    minFloor: "",
    maxFloor: "",
    minFloors: "",
    maxFloors: "",
    maxPricePerSqm: "",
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

    furnished: "",
    tip_kuce: "",
    vrsta_kuce: "",
};
