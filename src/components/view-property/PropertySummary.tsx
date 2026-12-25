
import {
    MapPin,
    Ruler,
    Bed,
    DoorOpen,
    Stairs,
    Bathtub,
} from "@phosphor-icons/react";

import type { Property } from "../../types/property";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./PropertySummary.module.css";

type PropertySummaryProps = {
    property: Property;
};

export default function PropertySummary({ property }: PropertySummaryProps) {
    const details = [
        {
            label: "Površina",
            value: property.area != null && property.area > 0 ? `${property.area} m²` : null,
            icon: Ruler,
        },
        {
            label: "Struktura",
            value: property.structure || null,
            icon: Bed,
        },
        {
            label: "Broj soba",
            value: property.rooms != null ? String(property.rooms) : null,
            icon: DoorOpen,
        },
        {
            label: "Sprat",
            value: property.floor != null ? `${property.floor}. sprat` : null,
            icon: Stairs,
        },
        {
            label: "Kupatilo",
            value: property.bathroom_number != null ? String(property.bathroom_number) : null,
            icon: Bathtub,
        },
    ].filter((item) => item.value !== null);

    const location = [property.location, property.city]
        .filter(Boolean)
        .join(", ");

    return (
        <section className={styles.summary} aria-label="Osnovne informacije o nekretnini">
            <div className={styles.top}>
                <div className={styles.header}>
                    <h1>{property.title}</h1>

                    {location && (
                        <p className={styles.location}>
                            <MapPin size={15} weight="regular" aria-hidden="true" />
                            <span>{location}</span>
                        </p>
                    )}
                </div>

                <div className={styles.price}>
                    <strong>{formatPrice(property.price)} €</strong>

                    {property.price_per_square != null && (
                        <span>{formatPrice(property.price_per_square)} € / m²</span>
                    )}
                </div>
            </div>

            {details.length > 0 && (
                <dl className={styles.details}>
                    {details.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div className={styles.detailItem} key={item.label}>
                                <dt className={styles.detailLabel}>
                                    <Icon size={17} weight="regular" aria-hidden="true" />
                                    {item.label}
                                </dt>

                                <dd>
                                    <strong>{item.value}</strong>
                                </dd>
                            </div>
                        );
                    })}
                </dl>
            )}
        </section>
    );
}
