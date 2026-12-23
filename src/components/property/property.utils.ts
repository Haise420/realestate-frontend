import type { Property } from "../../types/property";


export function formatArea(area: number | null) {
    if (!area) return null;

    return Number(area).toString();
}

export function getPropertySpecs(
    property: Property,
) {
    const specs = [];

    const categoryTypeMap: Record<string, string> = {
        apartment: "stanovi",
        house: "kuce",
        daily_apartment: "stan_na_dan",
        agricultural_land: "poljoprivredna_zemljista",
        construction_land: "gradjevinska_zemljista",
    };

    const categoryDisplayMap: Record<string, string> = {
        stanovi: "Stan",
        kuce: "Kuća",
        stan_na_dan: "Stan na dan",
        poljoprivredna_zemljista: "Poljoprivredno zemljište",
        gradjevinska_zemljista: "Građevinsko zemljište",
    };

    const categorySlug = categoryTypeMap[property.type];

    if (categorySlug) {
        const categoryName = categoryDisplayMap[categorySlug];

        if (categoryName) {
            specs.push(categoryName);
        }
    }

    if (property.total_number_of_rooms) {
        const rooms = property.total_number_of_rooms;
        const lastTwo = rooms % 100;
        const lastOne = rooms % 10;

        let roomLabel = "soba";

        if (
            lastOne >= 2 &&
            lastOne <= 4 &&
            !(lastTwo >= 11 && lastTwo <= 14)
        ) {
            roomLabel = "sobe";
        }

        specs.push(`${rooms} ${roomLabel}`);
    }

    if (property.area) {
        specs.push(`${formatArea(property.area)} m²`);
    }

    if (property.floor !== null) {
        specs.push(`${property.floor}. sprat`);
    }

    if (property.bathroom_number) {
        specs.push(`${property.bathroom_number} kupatila`);
    }

    return specs;
}

export function getPropertyStatus(property: Property) {
    return property.registered
        ? {
            label: "Uknjižen",
            icon: "registered"
        }
        : {
            label: "Useljiv odmah",
            icon: "moveIn"
        };
}

export function getClientType(property: Property) {
    if (property.client?.client_type === "Agencija") {
        return "Agencija";
    }

    return "Vlasnik";
}