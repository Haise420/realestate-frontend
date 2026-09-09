import type { Property } from "../../types/property";

export function formatArea(area: number | null) {
    if (!area) return null;

    return Number(area).toString();
}

export function getPropertySpecs(property: Property) {
    const specs = [];

    if (property.rooms) {
        specs.push(`${property.rooms} sobe`);
    }

    if (property.area) {
        specs.push(`${formatArea(property.area)} m²`);
    }

    if (property.floor !== null) {
        specs.push(`${property.floor}. sprat`);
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
    if (property.client.client_type === "Agencija") {
        return "Agencija";
    }

    return "Vlasnik";
}