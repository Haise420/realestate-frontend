import type { ComponentType } from "react";

export interface PropertyImage {
    id: number;
    image: string;
    thumbnail: string | null;
    medium: string | null;
    large: string | null;
    is_main: boolean;
    is_thumbnail: boolean;
}

export interface PropertyClient {
    id: number;
    first_name: string;
    last_name: string;
    client_type: string;
    cell_phone?: string | null;
}


export interface Property {
    id: number;

    // Osnovni podaci
    address: string;
    is_favorite: boolean;
    listing_type: string;
    badge_label: string;
    category_name: string;
    category: number;
    title: string;
    price: number;
    area: number | null;
    rooms: number | null;
    city: string;
    location: string;
    registered: boolean;
    images: PropertyImage[];
    client: PropertyClient;
    last_updated: string;
    price_per_square: number | null;
    type: string;
    description: string;

    // Opšte karakteristike
    floor: number | null;
    total_number_of_rooms: number | null;
    bathroom_number: number | null;
    property_condition: string;
    owner: number | null;

    // Instalacije i infrastruktura
    heating_type: string[];
    hot_water: string;
    sewage_system: string;
    located: string;
    public_transport: string[];

    // Opremljenost
    technical_equipment: string[];
    additional_equipment: string[];
    additional_furnishing: string[];

    // Stanovi
    structure: string;
    apartment_type: string;
    floor_level: string;
    orientation: string;
    furnished: string;

    // Kuće
    house_type: string;
    house_category: string;
    land_area_in_ares: number | null;
    yard_area: number | null;

    // Zemljišta
    terrain: string;
    water_availability: string[];
    electricity_availability: string[];
}


export interface PropertyAgency {
    id: number;
    title: string;
    city: string | null;
    logo: string | null;
    approved: boolean;
    created_at: string;
}

export interface PropertyClient {
    id: number;
    first_name: string;
    last_name: string;
    client_type: string;
    cell_phone?: string | null;
    agency: PropertyAgency | null;
}


export interface Category {
    id: number;
    name: string;
    slug: string;
    children: Category[];
}


export type PropertyTypeIcon =
  | string
  | ComponentType<{ color?: string }>;

export type PropertyTypeCard = {
  value: string;
  label: string;
  icon: PropertyTypeIcon;
  image?: string;
  description?: string;
  variant: "large" | "small";
  size: "large" | "medium" | "small";
};

export const PROPERTY_TYPES = [
  {
    value: "stanovi",
    label: "Stanovi",
    image: "/images/categories/apartments.png",
  },
  {
    value: "kuce",
    label: "Kuće",
    image: "/images/categories/houses.png",
  },
  {
    value: "sobe",
    label: "Sobe",
    image: "/images/categories/rooms.png",
  },
  {
    value: "ostali_tipovi_prostora",
    label: "Ostali tipovi prostora",
    image: "/images/categories/other-spaces.png",
  },
  {
    value: "gradjevinska_zemljista",
    label: "Građevinska zemljišta",
    image: "/images/categories/construction-land.png",
  },
  {
    value: "poljoprivredna_zemljista",
    label: "Poljoprivredna zemljišta",
    image: "/images/categories/agricultural-land.png",
  },
  {
    value: "vikendice_i_brvnare",
    label: "Vikendice i brvnare",
    image: "/images/categories/cottages.png",
  },
  {
    value: "stan_na_dan",
    label: "Stan na dan",
    image: "/images/categories/daily-rent.png",
  },
  {
    value: "poslovni_prostori",
    label: "Poslovni prostori",
    image: "/images/categories/business-space.png",
  },
  {
    value: "ugostiteljski_objekti",
    label: "Ugostiteljski objekti",
    image: "/images/categories/hospitality.png",
  },
  {
    value: "sportski_objekti",
    label: "Sportski objekti",
    image: "/images/categories/sports.png",
  },
  {
    value: "proizvodni_objekti",
    label: "Proizvodni objekti",
    image: "/images/categories/industrial.png",
  },
];