import type { ComponentType } from "react";

export interface PropertyImage {
    image: string;
    is_main: boolean;
    is_thumbnail: boolean;
}

export interface PropertyClient {
    id: number;
    first_name: string;
    last_name: string;
    client_type: string;
}

export interface Property {
    id: number;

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

    floor: number | null;

    city: string;

    location: string;

    registered: boolean;

    technical_equipment: string[];

    additional_furnishing: string[];

    images: PropertyImage[];

    client: PropertyClient;

    last_updated: string;

    price_per_square: number | null;
    
    type: string;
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